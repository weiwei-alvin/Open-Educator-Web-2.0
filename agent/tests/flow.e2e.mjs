// 票 19 的整條流程：真的 Chrome、兩個網域、真正的 Worker 程式碼。上游是照劇本回覆的假模型，不是 AI。
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { FAKE_KEY, agentOf, seen, startFakeOllama } from "./fake-ollama.mjs";
import { CALLER, OEW, buildAll, launch, open, startSites, worker } from "./harness.mjs";
import { FIXED, answerFixed, composed } from "./steps.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const PORT = 8787;
const fake = await startFakeOllama(8898);
const options = { port: PORT, key: FAKE_KEY, upstream: "http://127.0.0.1:8898/v1" };
let w = await worker(options);
writeFileSync(`${OUT}/build.txt`, buildAll(w.url));
const sites = await startSites({ worker: w.url });
const browser = await launch();
const lines = [];
let passed = 0;
const check = async (name, fn) => { await fn(); passed++; lines.push(`PASS ${name}`); console.log(`PASS ${name}`); };
const send = async (page, text) => { await page.fill("#oew-input", text); await page.press("#oew-input", "Enter"); };
const idle = (page) => page.waitForFunction(() => !document.querySelector('[data-agent-check="send"]').disabled || document.querySelector(".oew-form").hidden, null, { timeout: 60000 });
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
const actions = (page) => page.evaluate(() => window.oewChat.engine.trace.events.filter((e) => e.kind === "tool" && e.phase === "end" && e.tool.startsWith("website_")).map((e) => ({ tool: e.tool, result: e.resultPreview })));
// 第三題（學生錯在哪裡）可以加上假模型的暗號。
const withFlag = (flag) => FIXED.map((answer, i) => (i === 2 ? `${answer} ${flag}` : answer));
/** 等呼叫端自己的 AI 呼叫的 site action 做完，回傳結果。 */
const actionDone = (page) => page.waitForFunction(() => window.oewChat.engine.trace.events.some((e) => e.kind === "tool" && e.phase === "end" && e.tool.startsWith("website_")), null, { timeout: 60000 });

