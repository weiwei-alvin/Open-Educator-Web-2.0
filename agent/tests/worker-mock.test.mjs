// Worker（default-mode）mock 測試：不連 Cloudflare、不連模型。
// 直接呼叫 handler.js 的 handleFetch(request, env)，env.AI 與 env.LEDGER 都是 stub。
// 跑法（repo 根目錄）：node --test agent/tests/worker-mock.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { handleFetch } from "../../workers/default-mode/src/handler.js";
import { SCHEMA_LINE } from "../shared/hypotheses.js";

const ORIGIN = "https://oew.example";
const SESSION = "11111111-2222-4333-8444-555555555555";
const MODEL = "deepseek-v4.1-flash:1017";
const RESETS_AT = "2027-01-02T00:00:00.000Z";

const oneHypothesis = {
  text: "學生認得用法，但還不會自己用。",
  support: "選擇題答對、自己造句卻錯，就支持這個可能。",
  counter_evidence: "選擇題也錯很多，就不是這個原因。",
  missing: "幾句學生自己寫的句子。",
};
const validHypotheses = JSON.stringify({ hypotheses: [oneHypothesis, oneHypothesis] });

// ledgerStub：status/reserve/settle/claimNonce 都可由測試控制。
// claimNonce 預設記住看過的 nonce，第二次回 false（重放）；
// 也可用 claimNonce 選項直接指定回傳值或函式。
function makeLedger({ reserveResult = { ok: true }, claimNonce } = {}) {
  const seenNonces = new Set();
  const calls = { status: 0, reserve: [], settle: [], claimNonce: [] };
  const stub = {
    calls,
    async status() {
      calls.status++;
      return { reason: null, resetsAt: null };
    },
    async reserve(call) {
      calls.reserve.push(call);
      return typeof reserveResult === "function" ? reserveResult(call) : reserveResult;
    },
    async settle(...args) {
      calls.settle.push(args);
      return [];
    },
    async claimNonce(...args) {
      calls.claimNonce.push(args);
      if (claimNonce !== undefined) {
        return typeof claimNonce === "function" ? claimNonce(...args) : claimNonce;
      }
      const first = args[0];
      const nonce =
        typeof first === "string" ? first
        : first && typeof first === "object" ? (first.nonce ?? first.id ?? JSON.stringify(first))
        : JSON.stringify(args);
      if (seenNonces.has(nonce)) return false;
      seenNonces.add(nonce);
      return true;
    },
  };
  return stub;
}

function makeEnv({ ai, ledger = makeLedger() } = {}) {
  const aiCalls = [];
  const run = ai ?? (async () => ({ response: "hi" }));
  const env = {
    ALLOWED_ORIGINS: ORIGIN,
    DEFAULT_MODE_ENABLED: "true",
    IP_HASH_SECRET: "test-secret",
    AI: {
      run: async (...args) => {
        aiCalls.push(args);
        return run(...args);
      },
    },
    LEDGER: { idFromName: () => "x", get: () => ledger },
  };
  return { env, ledger, aiCalls };
}

async function getToken(env, { origin = ORIGIN, session = SESSION } = {}) {
  const res = await handleFetch(
    new Request("https://worker.example/default/session", {
      method: "GET",
      headers: { Origin: origin, "X-OEW-Session": session },
    }),
    env,
  );
  assert.equal(res.status, 200, `GET /default/session 應回 200，實得 ${res.status}`);
  const body = await res.json();
  assert.equal(typeof body.token, "string");
  assert.ok(body.token.length > 0, "token 不可為空");
  assert.ok(!Number.isNaN(Date.parse(body.expiresAt)), `expiresAt 應可解析：${body.expiresAt}`);
  assert.ok(Date.parse(body.expiresAt) > Date.now(), "expiresAt 應在未來");
  return body.token;
}

const chatMessages = [
  { role: "system", content: "你是一位教學夥伴。" },
  { role: "user", content: "你好" },
];
const diagnosticMessages = [
  { role: "system", content: `你是卡點診斷員。\n${SCHEMA_LINE}` },
  { role: "user", content: "學生選擇題都對，自己造句就一直用錯這個用法。" },
];

async function postChat(env, { token, origin = ORIGIN, session = SESSION, messages = chatMessages } = {}) {
  const headers = {
    Origin: origin,
    "Content-Type": "application/json",
    "X-OEW-Session": session,
  };
  if (token !== undefined) headers["X-OEW-Session-Token"] = token;
  return handleFetch(
    new Request("https://worker.example/default/v1/chat/completions", {
      method: "POST",
      headers,
      body: JSON.stringify({ model: MODEL, stream: true, messages }),
    }),
    env,
  );
}

