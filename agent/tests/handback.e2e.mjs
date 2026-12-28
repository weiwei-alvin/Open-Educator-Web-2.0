// 票 20：示範呼叫端 → OEW 頁面 → 交回。真的 Chrome、兩個網域、真正的 Worker 程式碼；上游是假模型，不是 AI。
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { handbackErrors } from "../shared/handoff.js";
import { FAKE_KEY, agentOf, seen, startFakeOllama } from "./fake-ollama.mjs";
import { CALLER, OEW, buildAll, launch, open, startSites, worker } from "./harness.mjs";
import { FIXED, SHEET, UNIT, answerFixed, finishUnit, portfolio } from "./steps.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const fake = await startFakeOllama(8898);
const options = { port: 8787, key: FAKE_KEY, upstream: "http://127.0.0.1:8898/v1" };
let w = await worker(options);
buildAll(w.url);
const sites = await startSites({ worker: w.url });
const browser = await launch();
const lines = [];
let passed = 0;
const check = async (name, fn) => { await fn(); passed++; lines.push(`PASS ${name}`); console.log(`PASS ${name}`); };
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
// 呼叫端的 AI 讀完第 n 份交回摘要（同意後輸入框已收起，不能再用送出鈕判斷它做完沒有）。
const summaries = (page, n) => page.waitForFunction((n) => [...document.querySelectorAll(".oew-assistant .oew-text")].filter((e) => e.textContent.includes("收到交回的摘要")).length >= n, n, { timeout: 60000 });
const DIFFICULTY = FIXED[0];
const EVIDENCE = FIXED[2];
// 帶去 OEW 的證據：同意前三個固定問題的回答，各自標上題目。
const EVIDENCE_LINES = `教了什麼、怎麼教：${FIXED[1]}\n學生錯在哪裡：${FIXED[2]}\n沒有提示時會不會自己用：${FIXED[3]}`;
const PRIVATE = { reflection: "反思不外流-7731", activity: "活動不外流-7732" };

/** 在呼叫端走到確認視窗。 */
async function toDialog(page) {
  await answerFixed(page);
  await page.click(".oew-consent button >> nth=0");
  await page.waitForSelector(".oew-hypothesis");
  await page.click(".oew-hypothesis input >> nth=1");
  await page.click('.oew-card button[type="submit"]');
  await page.waitForSelector("dialog[open]");
}
async function openOew(page) {
  const [popup] = await Promise.all([page.waitForEvent("popup"), page.click("dialog[open] button >> nth=0")]);
  popup.setDefaultTimeout(10000);
  popup.errors = [];
  popup.on("pageerror", (e) => popup.errors.push(String(e)));
  popup.on("console", (m) => { if (m.type() === "error") popup.errors.push(m.text()); });
  return popup;
}
const accept = async (popup) => { await popup.click("text=保存在這台裝置，開始微課程"); await popup.waitForSelector("#route-title"); };