try {
  let page;
  await check("同意前由頁面問固定問題，不是 AI；這時沒有任何對 OEW 的請求", async () => {
    page = await open(browser, CALLER);
    assert.match(await page.textContent("#intro"), /示範，不是合作夥伴/);
    assert.match(await page.textContent("#oew-disclosure"), /只留在這一頁/);
    assert.equal(await page.textContent('[data-agent-check="send"]'), "下一步");
    await answerFixed(page, FIXED.slice(0, 1));
    assert.match(await page.textContent(".oew-assistant .oew-text"), /你教了什麼、怎麼教的？/);
    assert.match(await page.textContent(".oew-assistant .oew-who"), /固定問題（不是 AI）/);
    assert.deepEqual(sites.log, []);
  });
  await check("同意卡顯示照固定格式排出的完整送出內容；同意前仍沒有對 OEW 的請求", async () => {
    await answerFixed(page, FIXED.slice(1));
    await page.waitForSelector(".oew-consent button");
    assert.equal(await page.textContent(".oew-request"), composed());
    assert.match(await page.textContent(".oew-consent"), /Cloudflare Worker 送到 Ollama Cloud/);
    await page.waitForTimeout(300);
    assert.deepEqual(sites.log, []);
    await shot(page, "1-同意卡");
  });
  const from = seen.length;
  await check("同意後從 OEW 網域載入，三個 agent 都真的執行，由成長夥伴委派", async () => {
    await page.click(".oew-consent button >> nth=0");
    await page.waitForSelector(".oew-hypothesis");
    await idle(page);
    const paths = sites.log.map((r) => r.path);
    assert.deepEqual(paths, ["/invite/agent-manifest.json", "/oew_micro_course.network.json", "/invite/links.json"].sort((a, b) => paths.indexOf(a) - paths.indexOf(b)));
    assert.ok(sites.log.every((r) => r.origin === CALLER && !r.headers.includes("authorization") && !r.headers.includes("cookie")));
    assert.deepEqual(seen.slice(from).map(agentOf), ["growth_companion", "challenge_diagnoser", "growth_companion", "learning_tutor", "growth_companion"]);
  });
  await check("同意卡的文字就是 OEW 收到的文字，沒有帶對話紀錄", () => {
    const { messages } = seen[from].body;
    assert.deepEqual(messages.map((m) => m.role), ["system", "user"]);
    assert.equal(messages[1].content, composed());
  });
  await check("被邀請時，OEW 的 agent 沒有任何 site action", () => {
    for (const s of seen.slice(from)) assert.equal((s.body.tools || []).some((t) => t.function.name.startsWith("website_")), false);
  });
  await check("老師改寫假設後，呼叫端的 open_oew_page 先問過才執行；網址不帶內容", async () => {
    assert.match(await page.textContent(".oew-mode"), /由 AI 依你送出的內容整理/);
    await page.click(".oew-hypothesis input >> nth=1");
    await page.fill('.oew-card textarea', "主詞分不清楚（老師改寫）");
    await shot(page, "2-選假設");
    await page.click('.oew-card button[type="submit"]');
    await page.waitForSelector("dialog[open]");
    assert.equal(sites.log.some((r) => r.path.includes("/micro-course")), false);
    await shot(page, "3-打開前確認");
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.click("dialog[open] button >> nth=0")]);
    await popup.waitForLoadState();
    assert.equal(popup.url(), `${OEW}/zh/micro-course?from=demo-caller`);
    await popup.waitForSelector("#arrival-title");
    await actionDone(page);
    const [action] = await actions(page);
    assert.equal(action.tool, "website_open_oew_page");
    assert.match(action.result, new RegExp(`"ranOn":"${CALLER}"`));
    lines.push(`  紀錄：呼叫者 teacher_ai（呼叫端自己的 AI）→ ${action.tool}，執行於 ${CALLER}`);
  });
  await check("整段流程只有一張邀請同意卡；同意後輸入框收起，就算再要求邀請也不會重送", async () => {
    assert.equal(await page.locator(".oew-consent").count(), 1);
    assert.equal(await page.locator(".oew-form").isHidden(), true);
    const before = sites.log.filter((r) => r.path.startsWith("/invite")).length;
    const decision = await page.evaluate(() => window.oewChat.engine.onConsent({ kind: "network", peerLabel: "Open Educator Web", peerOrigin: "localhost:3000", requestText: "AGAIN" }));
    assert.equal(decision, "decline");
    assert.equal(await page.locator(".oew-consent").count(), 1);
    assert.match(await page.locator(".oew-notice").last().textContent(), /已經邀請過 OEW/);
    assert.equal(sites.log.filter((r) => r.path.startsWith("/invite")).length, before);
    assert.deepEqual(page.errors, []);
    await page.context().close();
  });
  await check("老師拒絕邀請：OEW 完全沒有收到請求", async () => {
    sites.log.length = 0;
    const p = await open(browser, CALLER);
    await answerFixed(p);
    await p.click(".oew-consent button >> nth=1");
    await idle(p);
    assert.match(await p.textContent(".oew-answer"), /沒有送出/);
    assert.deepEqual(sites.log, []);
    assert.equal(await p.locator(".oew-hypothesis").count(), 0);
    await p.context().close();
  });
  await check("老師拒絕打開頁面：沒有開新分頁，也沒有對 OEW 的請求", async () => {
    const p = await open(browser, CALLER);
    await answerFixed(p);
    await p.click(".oew-consent button >> nth=0");
    await p.waitForSelector(".oew-hypothesis");
    sites.log.length = 0;
    await p.click(".oew-hypothesis input >> nth=0");
    await p.click('.oew-card button[type="submit"]');
    await p.click("dialog[open] button >> nth=1");
    await actionDone(p);
    assert.match((await actions(p))[0].result, /cancelled/);
    assert.equal(p.context().pages().length, 1);
    assert.deepEqual(sites.log, []);
    await p.context().close();
  });
  for (const rule of ["missing", "hang"]) {
    await check(`bridge 頁${rule === "missing" ? "不見" : "沒有回應"}時，邀請照樣完成`, async () => {
      for (const file of ["/bridge/action-bridge.html", "/bridge/agent-manifest.json"]) sites.rules.set(file, rule);
      const p = await open(browser, CALLER);
      await answerFixed(p);
      await p.click(".oew-consent button >> nth=0");
      await p.waitForSelector(".oew-hypothesis", { timeout: 8000 });
      sites.rules.clear();
      await p.context().close();
    });
  }
  await check("別站直接用根目錄網址邀請時，bridge 頁可以嵌入，而且沒有分享任何 action", async () => {
    const p = await open(browser, CALLER);
    const result = await p.evaluate(async (oew) => {
      const { registerRemoteActions } = await import("/runtime/action-transport.js");
      const { ActionRegistry } = await import("/runtime/actions.js");
      const manifest = await (await fetch(`${oew}/agent-manifest.json`)).json();
      const registry = new ActionRegistry();
      const started = performance.now();
      await registerRemoteActions(registry, { base: oew, network: "oew_micro_course" }, manifest);
      return { ms: performance.now() - started, shared: registry.entries.size };
    }, OEW);
    assert.equal(result.shared, 0);
    assert.ok(result.ms < 5000, `${result.ms}`);
    await p.context().close();
  });
  await check("假設格式錯一次：重試後正常，老師看到的是 AI 版本", async () => {
    const p = await open(browser, CALLER);
    await answerFixed(p, withFlag("BADONCE"));
    await p.click(".oew-consent button >> nth=0");
    await p.waitForSelector(".oew-hypothesis");
    assert.match(await p.textContent(".oew-mode"), /由 AI 依你送出的內容整理/);
    await p.context().close();
  });
  for (const [flag, name] of [["BADTWICE", "假設格式錯兩次"], ["NODIAGNOSIS", "OEW 沒有交出假設"]]) {
    await check(`${name}：改用固定規則版本，畫面明說不是 AI，仍可打開 OEW 頁面`, async () => {
      const p = await open(browser, CALLER);
      await answerFixed(p, withFlag(flag));
      await p.click(".oew-consent button >> nth=0");
      await p.waitForSelector(".oew-hypothesis");
      await idle(p);
      assert.match(await p.textContent(".oew-notice"), /不是 AI 的分析/);
      assert.match(await p.textContent(".oew-mode"), /固定規則模式，不是 AI/);
      await p.click(".oew-hypothesis input >> nth=0");
      await p.click('.oew-card button[type="submit"]');
      const [popup] = await Promise.all([p.waitForEvent("popup"), p.click("dialog[open] button >> nth=0")]);
      await popup.waitForLoadState();
      assert.match(popup.url(), /micro-course\?from=demo-caller$/);
      if (flag === "BADTWICE") await shot(p, "4-固定規則模式");
      await p.context().close();
    });
  }
  await check("OEW 頁面自己跑同一份 network；open_unit 由 OEW 的 runtime 在 OEW 網域執行", async () => {
    const p = await open(browser, `${OEW}/zh/micro-course`);
    assert.match(await p.textContent("#oew-disclosure"), /Cloudflare Worker 送到 Ollama Cloud/);
    const start = seen.length;
    await send(p, "take 和 cost 教不會");
    await p.waitForSelector(".oew-hypothesis");
    await idle(p);
    assert.deepEqual([...new Set(seen.slice(start).map(agentOf))].sort(), ["challenge_diagnoser", "growth_companion", "learning_tutor"]);
    await p.click(".oew-hypothesis input >> nth=0");
    await p.click('.oew-card button[type="submit"]');
    await p.waitForSelector(".oew-unit a");
    await idle(p);
    const [action] = await actions2(p, start);
    assert.match(action, new RegExp(`"servedBy":"${OEW}"`));
    assert.match(action, /"sources":\["Biggs/);
    lines.push(`  紀錄：呼叫者 growth_companion（OEW 自己的 runtime）→ website_open_unit，執行於 ${OEW}`);
    assert.equal(await p.getAttribute(".oew-unit a", "href"), "/zh/courses/teaching-present-perfect/unit-1");
    assert.deepEqual(p.errors, []);
    await shot(p, "5-OEW微課程頁");
    await p.context().close();
  });
  await check("公開 network 只有三個 agent，不含 get_story；兩個入口用同一份 network", async () => {
    const network = await (await fetch(`${OEW}/oew_micro_course.network.json`)).json();
    assert.deepEqual(network.tools.filter((t) => t.instructions).map((t) => t.name), ["growth_companion", "challenge_diagnoser", "learning_tutor"]);
    assert.equal(JSON.stringify(network).includes("get_story"), false);
    const [root, invite] = await Promise.all(["/", "/invite/"].map(async (d) => (await fetch(`${OEW}${d}agent-manifest.json`)).json().then((m) => new URL(`${OEW}${d}${m.networks[0].hocon}`).href)));
    assert.equal(root, invite);
  });
  await check("公開檔案都有 CORS，sandbox-worker 有 CSP；一般頁面沒有開放 CORS", async () => {
    for (const f of ["agent-manifest.json", "oew_micro_course.network.json", "links.json", "agent-mcp.json", "invite/agent-manifest.json", "invite/links.json", ".well-known/nsdeploy.json", ".well-known/nsdeploy-agent.json"]) {
      const r = await fetch(`${OEW}/${f}`);
      assert.deepEqual([f, r.status, r.headers.get("access-control-allow-origin")], [f, 200, "*"]);
    }
    assert.match((await fetch(`${OEW}/runtime/sandbox-worker.js`)).headers.get("content-security-policy"), /script-src blob:/);
    assert.equal((await fetch(`${OEW}/zh`)).headers.get("access-control-allow-origin"), null);
  });
  await check("名冊只有三個角色可以試用，其餘標示規劃中", async () => {
    const p = await open(browser, `${OEW}/zh/about`, { ready: false });
    assert.equal(await p.locator('a:has-text("試用")').count(), 3);
    assert.equal(await p.locator('dd:has-text("規劃中")').count(), 15);
    await p.context().close();
  });
  await check("英文版與 390px 手機寬度：沒有中文、沒有左右溢出", async () => {
    for (const url of [`${CALLER}/?lang=en`, `${OEW}/en/micro-course`]) {
      const p = await open(browser, url, { viewport: { width: 390, height: 800 } });
      const text = await p.evaluate(() => (document.querySelector(".page") || document.querySelector("main")).innerText.replace("中文", ""));
      assert.doesNotMatch(text, /[\u3400-\u9fff]/);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await p.context().close();
    }
  });

  await w.stop();
  w = await worker({ ...options, vars: { LIMIT_MONTH_USD: "0" } });
  await check("額度用完：呼叫端同意前不問 Worker，同意邀請時才知道；明說並改用固定規則模式，不呼叫模型，仍可打開 OEW", async () => {
    const before = seen.length;
    // OEW 頁面這時改用票 06 的固定選項，由 door.e2e.mjs 檢查。
    const p = await open(browser, CALLER);
    assert.equal(await p.locator(".oew-notice").count(), 0);
    await answerFixed(p);
    await p.click(".oew-consent button >> nth=0");
    await p.waitForSelector(".oew-hypothesis");
    assert.match(await p.textContent(".oew-notice"), /這個月的 AI 額度已經用完/);
    assert.match(await p.textContent(".oew-mode"), /固定規則模式，不是 AI/);
    await p.click(".oew-hypothesis input >> nth=0");
    await p.click('.oew-card button[type="submit"]');
    await p.click(".oew-unit button");
    const [popup] = await Promise.all([p.waitForEvent("popup"), p.click("dialog[open] button >> nth=0")]);
    await popup.waitForSelector("#arrival-title");
    await p.context().close();
    assert.equal(seen.length, before);
  });
  await w.stop();
  w = await worker(options);
  await check("邀請時模型不可用：明說並改用固定規則模式", async () => {
    const p = await open(browser, CALLER);
    await answerFixed(p, withFlag("FAIL500"));
    await p.click(".oew-consent button >> nth=0");
    await p.waitForSelector(".oew-hypothesis");
    assert.match(await p.textContent(".oew-notice"), /AI 模型暫時無法使用/);
    assert.equal(await p.locator(".oew-form").isHidden(), true);
    await p.context().close();
  });
  lines.push("", `${passed} 項通過`);
  console.log(`\n${passed} 項通過`);
} finally {
  writeFileSync(`${OUT}/flow.txt`, lines.join("\n") + "\n");
  await browser.close();
  sites.stop();
  await w.stop();
  fake.close();
}

/** OEW 頁面沒有把 engine 放到 window，從送給模型的工具結果讀 action 的回傳。 */
async function actions2(page, start) {
  return seen.slice(start).flatMap((s) => s.body.messages).filter((m) => m.role === "tool" && m.name === "website_open_unit").map((m) => m.content);
}
process.exit(0);
