// 驗證參考 runtime 的行為（裁示第七節第 4 項，加上票 19 的兩個問題）。
// 真的 Chrome、真的 Worker 程式碼、兩個網域；模型是照劇本回覆的假上游，看的是「實際送給模型的內容」。
import assert from "node:assert/strict";
import http from "node:http";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { CALLER, OEW, ask, startAll } from "../tools/harness.mjs";

const KEY = "server-side-test-key";
const seen = [];
const EVIDENCE = `老師說：take 跟 cost 教了三次，選擇題都會，自己造句就用錯。\n已確認：${"學生寫 The book took me 300 dollars；口頭說得出中文意思；沒有自己造過句。".repeat(12)}\n結尾標記：證據到此為止。`;
const roleOf = (body) => { const s = body.messages[0].content; return s.includes("老師的 AI 助理") ? "caller" : s.includes("你是 OEW 的成長夥伴") ? "front" : "diagnoser"; };
function decide(body) {
  const names = (body.tools || []).map((t) => t.function.name);
  const at = body.messages.findLastIndex((m) => m.role === "user");
  const text = body.messages[at].content; const done = body.messages.slice(at + 1).filter((m) => m.role === "tool");
  const oew = (request) => ({ name: "oew_spike", args: { request } });
  const role = roleOf(body);
  if (role === "caller") {
    if (text.includes("兩次並行")) return done.length ? [] : [oew("要求甲"), oew("要求乙")];
    if (text.includes("兩次先後")) return done.length < 2 ? [oew(`要求${done.length + 1}`)] : [];
    if (text.includes("整理好的證據")) return done.length ? [] : [oew(EVIDENCE)];
    if (text.includes("自己的故事")) return done.length ? [] : [{ name: "website_get_story", args: { story_id: "test-story" } }];
    return done.length ? [] : [oew("只有這一句要求")];
  }
  if (role === "front") {
    if (text.includes("存預測") && names.includes("website_save_prediction")) return done.length ? [] : [{ name: "website_save_prediction", args: { prediction: "測試預測" } }];
    return done.length ? [] : [{ name: "website_get_story", args: { story_id: "test-story" } }]; // 沒有這個工具時也照叫，模擬模型亂叫
  }
  return [];
}
const fake = http.createServer(async (req, res) => {
  let raw = ""; for await (const c of req) raw += c;
  const body = JSON.parse(raw); seen.push({ role: roleOf(body), body });
  const calls = decide(body);
  res.writeHead(200, { "Content-Type": "text/event-stream" });
  const send = (o) => res.write(`data: ${JSON.stringify({ id: "x", object: "chat.completion.chunk", model: body.model, ...o })}\n\n`);
  if (calls.length) send({ choices: [{ index: 0, delta: { role: "assistant", tool_calls: calls.map((c, index) => ({ index, id: `c${seen.length}_${index}`, type: "function", function: { name: c.name, arguments: JSON.stringify(c.args) } })) }, finish_reason: "tool_calls" }] });
  else send({ choices: [{ index: 0, delta: { role: "assistant", content: `劇本回覆-${roleOf(body)}-${seen.length}` }, finish_reason: "stop" }] });
  send({ choices: [], usage: { prompt_tokens: 100, completion_tokens: 10, total_tokens: 110 } });
  res.end("data: [DONE]\n\n");
});
await new Promise((r) => fake.listen(8897, "127.0.0.1", r));
const base = { key: KEY, upstream: "http://127.0.0.1:8897/v1", model: "deepseek-v4.1-flash:1017" };

const edit = (file, fn) => writeFileSync(file, fn(readFileSync(file, "utf8")));
const STORY = (where) => `export function registerActions(actions) {
  actions.register({ name: "get_story", effect: "read", description: "讀故事", ${where === "bridge" ? `availability: "bridge", callerOrigins: ["${CALLER}"], ` : ""}
    slyData: { reads: ["oew_state"], writes: ["oew_state"] },
    inputSchema: { type: "object", additionalProperties: false, required: ["story_id"], properties: { story_id: { type: "string" } } },
    execute: (args, { slyData }) => ({ ok: true, servedBy: location.origin, stateSeen: slyData?.oew_state?.step ?? null, sly_data: { oew_state: { step: (slyData?.oew_state?.step ?? 0) + 1 } } }) });`;
