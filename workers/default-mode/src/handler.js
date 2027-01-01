// OEW 預設模式：老師與評審不用貼金鑰。與 BYOK proxy 是不同的 Worker，不收訪客金鑰。
// 模型來源：Cloudflare Workers AI 免費額度（env.AI binding，不用金鑰）。
// 不記錄對話內容與 IP。唯一的紀錄是每日請求跨過上限的 50%、80%。
// 本檔不 import cloudflare:workers，測試可用 mock env.AI／帳本直接跑（ST-03）。
import { periods } from "./ledger.js";
import { issueToken, verifyToken } from "./session.js";
import { JSON_SCHEMA, SCHEMA_LINE, checkHypotheses, scriptedHypotheses } from "../../../agent/shared/hypotheses.js";
import { AI_MODEL, MAX_BODY_BYTES, MAX_OUTPUT_TOKENS, MODELS, limitsFrom } from "./policy.js";
import { sse } from "./sse.js";

const MESSAGES = {
  budget_day: "今天的免費 AI 額度已經用完，明天自動恢復。目前改用固定規則模式，不是 AI。 / Today's free AI quota is used up. It resets tomorrow. Now in scripted mode, not AI.",
  budget_hour: "這個小時的免費 AI 額度已經用完，下個整點自動恢復。目前改用固定規則模式，不是 AI。 / This hour's AI budget is used up. It resets on the hour. Now in scripted mode, not AI.",
  session_cost: "這次對話已達 AI 使用上限。目前改用固定規則模式，不是 AI。 / This session reached its AI limit. Now in scripted mode, not AI.",
  ip_sessions: "這個網路今天的 AI 使用次數已滿，明天自動恢復。目前改用固定規則模式，不是 AI。 / This network reached today's AI limit. Now in scripted mode, not AI.",
  model_unavailable: "AI 模型暫時無法使用。目前改用固定規則模式，不是 AI。 / The AI model is unavailable. Now in scripted mode, not AI.",
};

const ledgerOf = (env) => env.LEDGER.get(env.LEDGER.idFromName("default-mode"));

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, x-oew-session, x-oew-session-token",
    "Access-Control-Expose-Headers": "x-oew-mode, x-oew-reason, x-oew-resets-at",
    "Access-Control-Max-Age": "86400",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
}

// 純文字回覆：參考 runtime 會把這段話原樣顯示給老師。
function refuse(status, reason, cors, resetsAt = null) {
  const scripted = reason in MESSAGES;
  return new Response(MESSAGES[reason] || reason, {
    status,
    headers: {
      ...cors, "Content-Type": "text/plain; charset=utf-8", "X-OEW-Reason": reason,
      ...(scripted ? { "X-OEW-Mode": "scripted" } : {}),
      ...(resetsAt ? { "X-OEW-Resets-At": resetsAt } : {}),
    },
  });
}

