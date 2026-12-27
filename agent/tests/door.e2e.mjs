// 票 06：首頁門二到三卡摘要。真的 Chrome、正式建置的網站；AI 那幾項的上游是照劇本回覆的假模型，不是 AI。
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { FAKE_KEY, seen, startFakeOllama } from "./fake-ollama.mjs";
import { OEW, buildAll, launch, open, startSites, worker } from "./harness.mjs";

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
const FLOW = `${OEW}/zh/micro-course`;
const UNIT = "/zh/courses/teaching-present-perfect/unit-1";
/** 首頁：等到 React 接手表單再操作。 */
const SHEET = "/zh/courses/teaching-present-perfect/unit-3";
const plain = async (url, extra) => {
  const page = await open(browser, url, { ready: false, ...extra });
  await page.waitForLoadState("networkidle");
  return page;
};
const portfolio = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("oew:portfolio:v1")));
const texts = (page, selector) => page.locator(selector).allInnerTexts();
const answer = async (page, { situation, independent, practice, topic }) => {
  for (const [name, value] of Object.entries({ situation, independent, practice })) await page.check(`input[name="tree-${name}"][value="${value}"]`);
  if (topic) await page.fill("#tree-topic", topic);
};
const toOptions = (page) => page.click("text=不送給 AI，改用固定選項");
const confirm = (page) => page.click('form[aria-labelledby="tree-title"] button[type="submit"]');

/** 照老師的操作把單元一做完。 */
async function finishUnit(page) {
  for (;;) {
    for (const set of await page.locator("main fieldset").all()) await set.locator("input").first().check();
    for (const box of await page.locator("main textarea").all()) await box.fill("練習沒有對準目標。");
    const last = await page.locator("text=完成這個單元").count();
    await page.click(last ? "text=完成這個單元" : 'main button:text-is("下一步")');
    if (last) return;
  }
}

/** 寫一小步與預測，存進成長檔案，再回微課程頁。 */
async function finishSheet(page, { step, guess }) {
  await page.goto(`${OEW}${SHEET}`);
  await page.waitForSelector("fieldset:not([disabled]) #field-topic");
  await page.fill("#field-next_step", step);
  await page.fill("#field-prediction", guess);
  await page.click("text=完成，存進成長檔案");
  await page.getByText("已存進成長檔案", { exact: true }).waitFor();
  await page.click("text=回到你的微課程");
  await page.waitForSelector("#summary-title");
}

const CASES = [
  { say: "考卷都對，作文裡一句都沒用", situation: "recognise", independent: "rare", practice: "guided", topic: "現在完成式" },
  { say: "take 和 cost 教了三次還是錯", situation: "confuse", independent: "wrong", practice: "explain", topic: "take／cost／spend／pay" },
  { say: "問問題都沒人回答", situation: "silent", independent: "unseen", practice: "guided", topic: "週末計畫" },
];