const SAVE = `
  actions.register({ name: "save_prediction", effect: "irreversible", description: "存預測",
    inputSchema: { type: "object", additionalProperties: false, required: ["prediction"], properties: { prediction: { type: "string" } } },
    execute: (args) => ({ ok: true, servedBy: location.origin }) });`;
// 同一份 OEW network 列出 get_story 與 save_prediction；呼叫端也註冊一個同名的 get_story。
function variant({ sly = false } = {}) {
  return (out) => {
    edit(`${out}/oew/oew_spike.hocon`, (s) => s.replace('"tools": ["challenge_diagnoser", "website_get_story"]', `"tools": ["challenge_diagnoser", "website_get_story", "website_save_prediction"]${sly ? ', "allow": { "to_upstream": { "sly_data": ["oew_state"] } }' : ""}`));
    edit(`${out}/oew/agent-manifest.json`, (s) => s.replace('"get_story"', '"get_story", "save_prediction"'));
    writeFileSync(`${out}/oew/site-actions.js`, `${STORY("local")}${SAVE}\n}`);
    writeFileSync(`${out}/oew/bridge/bridge-actions.js`, `${STORY("bridge")}\n}`);
    edit(`${out}/caller/teacher_ai.hocon`, (s) => s.replace('"tools": ["OEW_ORIGIN/oew_spike", "website_save_next_step"]', `"tools": ["OEW_ORIGIN/oew_spike", "website_get_story"]${sly ? ', "allow": { "to_downstream": { "sly_data": ["oew_state"] }, "from_downstream": { "sly_data": ["oew_state"] }, "to_upstream": { "sly_data": ["oew_state"] } }' : ""}`).replaceAll("website_save_next_step", "website_get_story"));
    edit(`${out}/caller/agent-manifest.json`, (s) => s.replace('"save_next_step"', '"get_story"'));
    writeFileSync(`${out}/caller/site-actions.js`, `${STORY("local")}\n}`);
  };
}
async function say(page, text) {
  const from = seen.length; let consents = 0, confirms = 0;
  await ask(page, text);
  await page.waitForFunction(() => document.querySelector(".ns-inputbar").dataset.turnActive === "true", null, { timeout: 5000 }).catch(() => {});
  const end = Date.now() + 30000;
  while (Date.now() < end) {
    const s = await page.evaluate(() => ({ consent: !!document.querySelector(".ns-consent-actions"), dialog: !!document.querySelector("dialog[open]"), active: document.querySelector(".ns-inputbar").dataset.turnActive }));
    if (s.consent) { await page.click(".ns-consent-actions button >> nth=0"); consents++; }
    if (s.dialog) { await page.click("dialog[open] button:has-text('Confirm')"); confirms++; }
    if (s.active === "false" && !s.consent && !s.dialog) break;
    await page.waitForTimeout(50);
  }
  return { log: seen.slice(from), consents, confirms };
}
const of = (r, role) => r.log.filter((x) => x.role === role).map((x) => x.body);
const tools = (body) => (body.tools || []).map((t) => t.function.name);
const results = (bodies, name) => bodies.at(-1).messages.filter((m) => m.role === "tool" && (!name || m.name === name)).map((m) => m.content);
let passed = 0; const failed = [];
const check = async (name, fn) => { try { const note = await fn(); passed++; console.log(`PASS ${name}${note ? `\n     ${note}` : ""}`); } catch (e) { failed.push(name); console.log(`FAIL ${name}\n     ${String(e.message).slice(0, 700)}`); } };
async function scene(options, fn) { const env = await startAll({ ...base, ...options }); try { await fn(env); } finally { await env.stop(); } }