// 把 OpenAI 相容 SSE 的 delta.content 串回完整文字。
function sseText(body) {
  return body
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice("data: ".length)))
    .map((chunk) => chunk.choices?.[0]?.delta?.content ?? "")
    .join("");
}

async function assertScriptedHypotheses(res, reason) {
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("x-oew-mode"), "scripted");
  if (reason !== undefined) assert.equal(res.headers.get("x-oew-reason"), reason);
  const value = JSON.parse(sseText(await res.text()));
  assert.equal(value.mode, "scripted");
  assert.ok(Array.isArray(value.hypotheses));
  assert.ok(value.hypotheses.length >= 2 && value.hypotheses.length <= 3);
  return value;
}

test("正常 agent 回應：一般聊天回 hi，x-oew-mode agent", async () => {
  const { env, aiCalls } = makeEnv();
  const token = await getToken(env);
  const res = await postChat(env, { token });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("x-oew-mode"), "agent");
  assert.equal(sseText(await res.text()), "hi");
  assert.equal(aiCalls.length, 1);
});

test("正常 agent 回應：診斷格式正確時回 agent 假設", async () => {
  const { env, aiCalls } = makeEnv({ ai: async () => ({ response: validHypotheses }) });
  const token = await getToken(env);
  const res = await postChat(env, { token, messages: diagnosticMessages });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("x-oew-mode"), "agent");
  const value = JSON.parse(sseText(await res.text()));
  assert.equal(value.mode, "agent");
  assert.equal(value.hypotheses.length, 2);
  assert.equal(aiCalls.length, 1);
});

test("無 token 回 401", async () => {
  const { env, aiCalls } = makeEnv();
  const res = await postChat(env, {});
  assert.equal(res.status, 401);
  assert.equal(aiCalls.length, 0);
});

test("偽造 token 回 401", async () => {
  const { env, aiCalls } = makeEnv();
  const token = await getToken(env);
  const parts = token.split(".");
  assert.ok(parts.length >= 2, `token 格式應可拆段：${token}`);
  // 改簽章段第一個字元，簽章必不符。
  const sig = parts[parts.length - 1];
  parts[parts.length - 1] = (sig[0] === "A" ? "B" : "A") + sig.slice(1);
  const res = await postChat(env, { token: parts.join(".") });
  assert.equal(res.status, 401);
  assert.equal(aiCalls.length, 0);
});

test("重放 nonce 回 401（同一 token 用第二次）", async () => {
  const { env, aiCalls } = makeEnv();
  const token = await getToken(env);
  const first = await postChat(env, { token });
  assert.equal(first.status, 200);
  await first.text();
  const second = await postChat(env, { token });
  assert.equal(second.status, 401);
  assert.equal(aiCalls.length, 1, "重放那次不可再呼叫模型");
});

test("錯誤 Origin 回 403", async () => {
  const { env, aiCalls } = makeEnv();
  const token = await getToken(env);
  const res = await postChat(env, { token, origin: "https://evil.example" });
  assert.equal(res.status, 403);
  assert.equal(aiCalls.length, 0);
});

test("模型 throw 時診斷降 scripted（200）", async () => {
  const { env } = makeEnv({
    ai: async () => {
      throw new Error("model down");
    },
  });
  const token = await getToken(env);
  const res = await postChat(env, { token, messages: diagnosticMessages });
  await assertScriptedHypotheses(res);
});

test("預算拒絕時診斷降 scripted 並帶 reason", async () => {
  const ledger = makeLedger({
    reserveResult: { ok: false, reason: "budget_day", resetsAt: RESETS_AT },
  });
  const { env, aiCalls } = makeEnv({ ledger });
  const token = await getToken(env);
  const res = await postChat(env, { token, messages: diagnosticMessages });
  assert.equal(res.headers.get("x-oew-resets-at"), RESETS_AT);
  await assertScriptedHypotheses(res, "budget_day");
  assert.equal(aiCalls.length, 0, "預算拒絕時不可呼叫模型");
});

test("格式兩次不符降 scripted，reason schema_invalid", async () => {
  const { env, aiCalls } = makeEnv({ ai: async () => ({ response: "這不是 JSON" }) });
  const token = await getToken(env);
  const res = await postChat(env, { token, messages: diagnosticMessages });
  await assertScriptedHypotheses(res, "schema_invalid");
  assert.equal(aiCalls.length, 2, "格式不符應重試一次，共呼叫模型兩次");
});

test("一般聊天模型失敗回 503 scripted", async () => {
  const { env } = makeEnv({
    ai: async () => {
      throw new Error("model down");
    },
  });
  const token = await getToken(env);
  const res = await postChat(env, { token });
  assert.equal(res.status, 503);
  assert.equal(res.headers.get("x-oew-mode"), "scripted");
  assert.equal(res.headers.get("x-oew-reason"), "model_unavailable");
  await res.text();
});