try {
  let page;
  await check("首頁門二把文字帶到微課程頁；網址、瀏覽器儲存與模型都沒有收到", async () => {
    page = await plain(`${OEW}/zh`);
    await page.click('button:text-is("找出可能的原因")');
    await page.waitForSelector("text=還沒有寫內容");
    await page.fill("#bottleneck", CASES[1].say);
    await page.click('button:text-is("找出可能的原因")');
    await page.waitForSelector('.oew-chat[data-ready="true"]');
    assert.equal(page.url(), FLOW);
    assert.equal(await page.inputValue("#oew-input"), CASES[1].say);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, JSON.stringify({ ...sessionStorage }).includes("take")]), [0, false]);
    assert.equal(seen.length, 0);
    assert.ok(sites.log.every((r) => !decodeURIComponent(r.path).includes("take")));
    await shot(page, "06-1-門二帶到微課程頁");
  });
  await check("改用固定選項：文字帶過去，標示不是 AI；三題選好才列出假設", async () => {
    await toOptions(page);
    assert.equal(await page.inputValue("#tree-difficulty"), CASES[1].say);
    assert.match(await page.textContent('form[aria-labelledby="tree-title"]'), /固定規則模式，不是 AI/);
    assert.match(await page.textContent('form[aria-labelledby="tree-title"]'), /你寫的文字不會被分析/);
    assert.equal(await page.locator('input[name="tree-hypothesis"]').count(), 0);
    await answer(page, CASES[1]);
    assert.equal(await page.locator('input[name="tree-hypothesis"]').count(), 3);
    assert.equal(await page.locator('input[name="tree-hypothesis"]:checked').count(), 0);
    assert.equal(await page.locator('fieldset dt:text-is("支持")').count(), 3);
    assert.equal(await page.locator('fieldset dt:text-is("反證")').count(), 3);
    assert.equal(await page.locator('fieldset dt:text-is("還缺什麼")').count(), 3);
  });
  await check("沒選假設、沒寫困難時不能確認", async () => {
    await confirm(page);
    assert.match(await page.textContent('form[aria-labelledby="tree-title"]'), /先選一個，或自己寫一句/);
    await page.fill("#tree-difficulty", " ");
    await confirm(page);
    assert.match(await page.textContent('form[aria-labelledby="tree-title"]'), /請先寫下你的困難/);
    assert.equal(await portfolio(page), null);
    await page.fill("#tree-difficulty", CASES[1].say);
  });
  await check("換情況時，舊的選擇會清掉；選「都不是」時照實說沒有適合的原因", async () => {
    await page.check('input[name="tree-hypothesis"] >> nth=0');
    await page.check('input[name="tree-situation"][value="silent"]');
    assert.equal(await page.inputValue("#tree-hypothesis"), "");
    await page.check('input[name="tree-situation"][value="other"]');
    assert.match(await page.textContent('form[aria-labelledby="tree-title"]'), /還沒有適合你的原因/);
    assert.equal(await page.locator('input[name="tree-hypothesis"]').count(), 0);
    await page.check('input[name="tree-situation"][value="confuse"]');
  });
  await check("改寫假設再確認：存下老師的版本，標示固定選項，沒有呼叫模型", async () => {
    await page.check('input[name="tree-hypothesis"][value="first-language"]');
    await page.fill("#tree-hypothesis", "學生照中文的說法選主詞（老師改寫）");
    await shot(page, "06-2-選項與假設");
    await confirm(page);
    await page.waitForSelector("#route-title");
    assert.equal(await page.evaluate(() => document.activeElement.id), "route-title");
    const [record] = (await portfolio(page)).records;
    assert.deepEqual([record.mode, record.situation, record.difficulty, record.hypotheses[0].text, record.hypotheses[0].edited], ["scripted", "confuse", CASES[1].say, "學生照中文的說法選主詞（老師改寫）", true]);
    assert.match(record.sheet.prefill.next_step, /「take／cost／spend／pay」/);
    assert.equal(record.plan, null);
    const route = await page.innerText('section[aria-labelledby="route-title"]');
    assert.match(route, /假設來自固定選項，不是 AI/);
    assert.match(route, /你改寫過這一句/);
    assert.match(route, /上完單元一、存好工作表後，這裡會整理成一頁摘要/);
    assert.equal(await page.locator("#summary-title").count(), 0);
    assert.equal(seen.length, 0);
  });
  await check("重新整理後還在；單元一、工作表、預測做完再回來，三卡對應所選假設與老師寫的內容", async () => {
    await page.reload();
    await page.waitForSelector("#route-title");
    assert.equal(await page.locator("#oew-input").count(), 0);
    await page.click("text=打開單元一");
    await page.waitForURL(`${OEW}${UNIT}`);
    await finishUnit(page);
    await page.click("text=回到你的微課程");
    await page.waitForSelector("#route-title");
    assert.equal(await page.locator("#summary-title").count(), 0);
    await page.click("text=打開工作表");
    await page.waitForURL(`${OEW}${SHEET}`);
    await page.waitForSelector("fieldset:not([disabled]) #field-topic");
    assert.equal(await page.inputValue("#difficulty"), CASES[1].say);
    assert.equal(await page.inputValue("#field-topic"), CASES[1].topic);
    assert.match(await page.inputValue("#field-outcome"), /先決定主詞，再選「take／cost／spend／pay」/);
    assert.equal(await page.inputValue("#field-next_step"), "");
    assert.equal(await page.inputValue("#field-prediction"), "");
    assert.match(await page.textContent("#hint-next_step"), /選三個常見的錯句/);
    await shot(page, "06-6-工作表預填");
    await finishSheet(page, { step: "先改三句的主詞", guess: "一半的人會改對" });
    assert.equal(await page.getAttribute('section[aria-labelledby="card-learn"] a', "href"), UNIT);
    assert.match(await page.innerText('section[aria-labelledby="card-learn"]'), /它不會教你怎麼解釋這幾個用法的差別/);
    assert.match(await page.innerText('section[aria-labelledby="card-explore"]'), /老師改寫[\s\S]*挑三個錯句[\s\S]*和母語的說法無關/);
    assert.match(await page.innerText('section[aria-labelledby="card-practise"]'), /先改三句的主詞[\s\S]*一半的人會改對/);
    await shot(page, "06-3-三卡摘要");
  });
  await check("從首頁帶新的困難來：先開始新的，也可以接著上次的；舊紀錄不會不見", async () => {
    await page.click('header a[href="/zh"]');
    await page.fill("#bottleneck", CASES[2].say);
    await page.click('button:text-is("找出可能的原因")');
    await page.waitForSelector('.oew-chat[data-ready="true"]');
    assert.equal(await page.inputValue("#oew-input"), CASES[2].say);
    await page.click("text=接著上次的");
    await page.waitForSelector("#summary-title");
    await page.click("text=再找一個新的困難");
    await page.waitForSelector('.oew-chat[data-ready="true"]');
    assert.equal(await page.inputValue("#oew-input"), "");
    const saved = await portfolio(page);
    assert.deepEqual([saved.records.length, saved.current], [1, null]);
    assert.deepEqual(page.errors, []);
    await page.context().close();
  });
  await check("三種不同卡點：假設、摘要與工作表草稿都不同", async () => {
    const results = [];
    for (const item of CASES) {
      const p = await open(browser, FLOW);
      await toOptions(p);
      await p.fill("#tree-difficulty", item.say);
      await answer(p, item);
      const hypotheses = await texts(p, 'fieldset:has(input[name="tree-hypothesis"]) label');
      await p.check('input[name="tree-hypothesis"] >> nth=0');
      await confirm(p);
      await p.goto(`${OEW}${UNIT}`);
      await finishUnit(p);
      await finishSheet(p, { step: `${item.topic}：下一堂先試`, guess: `${item.topic}：會有一半` });
      const cards = await texts(p, '[aria-labelledby^="card-"]');
      const [{ sheet }] = (await portfolio(p)).records;
      assert.ok(cards[1].includes(hypotheses[0].trim()));
      results.push({ 卡點: item.say, 假設: hypotheses, 三卡: cards, 工作表草稿: sheet.prefill });
      assert.deepEqual(p.errors, []);
      await p.context().close();
    }
    const pieces = (r) => [...r.假設, ...r.三卡, ...Object.values(r.工作表草稿)];
    const all = results.flatMap(pieces);
    assert.equal(new Set(all).size, all.length);
    assert.equal(seen.length, 0);
    writeFileSync(`${OUT}/三種卡點對照.json`, JSON.stringify(results, null, 2) + "\n");
  });
  await check("AI 對話：選定假設後存成 AI 整理的紀錄，不寫一小步", async () => {
    const p = await open(browser, FLOW);
    await p.fill("#oew-input", "take 和 cost 教不會");
    await p.press("#oew-input", "Enter");
    await p.waitForSelector(".oew-hypothesis");
    await p.waitForFunction(() => !document.querySelector('[data-agent-check="send"]').disabled);
    await p.check(".oew-hypothesis input >> nth=1");
    await p.click('.oew-card button[type="submit"]');
    await p.waitForSelector("#route-title");
    await p.waitForSelector(".oew-unit a");
    const [record] = (await portfolio(p)).records;
    assert.deepEqual([record.mode, record.difficulty, record.situation, record.hypotheses[0].text, record.hypotheses[0].edited], ["agent", "take 和 cost 教不會", null, "兩個字的主詞沒有分清楚", false]);
    assert.deepEqual(record.sheet.prefill, { evidence_task: "錯句的主詞" });
    assert.match(await p.innerText('section[aria-labelledby="route-title"]'), /假設由 AI 整理/);
    await shot(p, "06-4-AI對話選定後");
    await p.click("text=再找一個新的困難");
    await p.waitForSelector('.oew-chat[data-ready="true"]');
    assert.equal(await p.locator(".oew-message").count(), 0);
    assert.deepEqual(p.errors, []);
    await p.context().close();
  });
  await check("對話途中模型壞掉：明說，改成固定選項，老師寫過的話還在", async () => {
    const p = await open(browser, FLOW);
    await p.fill("#oew-input", "FAIL500 學生不開口");
    await p.press("#oew-input", "Enter");
    await p.waitForSelector("#tree-title");
    assert.match(await p.textContent(".oew-notice"), /AI 模型暫時無法使用/);
    assert.equal(await p.inputValue("#tree-difficulty"), "FAIL500 學生不開口");
    assert.equal(await p.locator(".oew-hypothesis").count(), 0);
    assert.equal(await p.locator("text=改用 AI 對話").count(), 0);
    await p.context().close();
  });
  await check("對話程式載入失敗：仍可用固定選項走下去", async () => {
    sites.rules.set("/agent/chat.js", "missing");
    const p = await plain(FLOW);
    await p.waitForSelector("#tree-title");
    assert.match(await p.innerText("main"), /AI 對話載入失敗/);
    sites.rules.clear();
    await p.context().close();
  });
  await check("瀏覽器不讓存：仍可確認並看到下一步，畫面照實說不會留下", async () => {
    const context = await browser.newContext();
    await context.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error("blocked"); }; });
    const p = await context.newPage();
    await p.goto(FLOW);
    await p.waitForSelector('.oew-chat[data-ready="true"]');
    await toOptions(p);
    await p.fill("#tree-difficulty", "忘得很快");
    await answer(p, { situation: "forget", independent: "unseen", practice: "explain" });
    await p.check('input[name="tree-hypothesis"] >> nth=0');
    await confirm(p);
    assert.match(await p.innerText('section[aria-labelledby="route-title"]'), /離開後紀錄不會留下/);
    await context.close();
  });
  await check("英文版與 390px 手機寬度走完一遍：沒有中文、沒有左右溢出", async () => {
    const p = await plain(`${OEW}/en`, { viewport: { width: 390, height: 800 } });
    const look = async () => {
      assert.doesNotMatch((await p.innerText("main")), /[\u3400-\u9fff]/);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    };
    await look();
    await p.fill("#bottleneck", "They mix up take and cost.");
    await p.click('button:text-is("Look for possible causes")');
    await p.waitForSelector('.oew-chat[data-ready="true"]');
    await look();
    await p.click("text=Use fixed options");
    await answer(p, { situation: "confuse", independent: "wrong", practice: "guided", topic: "take, cost, spend and pay" });
    await p.check('input[name="tree-hypothesis"] >> nth=0');
    await look();
    await confirm(p);
    await p.waitForSelector("#route-title");
    await p.evaluate(() => {
      const steps = { choices: { learned: "yes", reason: "recognition" }, reflections: { "own-alignment": "x" }, step: 4, reached: 4, finished: true };
      const saved = JSON.parse(localStorage.getItem("oew:portfolio:v1"));
      const [record] = saved.records;
      const fields = { ...record.sheet.prefill, next_step: "Sort six examples by subject.", prediction: "Half will get it right." };
      record.plan = { saved_at: record.created_at, fields, from_example: [], sheet: record.sheet };
      localStorage.setItem("oew:portfolio:v1", JSON.stringify(saved));
      localStorage.setItem("oew:progress:v1:teaching-present-perfect:unit-1", JSON.stringify(steps));
    });
    await p.reload();
    await p.waitForSelector("#summary-title");
    await look();
    await shot(p, "06-5-英文手機摘要");
    assert.deepEqual(p.errors, []);
    await p.context().close();
  });
  await w.stop();
  w = await worker({ ...options, vars: { LIMIT_MONTH_USD: "0" } });
  await check("額度用完：一進頁面就明說，直接給固定選項，首頁帶來的文字還在，不呼叫模型", async () => {
    const before = seen.length;
    const p = await plain(`${OEW}/zh`);
    await p.fill("#bottleneck", CASES[0].say);
    await p.click('button:text-is("找出可能的原因")');
    await p.waitForSelector("#tree-title");
    assert.match(await p.textContent(".oew-notice"), /這個月的 AI 額度已經用完/);
    assert.equal(await p.inputValue("#tree-difficulty"), CASES[0].say);
    await answer(p, CASES[0]);
    await p.check('input[name="tree-hypothesis"] >> nth=0');
    await confirm(p);
    await p.waitForSelector("#route-title");
    assert.equal((await portfolio(p)).records[0].mode, "scripted");
    assert.equal(seen.length, before);
    assert.deepEqual(p.errors, []);
    await p.context().close();
  });
  lines.push("", `${passed} 項通過`);
  console.log(`\n${passed} 項通過`);
} finally {
  writeFileSync(`${OUT}/door.txt`, lines.join("\n") + "\n");
  await browser.close();
  sites.stop();
  await w.stop();
  fake.close();
}
process.exit(0);
