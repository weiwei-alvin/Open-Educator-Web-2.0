// 票 19 同意邊界：示範呼叫端在老師按下同意之前，不呼叫 OEW 的 Worker、不聯絡 OEW，也不把老師打的字送出這一頁。
// 真的 Chrome、兩個網域、真正的 Worker 程式碼；上游是照劇本回覆的假模型，不是 AI。
// 瀏覽器發出的每一個請求都記下來（Playwright 的 request 事件），存成 consent-network.json 當證據。
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { FAKE_KEY, agentOf, seen, startFakeOllama } from "./fake-ollama.mjs";
import { CALLER, OEW, buildAll, launch, open, startSites, worker } from "./harness.mjs";
import { answerFixed, composed } from "./steps.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const fake = await startFakeOllama(8898);
const w = await worker({ port: 8787, key: FAKE_KEY, upstream: "http://127.0.0.1:8898/v1" });
buildAll(w.url);
const sites = await startSites({ worker: w.url });
const browser = await launch();
const lines = [];
let passed = 0;
const check = async (name, fn) => { await fn(); passed++; lines.push(`PASS ${name}`); console.log(`PASS ${name}`); };
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
// 第三題故意不答（按「不知道，跳過」），全文要超過 140 字，確認同意卡顯示的是全文。
const ANSWERS = [
  "take 和 cost 我教了三次，學生還是用錯。",
  "用講義比較兩個字的句型，講解後寫十題選擇題，再對答案說明主詞的差別。",
  null,
  "請學生不看講義自己造兩個句子，大約一半的人把 take 寫成 cost，而且主詞放錯。這段回答故意寫長一點，用來確認同意卡顯示的是全文，不是開頭一小段。全文結束。",
];
const FULL = composed(ANSWERS);
const typed = ANSWERS.filter(Boolean);
const originOf = (url) => { try { return new URL(url).origin; } catch { return url; } };

/** 記下這個分頁之後發出的每一個請求，標上當時在哪個階段。 */
function record(page) {
  const net = { phase: "載入", entries: [] };
  page.context().on("request", (r) => net.entries.push({
    phase: net.phase, method: r.method(), url: r.url(), origin: originOf(r.url()), resourceType: r.resourceType(), postData: r.postData() ?? null,
  }));
  return net;
}
const carriesTyping = (entry) => typed.some((text) => [entry.url, entry.postData ?? ""].some((s) => s.includes(text) || decodeURIComponent(s).includes(text)));