try {
  const page = await open(browser, CALLER);
  let popup;
  await check("確認視窗列出要帶過去的全文；按下打開前，OEW 沒有收到任何頁面請求", async () => {
    await toDialog(page);
    const dialog = await page.innerText("dialog[open]");
    for (const text of [DIFFICULTY, EVIDENCE, "兩個字的主詞沒有分清楚", "該用 take 卻用 cost", "主詞都對", "錯句的主詞"]) assert.ok(dialog.includes(text), text);
    assert.equal(sites.log.some((r) => r.path.includes("micro-course") && !r.path.endsWith(".json")), false);
    await shot(page, "20-1-打開前看全文");
  });
  await check("OEW 頁面先給老師看，還沒有存任何東西；內容不在網址，也沒有送到 OEW 的伺服器", async () => {
    popup = await openOew(page);
    await popup.waitForSelector("#arrival-title");
    const text = await popup.innerText("main");
    for (const part of [DIFFICULTY, EVIDENCE, "兩個字的主詞沒有分清楚", "錯句的主詞"]) assert.ok(text.includes(part), part);
    assert.equal(await popup.locator("#oew-input").count(), 0);
    assert.equal(await popup.evaluate(() => localStorage.length), 0);
    assert.equal(popup.url(), `${OEW}/zh/micro-course?from=demo-caller`);
    await shot(popup, "20-2-OEW先給老師看");
  });
  await check("老師保存後才寫入，由 OEW 頁面寫；沒有核准的故事就跳過，直接接單元一", async () => {
    await accept(popup);
    const [record] = (await portfolio(popup)).records;
    assert.deepEqual([record.mode, record.difficulty, record.evidence, record.hypotheses[0].text, record.hypotheses[0].edited], ["agent", DIFFICULTY, EVIDENCE_LINES, "兩個字的主詞沒有分清楚", false]);
    assert.equal(popup.url(), `${OEW}/zh/micro-course`);
    assert.equal(await popup.locator("text=讀這段經歷").count(), 0);
    assert.equal((await fetch(`${OEW}/zh/micro-course/story`)).status, 404);
    assert.equal(await popup.locator("#oew-input").count(), 0);
  });
  await check("還沒走完也能先交回：沒做的部分留空，不代填", async () => {
    await popup.click("text=還沒走完，也可以先把目前的進度交回去");
    assert.match(await popup.innerText("section[aria-labelledby=handback-title] pre"), /下一堂課的一小步：（還沒寫）/);
    await popup.click("text=交回原本的 AI");
    await popup.waitForSelector("text=已經交回");
    await page.waitForSelector(".oew-handback");
    assert.match(await page.innerText(".oew-handback"), /還沒走完[\s\S]*（沒有寫）/);
    await summaries(page, 1);
  });
  let handedBack;
  await check("單元一（含方法卡與出處）、工作表、預測做完，頁面列出會交回的全文", async () => {
    await popup.click("text=打開單元一");
    await popup.waitForURL(`${OEW}${UNIT}`);
    await finishUnit(popup, PRIVATE.reflection);
    await popup.click('nav button:has-text("5")');
    assert.match(await popup.innerText("main"), /Biggs, J\. \(1996\)[\s\S]*Lightbown[\s\S]*Norris[\s\S]*還沒有經過審查/);
    await shot(popup, "20-3-方法卡");
    await popup.click('main button:text-is("下一步")');
    await popup.click("text=完成這個單元");
    await popup.goto(`${OEW}${SHEET}`);
    await popup.waitForSelector("fieldset:not([disabled]) #field-topic");
    for (const [field, text] of Object.entries({ outcome: "學生能自己寫出三句", activities: PRIVATE.activity, next_step: "先改三句的主詞", prediction: "一半的人會改對", compare_later: "下週三看新寫的句子" })) await popup.fill(`#field-${field}`, text);
    await popup.click("text=完成，存進成長檔案");
    await popup.getByText("已存進成長檔案", { exact: true }).waitFor();
    await popup.click("text=回到你的微課程");
    await popup.waitForSelector("#summary-title");
    handedBack = await popup.innerText("section[aria-labelledby=handback-title] pre");
    for (const part of [DIFFICULTY, "先改三句的主詞", "一半的人會改對", "下週三看新寫的句子", "為什麼教了卻不會用"]) assert.ok(handedBack.includes(part), part);
    assert.match(await popup.innerText("main"), /示範頁上的 AI 會讀這份摘要/);
    await shot(popup, "20-4-交回前看全文");
  });
  await check("交回後呼叫端照原文顯示，它的 AI 收到同一份；格式正確，沒有禁止欄位", async () => {
    await popup.reload(); // 重新整理後仍找得到原本的頁面
    await popup.waitForSelector("#summary-title");
    const before = seen.length;
    await popup.click("text=交回原本的 AI");
    await popup.waitForSelector("text=已經交回");
    await summaries(page, 2);
    const card = await page.locator(".oew-handback").last().innerText();
    for (const part of ["已經走完", "先改三句的主詞", "一半的人會改對", "下週三看新寫的句子", "即將開放"]) assert.ok(card.includes(part), part);
    assert.match(await page.locator(".oew-assistant .oew-text").last().textContent(), /先改三句的主詞/);
    assert.deepEqual(seen.slice(before).map(agentOf), ["teacher_ai"]);
    const sent = seen.at(-1).body.messages.at(-1).content;
    const handback = JSON.parse(sent.slice(sent.indexOf("{")));
    assert.deepEqual(handbackErrors(handback, OEW), []);
    assert.deepEqual([handback.status, handback.mode, handback.micro_course.id], ["completed", "agent", "teaching-present-perfect/unit-1"]);
    for (const secret of Object.values(PRIVATE)) for (const place of [JSON.stringify(seen), await page.innerText("main"), handedBack]) assert.ok(!place.includes(secret), secret);
    writeFileSync(`${OUT}/交回摘要範例.json`, JSON.stringify(handback, null, 2) + "\n");
    writeFileSync(`${OUT}/交回文字範例.txt`, handedBack + "\n");
    await page.locator(".oew-handback").last().scrollIntoViewIfNeeded();
    await shot(page, "20-5-呼叫端收到摘要");
  });
  await check("呼叫端拒收格式不符的摘要，也不理會其他視窗送來的訊息", async () => {
    const cards = await page.locator(".oew-handback").count();
    const replies = await popup.evaluate(async ({ origin, handback }) => {
      const { id } = JSON.parse(sessionStorage.getItem("oew:handoff"));
      const results = [];
      addEventListener("message", (e) => results.push(e.data.ok));
      opener.postMessage({ protocol: "oew.handoff/0.1", type: "handback", id, handback: { ...handback, api_key: "x" } }, origin);
      opener.postMessage({ protocol: "oew.handoff/0.1", type: "handback", id, handback: { ...handback, return_link: "https://elsewhere.example/" } }, origin);
      opener.postMessage({ protocol: "oew.handoff/0.1", type: "handback", id: "other", handback }, origin);
      await new Promise((r) => setTimeout(r, 500));
      return results;
    }, { origin: CALLER, handback: (() => { const s = seen.at(-1).body.messages.at(-1).content; return JSON.parse(s.slice(s.indexOf("{"))); })() });
    assert.deepEqual(replies, [false, false]);
    await page.evaluate(() => window.postMessage({ protocol: "oew.handoff/0.1", type: "ready" }, "*"));
    assert.equal(await page.locator(".oew-handback").count(), cards);
  });
  await check("原本的頁面關掉後：明說沒收下，改用複製文字，內容和畫面一樣", async () => {
    await popup.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: OEW });
    await page.close();
    await popup.click("text=交回原本的 AI");
    await popup.waitForSelector("text=原本的頁面沒有收下");
    await popup.bringToFront();
    await popup.click("text=複製文字");
    await popup.waitForSelector("text=已複製");
    assert.equal((await popup.evaluate(() => navigator.clipboard.readText())).trim(), handedBack.trim());
    assert.deepEqual(popup.errors, []);
    await popup.context().close();
  });
  await check("在 OEW 選擇不要保存：什麼都沒存，仍可從這裡開始", async () => {
    const p = await open(browser, CALLER);
    await toDialog(p);
    const q = await openOew(p);
    await q.click("text=不要保存");
    await q.waitForSelector("text=沒有保存任何內容");
    await q.waitForSelector('.oew-chat[data-ready="true"]');
    assert.equal(await portfolio(q), null);
    assert.equal(await q.evaluate(() => sessionStorage.getItem("oew:handoff")), null);
    await p.context().close();
  });
  await check("別的網域打開 OEW 並送內容：不收，照常可以開始", async () => {
    const context = await browser.newContext();
    const other = await context.newPage();
    await other.goto("http://localhost:3100/zh"); // 不是指定的呼叫端網域
    const [q] = await Promise.all([context.waitForEvent("page"), other.evaluate((url) => {
      const start = { language: "zh", mode: "agent", unit_id: "unit-1", difficulty: "冒充", evidence: "", hypotheses: [{ text: "冒充", support: "", counter_evidence: "", missing: "", edited: false }] };
      const child = window.open(url);
      setInterval(() => child.postMessage({ protocol: "oew.handoff/0.1", type: "start", id: "x", start }, "*"), 100);
    }, `${OEW}/zh/micro-course?from=demo-caller`)]);
    await q.waitForSelector("text=沒有收到你原本的 AI 帶來的內容");
    await q.waitForSelector("#oew-input");
    assert.equal((await q.innerText("main")).includes("冒充"), false);
    await context.close();
  });
  await w.stop();
  w = await worker({ ...options, vars: { LIMIT_MONTH_USD: "0" } });
  await check("額度用完：仍可帶著固定規則的假設走到 OEW，全程標示不是 AI，交回時不呼叫模型", async () => {
    const before = seen.length;
    const p = await open(browser, CALLER);
    await answerFixed(p);
    await p.click(".oew-consent button >> nth=0");
    await p.click(".oew-hypothesis input >> nth=0");
    await p.click('.oew-card button[type="submit"]');
    await p.click(".oew-unit button");
    await p.waitForSelector("dialog[open]");
    const q = await openOew(p);
    await q.waitForSelector("#arrival-title");
    assert.match(await q.innerText("main"), /固定選項，不是 AI/);
    await accept(q);
    assert.equal((await portfolio(q)).records[0].mode, "scripted");
    await q.click("text=還沒走完，也可以先把目前的進度交回去");
    await q.click("text=交回原本的 AI");
    await q.waitForSelector("text=已經交回");
    assert.match(await p.innerText(".oew-handback"), /事先寫好的內容，不是 AI/);
    assert.equal(seen.length, before);
    await p.context().close();
  });
  await check("英文版與 390px 手機寬度：沒有中文、沒有左右溢出", async () => {
    const p = await open(browser, `${CALLER}/?lang=en`, { viewport: { width: 390, height: 800 } });
    const look = async (target) => {
      const text = await target.evaluate(() => (document.querySelector("dialog[open]") || document.querySelector("main")).innerText.replace("中文", ""));
      assert.doesNotMatch(text, /[\u3400-\u9fff]/);
      assert.ok(await target.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    };
    await answerFixed(p, ["take and cost", null, null, null]);
    await look(p);
    await p.click(".oew-consent button >> nth=0");
    await p.click(".oew-hypothesis input >> nth=0");
    await p.click('.oew-card button[type="submit"]');
    await p.click(".oew-unit button");
    await p.waitForSelector("dialog[open]");
    await look(p);
    const q = await openOew(p);
    await q.setViewportSize({ width: 390, height: 800 });
    await q.waitForSelector("#arrival-title");
    await look(q);
    await q.click("text=Save on this device and start");
    await q.click("text=Not finished yet? You can still hand back what you have");
    await look(q);
    await shot(q, "20-6-英文手機交回");
    await q.click("text=Hand back to my AI");
    await q.waitForSelector("text=Handed back.");
    await look(p);
    assert.deepEqual([...p.errors, ...q.errors], []);
    await p.context().close();
  });
  lines.push("", `${passed} 項通過`);
  console.log(`\n${passed} 項通過`);
} finally {
  writeFileSync(`${OUT}/handback.txt`, lines.join("\n") + "\n");
  await browser.close();
  sites.stop();
  await w.stop();
  fake.close();
}
process.exit(0);
