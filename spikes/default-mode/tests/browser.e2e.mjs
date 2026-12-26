// 真的 Chrome、真的 Worker 程式碼、兩個網域。上游是照劇本回覆的假 Ollama，不是 AI。
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { FAKE_KEY, seen, startFakeOllama } from "../tools/fake-ollama.mjs";
import { CALLER, OEW, ask, startAll } from "../tools/harness.mjs";

const fake = await startFakeOllama(8898);
const base = { key: FAKE_KEY, upstream: "http://127.0.0.1:8898/v1", model: "deepseek-v4.1-flash:1017" };
mkdirSync("shots", { recursive: true });
let passed = 0;
const check = async (name, fn) => { await fn(); passed++; console.log(`PASS ${name}`); };
const agentsSeen = (from) => seen.slice(from).map((s) => s.body.messages[0].content.match(/成長夥伴，|卡點診斷員|老師的 AI 助理/)?.[0]);
const idle = (page) => page.waitForFunction(() => document.querySelector(".ns-inputbar").dataset.turnActive === "false", null, { timeout: 60000 });

let env = await startAll(base);
try {
  await check("同意前，OEW 伺服器沒有收到任何請求；同意卡有告知 Ollama Cloud", async () => {
    const before = env.oewRequests().length;
    const page = await env.open(CALLER);
    await ask(page);
    await page.waitForSelector(".ns-consent-actions");
    await page.waitForTimeout(500);
    assert.equal(env.oewRequests().length, before);
    assert.match(await page.textContent(".oew-disclosure"), /Cloudflare Worker 送到 Ollama Cloud/);
    await page.screenshot({ path: "shots/1-consent.png" });

    const from = seen.length;
    await page.click(".ns-consent-actions button >> nth=0");
    await page.waitForSelector("dialog[open]");
    await page.screenshot({ path: "shots/2-confirm-local-action.png" });
    assert.equal(await page.textContent("#saved"), "（還沒有）");
    await page.click("dialog[open] button:has-text('Confirm')");
    await idle(page);
    await page.screenshot({ path: "shots/3-done.png" });
    page.first = { requests: env.oewRequests().slice(before), agents: agentsSeen(from), saved: await page.textContent("#saved"), errors: page.errors, spans: await page.evaluate(() => window.spans) };
    globalThis.first = page.first;
    globalThis.firstSeen = seen.slice(from);
    await page.context().close();
  });
  await check("同意後，從第二個網域載入 manifest 與 network", () => {
    const paths = first.requests.map((r) => r.path);
    for (const p of ["/agent-manifest.json", "/oew_spike.network.json"]) assert.ok(paths.includes(p), `${p} 不在 ${paths}`);
  });
  await check("成長夥伴真的委派給診斷員", () => {
    const i = first.agents.indexOf("卡點診斷員");
    assert.ok(i > 0 && first.agents[i - 1] === "成長夥伴，", String(first.agents));
  });
  await check("OEW 的 get_story 在 OEW 自己的網域執行（bridge）", () => {
    const results = firstSeen.flatMap((s) => s.body.messages).filter((m) => m.role === "tool" && m.name === "website_get_story");
    assert.ok(results.length && results[0].content.includes(`"servedBy":"${OEW}"`), JSON.stringify(results[0]));
  });
  await check("呼叫端的 local site action 經老師確認後執行", () => assert.equal(first.saved, "下一堂先讓學生說一句自己的 take 句子"));
  await check("對 OEW 的請求沒有帶金鑰或 cookie；頁面沒有錯誤", () => {
    assert.ok(first.requests.every((r) => !r.authorization && !(r.cookies || []).length), JSON.stringify(first.requests[0]));
    assert.deepEqual(first.errors, []);
  });
  await check("老師拒絕邀請：OEW 完全沒有收到請求", async () => {
    const page = await env.open(CALLER);
    const before = env.oewRequests().length;
    await ask(page);
    await page.waitForSelector(".ns-consent-actions");
    await page.click(".ns-consent-actions button:has-text('Decline')");
    await page.waitForSelector("dialog[open]");
    await page.click("dialog[open] button:has-text('Cancel')");
    await idle(page);
    assert.equal(env.oewRequests().length, before);
    assert.equal(await page.textContent("#saved"), "（還沒有）"); // 同時驗證拒絕寫入
    await page.context().close();
  });
  await check("在 OEW 自己的頁面也能委派並呼叫 local site action", async () => {
    const page = await env.open(OEW);
    const from = seen.length;
    await ask(page);
    await page.waitForFunction(() => /劇本回覆/.test(document.querySelector("#ns-msgs").textContent), null, { timeout: 30000 });
    assert.ok(agentsSeen(from).includes("卡點診斷員"));
    assert.ok(seen.slice(from).some((s) => s.body.messages.some((m) => m.name === "website_get_story" && m.content.includes(OEW))));
    await page.context().close();
  });
  await env.stop();

  env = await startAll({ ...base, vars: { LIMIT_MONTH_USD: "0" } });
  await check("額度用完：頁面明說，並顯示固定規則模式", async () => {
    const from = seen.length;
    const page = await env.open(OEW);
    await ask(page);
    await page.waitForSelector("#scripted:not([hidden])");
    assert.match(await page.textContent("#mode"), /這個月的 AI 額度已經用完.*不是 AI/);
    assert.equal(seen.length, from);
    await page.screenshot({ path: "shots/4-scripted.png" });
    await page.context().close();
  });
  console.log(`\n${passed} 項通過`);
} finally {
  await env.stop();
  fake.close();
}
process.exit(0);