const evidence = {};
try {
  const before = seen.length;
  const context = await browser.newContext({ viewport: { width: 1100, height: 1000 } });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  const net = record(page);
  await page.goto(CALLER);
  await page.waitForSelector('.oew-chat[data-ready="true"]');

  await check("載入時只向示範頁自己的網域要檔案：沒有任何請求到 OEW 或 Worker", async () => {
    assert.ok(net.entries.length > 0);
    assert.deepEqual(net.entries.filter((e) => e.origin !== CALLER), []);
    assert.deepEqual(sites.log, []);
    assert.equal(seen.length, before);
    assert.match(await page.textContent("#oew-disclosure"), /只留在這一頁，不會送到任何地方/);
    assert.equal(await page.textContent('[data-agent-check="send"]'), "下一步");
  });

  await check("回答固定問題（含一題按「不知道，跳過」）的整段時間，瀏覽器沒有發出任何請求", async () => {
    net.phase = "回答固定問題";
    await answerFixed(page, ANSWERS.slice(0, 1));
    const asked = await page.locator(".oew-assistant").allTextContents();
    assert.match(asked.join("\n"), /示範頁的固定問題（不是 AI）[\s\S]*你教了什麼、怎麼教的？/);
    await answerFixed(page, ANSWERS.slice(1));
    await page.waitForSelector(".oew-consent button");
    net.phase = "同意卡顯示中";
    await page.waitForTimeout(1000); // 讓可能延遲送出的請求有機會出現
    assert.deepEqual(net.entries.filter((e) => e.phase !== "載入"), []);
    assert.deepEqual(net.entries.filter(carriesTyping), []);
    assert.deepEqual(sites.log, []);
    assert.equal(seen.length, before);
    await shot(page, "19-1-同意前固定問題與同意卡");
  });

  await check("同意卡顯示照固定格式排出的完整全文（超過 140 字），未答的題目寫「不知道」，並註明沒有經過 AI", async () => {
    assert.ok(FULL.length > 140, `${FULL.length}`);
    assert.equal(await page.textContent(".oew-consent .oew-request"), FULL);
    assert.match(FULL, /學生錯在哪裡：不知道/);
    const card = await page.textContent(".oew-consent");
    assert.match(card, /沒有經過 AI/);
    assert.match(card, /同意後，才會第一次聯絡 OEW/);
  });

  let from;
  await check("同意後才第一次聯絡 OEW；第一次呼叫 Worker 就是邀請微課程 agent，送出的內容和同意卡一字不差", async () => {
    from = seen.length;
    net.phase = "同意後";
    await page.click(".oew-consent button >> nth=0");
    await page.waitForSelector(".oew-hypothesis", { timeout: 60000 });
    const after = net.entries.filter((e) => e.phase === "同意後");
    const firstOut = after.find((e) => e.origin !== CALLER);
    assert.equal(firstOut.url, `${OEW}/invite/agent-manifest.json`);
    const calls = after.filter((e) => e.url.startsWith(`${w.url}/`));
    assert.ok(calls.length > 0);
    const first = JSON.parse(calls.find((e) => e.method === "POST").postData);
    assert.deepEqual(first.messages.map((m) => m.role), ["system", "user"]);
    assert.equal(first.messages[1].content, FULL);
    assert.equal(agentOf(seen[from]), "growth_companion");
    assert.equal(seen[from].body.messages[1].content, FULL);
    // 邀請這一輪只有 OEW 的三個 agent，呼叫端自己的 AI 沒有參與。
    assert.deepEqual(seen.slice(from).map(agentOf), ["growth_companion", "challenge_diagnoser", "growth_companion", "learning_tutor", "growth_companion"]);
    assert.equal(await page.locator(".oew-consent").count(), 1);
    assert.equal(await page.locator(".oew-form").isHidden(), true);
    assert.match(await page.textContent(".oew-mode"), /由 AI 依你送出的內容整理/);
    await shot(page, "19-2-同意後的假設");
  });

  await check("選定假設後，呼叫端的 AI 才收到這一句；它在呼叫端網域呼叫 open_oew_page，打開前先問老師", async () => {
    const start = seen.length;
    await page.click(".oew-hypothesis input >> nth=1");
    await page.click('.oew-card button[type="submit"]');
    await page.waitForSelector("dialog[open]");
    assert.deepEqual(seen.slice(start).map(agentOf), ["teacher_ai"]);
    assert.match(seen[start].body.messages.at(-1).content, /^我選定的假設是：「兩個字的主詞沒有分清楚」/);
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.click("dialog[open] button >> nth=0")]);
    await popup.waitForSelector("#arrival-title");
    assert.equal(popup.url(), `${OEW}/zh/micro-course?from=demo-caller`);
    const text = await popup.innerText("main");
    for (const part of [ANSWERS[0], "教了什麼、怎麼教：用講義比較兩個字的句型", "學生錯在哪裡：不知道"]) assert.ok(text.includes(part), part);
    assert.deepEqual(errors, []);
  });
  evidence.allowed = net.entries;
  await context.close();

  await check("老師拒絕：沒有送出任何請求；回答留在這一頁，可以重新回答", async () => {
    const start = seen.length;
    const p = await open(browser, CALLER);
    const n = record(p);
    n.phase = "回答固定問題";
    await answerFixed(p, ANSWERS);
    await p.waitForSelector(".oew-consent button");
    n.phase = "拒絕後";
    await p.click(".oew-consent button >> nth=1");
    await p.waitForTimeout(1000);
    assert.match(await p.textContent(".oew-answer"), /沒有送出，也沒有聯絡 OEW/);
    assert.deepEqual(n.entries, []);
    assert.deepEqual(sites.log, []);
    assert.equal(seen.length, start);
    assert.equal(await p.locator(".oew-form").isHidden(), false);
    assert.equal(await p.textContent('label[for="oew-input"]'), "最近哪一堂課卡住了？");
    assert.equal(await p.locator(".oew-hypothesis").count(), 0);
    await shot(p, "19-3-拒絕後");
    evidence.declined = n.entries;
    await p.context().close();
  });

  await check("英文版：固定問題與說明都是英文，同意前一樣沒有請求", async () => {
    const start = seen.length;
    const p = await open(browser, `${CALLER}/?lang=en`, { viewport: { width: 390, height: 800 } });
    const n = record(p);
    n.phase = "回答固定問題";
    assert.match(await p.textContent("#oew-disclosure"), /stays on this page/);
    await answerFixed(p, ["take and cost", null, null, null]);
    await p.waitForSelector(".oew-consent button");
    const text = (await p.innerText("main")).replace("中文", "");
    assert.doesNotMatch(text, /[\u3400-\u9fff]/);
    assert.match(await p.textContent(".oew-request"), /^The difficulty: take and cost\nWhat was taught and how: Don’t know/);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(n.entries, []);
    assert.equal(seen.length, start);
    await p.context().close();
  });

  lines.push("", `${passed} 項通過`);
  console.log(`\n${passed} 項通過`);
} finally {
  writeFileSync(`${OUT}/consent.txt`, lines.join("\n") + "\n");
  writeFileSync(`${OUT}/consent-network.json`, JSON.stringify({
    note: "票 19 同意邊界的網路紀錄：瀏覽器在示範呼叫端（" + CALLER + "）發出的每一個請求。OEW 是 " + OEW + "，Worker 是 " + w.url + "。上游是假模型，不是 AI。",
    ...evidence,
  }, null, 2) + "\n");
  await browser.close();
  sites.stop();
  await w.stop();
  fake.close();
}
process.exit(0);