await scene({ patch: variant() }, async (env) => {
  const page = await env.open(CALLER);
  const one = await say(page, "第一則：機密標記甲乙丙。");
  const two = await say(page, "第二則：請再問一次。");
  await check("跨站只傳請求文字：OEW 的 agent 看不到呼叫端的對話", () => {
    for (const b of [...of(one, "front"), ...of(two, "front")]) { assert.ok(!JSON.stringify(b.messages).includes("機密標記")); assert.equal(b.messages.find((m) => m.role === "user").content, "只有這一句要求"); }
    assert.ok(JSON.stringify(of(two, "caller")[0].messages).includes("機密標記"));
  });
  await check("OEW 的 agent 也不記得上一則訊息裡自己說過的話", () => {
    const first = of(two, "front")[0].messages; assert.deepEqual(first.map((m) => m.role), ["system", "user"]);
  });
  await check("OEW agent 的工具：有 bridge 分享的 get_story，沒有只在 OEW 註冊的 save_prediction", () => {
    const t = tools(of(one, "front")[0]); assert.ok(t.includes("website_get_story")); assert.ok(!t.includes("website_save_prediction")); return t.join("、");
  });
  await check("同名 action：OEW agent 用到的是 OEW 網域的版本，不是呼叫端的", () => { const r = results(of(one, "front"), "website_get_story")[0]; assert.ok(r.includes(`"servedBy":"${OEW}"`), r); return r; });
  await check("沒有設定 allow：狀態不會跨訊息保留", () => { const r = results(of(two, "front"), "website_get_story")[0]; assert.ok(r.includes('"stateSeen":null'), r); });
  const own = await say(page, "請讀自己的故事");
  await check("呼叫端自己的 agent 用到的是呼叫端網域的 action", () => { const r = results(of(own, "caller"), "website_get_story").at(-1); assert.ok(r.includes(`"servedBy":"${CALLER}"`), r); });
  const seq = await say(page, "兩次先後");
  await check("同一則訊息先後呼叫兩次：第二次被略過，不再問同意", () => { const r = results(of(seq, "caller"), "oew_spike").slice(-1)[0]; assert.match(r, /already consulted/); assert.equal(seq.consents, 1); return r; });
  const par = await say(page, "兩次並行");
  await check("同一則訊息並行呼叫兩次：只有一次執行", () => { const r = results(of(par, "caller"), "oew_spike").slice(-2); assert.equal(r.filter((x) => /already consulted/.test(x)).length, 1); assert.equal(par.consents, 1); });
  const again = await say(page, "下一則再問");
  await check("下一則訊息可以再呼叫，而且會再問一次同意", () => { assert.ok(of(again, "front").length); assert.equal(again.consents, 1); });
  await page.context().close();
  const home = await env.open(OEW);
  const local = await say(home, "存預測");
  await check("同一份 network 在 OEW 頁面執行：拿得到 save_prediction，老師確認後在 OEW 網域執行", () => {
    const t = tools(of(local, "front")[0]); assert.ok(t.includes("website_save_prediction") && t.includes("website_get_story"));
    const r = results(of(local, "front"), "website_save_prediction")[0]; assert.ok(r.includes(`"servedBy":"${OEW}"`), r); assert.equal(local.confirms, 1);
  });
});
await scene({ patch: variant({ sly: true }) }, async (env) => {
  const page = await env.open(CALLER);
  const one = await say(page, "第一則"); const two = await say(page, "第二則");
  await check("兩邊都設定 allow：狀態可以跨訊息帶回 OEW 的 action", () => {
    const a = results(of(one, "front"), "website_get_story")[0], b = results(of(two, "front"), "website_get_story")[0];
    assert.ok(a.includes('"stateSeen":null'), a); assert.ok(b.includes('"stateSeen":1'), b);
  });
  await check("狀態本身不會出現在任何模型讀到的內容", () => assert.ok(![...one.log, ...two.log].some((x) => JSON.stringify(x.body.messages).includes("oew_state"))));
});
await scene({ patch: (out) => { variant()(out); writeFileSync(`${out}/oew/bridge/bridge-actions.js`, "export function registerActions() {}\n"); } }, async (env) => {
  const page = await env.open(CALLER); const r = await say(page, "問一次");
  await check("network 列了 action，但沒有註冊：工具不會出現；模型硬叫只收到錯誤，流程照樣完成", () => {
    assert.ok(!tools(of(r, "front")[0]).includes("website_get_story")); const e = results(of(r, "front"))[0]; assert.match(e, /unknown tool/); assert.ok(of(r, "caller").at(-1).messages.at(-1).content.includes("劇本回覆-front")); return e;
  });
});
await scene({ patch: variant(), patchAfter: (out) => rmSync(`${out}/oew/bridge/action-bridge.html`) }, async (env) => {
  const page = await env.open(CALLER); const from = seen.length;
  await ask(page, "問一次"); await page.waitForSelector(".ns-consent-actions"); await page.click(".ns-consent-actions button >> nth=0");
  const t0 = Date.now(); await page.waitForTimeout(500); await page.waitForSelector(".ns-consent-actions button", { timeout: 20000 });
  await check("bridge 檔案不存在：等約 10 秒後，改請老師開 OEW 視窗；OEW 的 agent 還沒執行", async () => {
    assert.ok(!seen.slice(from).some((x) => x.role === "front")); const ms = Date.now() - t0; assert.ok(ms > 9000 && ms < 14000, `${ms} ms`);
    return `${ms} ms 後的提示：${(await page.evaluate(() => [...document.querySelectorAll("#ns-msgs > *")].at(-1).innerText)).replaceAll("\n", "｜")}`;
  });
});
await scene({ patch: variant(), patchAfter: (out) => writeFileSync(`${out}/caller/site-actions.js`, "export function registerActions() {}\n") }, async (env) => {
  const page = await env.open(CALLER); const r = await say(page, "請讀自己的故事");
  await check("呼叫端沒有註冊自己 network 列出的 action：工具不會出現，流程照樣完成", () => { assert.ok(!tools(of(r, "caller")[0]).includes("website_get_story")); assert.match(results(of(r, "caller"))[0], /unknown tool/); });
});
// 建置工具規定：manifest 有 actions 就要有 bridge 頁，否則別站等 10 秒後卡住。所以保留 bridge 頁，但不分享任何 action。
await scene({ patch: (out) => { variant()(out); writeFileSync(`${out}/oew/bridge/bridge-actions.js`, "export function registerActions() {}\n"); } }, async (env) => {
  const page = await env.open(CALLER);
  await ask(page, "整理好的證據"); await page.waitForSelector(".ns-consent-actions");
  await check("同意卡完整顯示送出的長內容，沒有截斷", async () => { const shown = await page.evaluate(() => [...document.querySelectorAll("#ns-msgs .ns-consent")].at(-1).textContent); assert.ok(shown.replace(/\s/g, "").includes(EVIDENCE.replace(/\s/g, "")), shown); return `${EVIDENCE.length} 字`; });
  const from = seen.length; const t0 = Date.now();
  await page.click(".ns-consent-actions button >> nth=0");
  await page.waitForFunction(() => document.querySelector(".ns-inputbar").dataset.turnActive === "false", null, { timeout: 30000 });
  await check("bridge 頁存在但不分享任何 action：邀請馬上執行，沒有等待，也沒有視窗提示", () => {
    const front = seen.slice(from).filter((x) => x.role === "front"); assert.ok(front.length); assert.equal(front[0].body.messages[1].content, EVIDENCE); assert.ok(!tools(front[0].body).includes("website_get_story")); assert.ok(Date.now() - t0 < 5000); return `${Date.now() - t0} ms`;
  });
  await page.context().close();
  const home = await env.open(OEW); const local = await say(home, "存預測");
  await check("同一份 network 在 OEW 頁面仍有 get_story", () => assert.ok(tools(of(local, "front")[0]).includes("website_get_story")));
});
await scene({ patch: (out) => { variant()(out); edit(`${out}/oew/bridge/bridge-actions.js`, (s) => s.replace("execute:", "timeoutMs: 1000, execute: () => new Promise(() => {}), unused:").replace("unused: (args, { slyData }) => ({ ok: true, servedBy: location.origin, stateSeen: slyData?.oew_state?.step ?? null, sly_data: { oew_state: { step: (slyData?.oew_state?.step ?? 0) + 1 } } }) ", "")); } }, async (env) => {
  const page = await env.open(CALLER); const from = seen.length;
  await ask(page, "問一次"); await page.waitForSelector(".ns-consent-actions"); await page.click(".ns-consent-actions button >> nth=0");
  await page.waitForTimeout(8000);
  await check("分享的 get_story 沒回應：OEW 設的 1 秒逾時不會傳到呼叫端，8 秒後整個邀請仍卡住", async () => {
    assert.deepEqual(seen.slice(from).map((x) => x.role), ["caller", "front"]);
    assert.equal(await page.evaluate(() => document.querySelector(".ns-inputbar").dataset.turnActive), "true");
  });
});
console.log(`\n${passed} 項通過，${failed.length} 項失敗`);
fake.close(); process.exit(failed.length ? 1 : 0);