// 雜湊含日期與密鑰，跨日無法串連。IPv6 取 /64，避免同一人換位址繞過。
async function hashIp(ip, env) {
  const network = ip.includes(":") ? expandV6(ip).slice(0, 4).join(":") : ip;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.IP_HASH_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${periods(Date.now()).day}|${network}`));
  return [...new Uint8Array(mac)].slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function expandV6(ip) {
  const [head, tail = ""] = ip.toLowerCase().split("::");
  const a = head ? head.split(":") : [];
  const b = tail ? tail.split(":") : [];
  const fill = ip.includes("::") ? Array(Math.max(0, 8 - a.length - b.length)).fill("0") : [];
  return [...a, ...fill, ...b].map((part) => part.replace(/^0+(?=.)/, ""));
}

// 只留允許的欄位。訪客送來的 max_tokens、reasoning_effort 等一律忽略。
function cleanBody(input) {
  if (!input || typeof input !== "object" || !Object.hasOwn(MODELS, input.model)) return null;
  if (input.stream !== true || !Array.isArray(input.messages) || !input.messages.length) return null;
  const messages = [];
  for (const m of input.messages) {
    if (!["system", "user", "assistant", "tool"].includes(m?.role)) return null;
    // 只收文字：圖片的 token 數無法從 byte 數估上限。
    if (typeof m.content !== "string" && m.content !== null && m.content !== undefined) return null;
    messages.push({ role: m.role, content: m.content ?? "",
      ...(m.tool_calls ? { tool_calls: m.tool_calls } : {}),
      ...(m.tool_call_id ? { tool_call_id: m.tool_call_id } : {}),
      ...(m.name ? { name: m.name } : {}) });
  }
  return {
    model: input.model,
    messages,
    ...(Array.isArray(input.tools) && input.tools.length ? { tools: input.tools, tool_choice: "auto" } : {}),
    ...(input.response_format ? { response_format: input.response_format } : {}),
    max_tokens: MAX_OUTPUT_TOKENS,
  };
}

const SESSION_RE = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const secretOf = (env) => env.SESSION_SECRET || env.IP_HASH_SECRET;

async function chat(request, env, ctx, cors, origin) {
  // 兩種模式不混用金鑰：帶著金鑰來的請求直接拒絕，不轉送也不改用我們的金鑰。
  if (request.headers.has("Authorization")) return refuse(400, "visitor_key_not_accepted", cors);
  const session = request.headers.get("X-OEW-Session") || "";
  if (!SESSION_RE.test(session)) return refuse(400, "session_required", cors);
  // ST-02：短效 token（伺服器簽發、綁 session 與 Origin、nonce 一次性）。
  if (!secretOf(env)) return refuse(503, "model_unavailable", cors);
  const token = request.headers.get("X-OEW-Session-Token") || "";
  if (!token) return refuse(401, "session_token_required", cors);
  const verified = await verifyToken(token, { session: session.toLowerCase(), origin, secret: secretOf(env) });
  if (!verified.ok) return refuse(401, verified.reason, cors);
  if (!(await ledgerOf(env).claimNonce(verified.payload.nonce, verified.payload.exp))) {
    return refuse(401, "session_token_replayed", cors);
  }
  if (Number(request.headers.get("Content-Length")) > MAX_BODY_BYTES) return refuse(413, "too_large", cors);
  const raw = await request.arrayBuffer();
  if (raw.byteLength > MAX_BODY_BYTES) return refuse(413, "too_large", cors);
  let body = null;
  try { body = cleanBody(JSON.parse(new TextDecoder().decode(raw))); } catch { /* 下一行拒絕 */ }
  if (!body) return refuse(400, "invalid_request", cors);
  if (env.DEFAULT_MODE_ENABLED !== "true" || !env.AI || !env.IP_HASH_SECRET) {
    // ST-01：診斷請求一律降固定規則並明說，不回錯誤讓流程斷掉。
    const stream = { ...cors, "Content-Type": "text/event-stream; charset=utf-8" };
    if (needsSchema(body)) return scriptedResponse(body, stream, "model_unavailable");
    return refuse(503, "model_unavailable", cors);
  }

  const call = {
    env,
    session: session.toLowerCase(),
    ip: await hashIp(request.headers.get("CF-Connecting-IP") || "unknown", env),
  };
  const stream = { ...cors, "Content-Type": "text/event-stream; charset=utf-8" };
  if (needsSchema(body)) return structured(body, call, cors, stream);

  const first = await callModel(body, call);
  if (first.refused) return refuse(first.status, first.refused, cors, first.resetsAt);
  return new Response(sse(first), { headers: { ...stream, "X-OEW-Mode": "agent" } });
}

// 每一次上游呼叫都先預扣 1 次請求，包括格式不符時的重試。
// Workers AI 非串流呼叫，回應再包成 OpenAI 相容 SSE，客戶端格式不變。
async function callModel(body, { env, session, ip }) {
  const id = crypto.randomUUID();
  const ledger = ledgerOf(env);
  const held = await ledger.reserve({ id, session, ip, nano: 1 });
  if (!held.ok) return { refused: held.reason, status: 429, resetsAt: held.resetsAt };
  let result;
  try {
    result = await env.AI.run(AI_MODEL, {
      messages: body.messages,
      max_tokens: MAX_OUTPUT_TOKENS,
      ...(body.tools ? { tools: body.tools } : {}),
      ...(body.response_format ? { response_format: body.response_format } : {}),
    });
  } catch {
    await ledger.settle(id, null); // 不知道有沒有消耗額度，保留預扣
    return { refused: "model_unavailable", status: 503 };
  }
  await ledger.settle(id, 1);
  const text = typeof result?.response === "string" ? result.response
    : result?.response ? JSON.stringify(result.response)
    : result?.choices?.[0]?.message?.content || "";
  const toolCalls = result?.tool_calls || result?.choices?.[0]?.message?.tool_calls || null;
  if (!text && !toolCalls?.length) return { refused: "model_unavailable", status: 503 };
  return { text, toolCalls };
}

const needsSchema = (body) => !body.tools && body.messages.some((m) => m.role === "system" && m.content.split("\n").some((line) => line.trim() === SCHEMA_LINE));

// 診斷員的假設：檢查格式，不符就帶著錯誤重試一次，再不符就改用固定規則版本並明說。
async function structured(body, call, cors, stream) {
  const request = { ...body, response_format: { type: "json_schema", json_schema: { name: "hypotheses", strict: true, schema: JSON_SCHEMA } } };
  let value = null;
  for (let attempt = 0; attempt < 2 && !value; attempt++) {
    const result = await callModel(request, call);
    if (result.refused) {
      // ST-01：預算／模型故障／限流都降固定規則，reason 照實回報。
      return scriptedResponse(body, stream, result.refused, result.resetsAt);
    }
    const { text } = result;
    const checked = checkHypotheses(text);
    value = checked.value;
    request.messages = [...body.messages, { role: "assistant", content: text.slice(0, 4000) },
      { role: "user", content: `格式不符：${checked.errors.join("；")}。請重新輸出，只輸出符合格式的 JSON。` }];
  }
  if (value) {
    value.mode = "agent";
    return new Response(sse({ text: JSON.stringify(value) }), { headers: { ...stream, "X-OEW-Mode": "agent" } });
  }
  return scriptedResponse(body, stream, "schema_invalid");
}

// 固定規則假設（誠實標示 scripted 與原因），語言跟著老師最後一句。
function scriptedResponse(body, stream, reason, resetsAt = null) {
  const asked = body.messages.findLast((m) => m.role === "user")?.content || "";
  const value = scriptedHypotheses(/[\u3400-\u9fff]/.test(asked) ? "zh" : "en");
  return new Response(sse({ text: JSON.stringify(value) }), {
    headers: { ...stream, "X-OEW-Mode": "scripted", "X-OEW-Reason": reason,
      ...(resetsAt ? { "X-OEW-Resets-At": resetsAt } : {}) },
  });
}

export async function handleFetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || "";
    if (!(env.ALLOWED_ORIGINS || "").split(",").map((o) => o.trim()).filter(Boolean).includes(origin)) {
      return new Response("origin_not_allowed", { status: 403 });
    }
    const cors = corsHeaders(origin);
    const { pathname } = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    try {
      if (request.method === "GET" && pathname === "/default/status") {
        const { reason, resetsAt } = env.DEFAULT_MODE_ENABLED === "true"
          ? await ledgerOf(env).status() : { reason: "model_unavailable", resetsAt: null };
        return Response.json({ mode: reason ? "scripted" : "agent", reason, resetsAt }, { headers: cors });
      }
      if (request.method === "GET" && pathname === "/default/session") {
        const session = (request.headers.get("X-OEW-Session") || "").toLowerCase();
        if (!SESSION_RE.test(session)) return refuse(400, "session_required", cors);
        if (!secretOf(env)) return refuse(503, "model_unavailable", cors);
        return Response.json(await issueToken({ session, origin, secret: secretOf(env) }), { headers: cors });
      }
      if (request.method === "POST" && pathname === "/default/v1/chat/completions") return await chat(request, env, ctx, cors, origin);
    } catch {
      return refuse(503, "model_unavailable", cors); // 帳本出錯也不放行
    }
    return refuse(404, "not_found", cors);
  }
