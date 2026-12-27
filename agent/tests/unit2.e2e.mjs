// 票 03：單元二的檢核、教學導師的提示與概念進度。正式建置的網站、真的 Chrome，不需要模型。
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { OEW, launch, startSites } from "./harness.mjs";
import { UNIT, answerStep, finishUnit } from "./steps.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const PATH = "/courses/teaching-present-perfect/unit-2";
const KEY = "oew:progress:v1:teaching-present-perfect:unit-2";
const course = JSON.parse(readFileSync(new URL("../../content/courses/teaching-present-perfect.json", import.meta.url), "utf8"));
const unit = course.units.find(({ id }) => id === "unit-2");
const checks = unit.steps.flatMap(({ blocks }) => blocks).filter((block) => block.answer);
const right = (block, language = "zh") => block.options.find(({ id }) => id === block.answer).label[language];
const wrong = (block) => block.options.filter(({ id }) => id !== block.answer);

const sites = await startSites({ worker: "http://127.0.0.1:9" });
const browser = await launch();
const check = async (name, fn) => { await fn(); console.log(`PASS ${name}`); };
const requests = [];
const errors = [];
const context = await browser.newContext({ viewport: { width: 1100, height: 900 }, locale: "zh-TW", timezoneId: "Asia/Taipei" });
const open = async (path, ctx = context) => {
  const page = await ctx.newPage();
  page.setDefaultTimeout(4000);
  page.on("request", (r) => requests.push({ method: r.method(), url: r.url() }));
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`${OEW}${path}`);
  return page;
};
const button = (page, name) => page.getByRole("button", { name, exact: true });
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
const heading = (page, name) => page.getByRole("heading", { level: 2, name, exact: true }).waitFor();
const question = (page, block) => page.locator(`#block-${block.id}`);
const status = (page, block) => question(page, block).getByRole("status").innerText();
const pick = async (page, block, option) => {
  await question(page, block).locator(`input[value="${option.id}"]`).check();
  await question(page, block).getByRole("button", { name: "確認答案" }).click();
};
const saved = (page) => page.evaluate((key) => JSON.parse(localStorage.getItem(key)), KEY);

try {
  let page;
  const [q1, q2, q3, q4, q5, q6] = checks;
  await check("課程目錄可以打開單元二，頁面標示試行草稿，也說明提示不是 AI 產生的", async () => {
    page = await open("/zh/courses/teaching-present-perfect");
    await page.getByRole("link", { name: unit.title.zh, exact: true }).click();
    await page.waitForURL(/unit-2$/);
    await page.getByText("試行草稿，未經專家審查").waitFor();
    await page.getByText("教學導師的提示和解析是事先寫好的，依你選的答案出現，不是 AI 產生的。").waitFor();
  });
  await check("沒作答不能往下走；只移動選項不算作答", async () => {
    await button(page, "下一步").click();
    await page.getByText("還有檢核題沒完成").waitFor();
    await button(page, "確認答案").click();
    await page.getByText("請先選一個答案。").waitFor();
    await question(page, q1).locator("input").first().focus();
    for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowDown");
    assert.equal(await saved(page), null);
  });
  await check("第一次答錯：只給針對這個答案的提示，看不到答案、解析，也不能直接看解析", async () => {
    await pick(page, q1, wrong(q1)[0]);
    const text = await status(page, q1);
    assert.ok(text.includes("教學導師的提示") && text.includes(wrong(q1)[0].feedback.zh));
    for (const hidden of [q1.hint.zh, q1.explanation.zh, right(q1)]) assert.equal(text.includes(hidden), false, hidden);
    assert.equal(await button(page, "看答案和解析").count(), 0);
    await shot(page, "03-1-第一次提示");
    await button(page, "下一步").click();
    await heading(page, unit.steps[0].title.zh);
    await button(page, "確認答案").click();
    await page.getByText("這個答案試過了，換一個看看。").waitFor();
    assert.equal((await saved(page)).tries[q1.id].length, 1);
  });
  await check("第二次答錯：多一層提示，這時才能選擇看解析；答對後看到解析", async () => {
    await pick(page, q1, wrong(q1)[1]);
    const text = await status(page, q1);
    assert.ok(text.includes(wrong(q1)[1].feedback.zh) && text.includes(q1.hint.zh));
    assert.equal(text.includes(q1.explanation.zh), false);
    await button(page, "看答案和解析").waitFor();
    await shot(page, "03-2-第二次提示");
    await pick(page, q1, { id: q1.answer });
    assert.ok((await status(page, q1)).includes(q1.explanation.zh));
    assert.equal(await question(page, q1).locator("input:enabled").count(), 0);
    await shot(page, "03-3-解析");
    await button(page, "下一步").click();
    await heading(page, unit.steps[1].title.zh);
  });
  await check("看解析也能往下走，但不算答對", async () => {
    await pick(page, q2, wrong(q2)[0]);
    await pick(page, q2, wrong(q2)[1]);
    await button(page, "看答案和解析").click();
    const text = await status(page, q2);
    assert.ok(text.includes(`這題的答案是：「${right(q2)}」`) && text.includes(q2.explanation.zh));
    assert.equal(await page.evaluate(() => document.activeElement.id), `block-${q2.id}`);
    await shot(page, "03-4-階段一");
    await button(page, "下一步").click();
    await heading(page, unit.steps[2].title.zh);
  });
  await check("寫到一半關掉，回來停在同一步，作答和提示都還在", async () => {
    await pick(page, q3, wrong(q3)[0]);
    await page.close();
    page = await open(`/zh${PATH}`);
    await heading(page, unit.steps[2].title.zh);
    assert.ok((await status(page, q3)).includes(wrong(q3)[0].feedback.zh));
    await page.goto(`${OEW}/zh/portfolio`);
    await page.getByText("上到第 3 步，共 6 步，檢核題答對的概念：1／6").waitFor();
    await page.goto(`${OEW}/zh${PATH}`);
  });
  await check("上完後列出每個概念的結果，答對概念數正確", async () => {
    await pick(page, q3, { id: q3.answer });
    await pick(page, q4, { id: q4.answer });
    await shot(page, "03-5-階段二");
    await button(page, "下一步").click();
    await heading(page, unit.steps[3].title.zh);
    await pick(page, q5, { id: q5.answer });
    await shot(page, "03-6-階段三");
    await button(page, "下一步").click();
    await heading(page, unit.steps[4].title.zh);
    await pick(page, q6, { id: q6.answer });
    await button(page, "下一步").click();
    await heading(page, unit.steps[5].title.zh);
    await shot(page, "03-7-方法卡");
    await button(page, "完成這個單元").click();
    await page.getByText("檢核題答對的概念：5／6").waitFor();
    const rows = await page.locator("main section li").allInnerTexts();
    const results = ["看過提示後答對", "看了解析", "看過提示後答對", "第一次就答對", "第一次就答對", "第一次就答對"];
    assert.deepEqual(rows, checks.map(({ concept }, i) => `${concept.zh} ${results[i]}`));
    await page.getByRole("link", { name: "接著做：設計你自己的" }).waitFor();
    // 沒有教案時，上完課不會多出一筆紀錄。
    assert.equal(await page.evaluate(() => localStorage.getItem("oew:portfolio:v1")), null);
    await shot(page, "03-8-完成");
  });
  await check("成長檔案和匯出檔都有單元二的概念進度", async () => {
    await page.goto(`${OEW}/zh/portfolio`);
    await page.getByText("已完成，檢核題答對的概念：5／6").waitFor();
    const [file] = await Promise.all([page.waitForEvent("download"), button(page, "下載文字檔").click()]);
    assert.ok(readFileSync(await file.path(), "utf8").includes("逆向設計三階段：已完成，檢核題答對的概念：5／6"));
    const [data] = await Promise.all([page.waitForEvent("download"), button(page, "下載完整資料檔").click()]);
    assert.deepEqual(JSON.parse(readFileSync(await data.path(), "utf8")).course_progress["teaching-present-perfect/unit-2"].revealed, [q2.id]);
  });
  await check("重新開始會清掉作答和概念進度", async () => {
    await page.goto(`${OEW}/zh${PATH}`);
    await button(page, "重新開始").click();
    await button(page, "清除並重新開始").click();
    await heading(page, unit.steps[0].title.zh);
    assert.equal(await question(page, q1).locator("input:checked").count(), 0);
    assert.equal(await saved(page), null);
  });
  await check("從微課程來的老師上完單元一，先看到回微課程的連結；不用上單元二就能選日期", async () => {
    const ctx = await browser.newContext();
    const record = { id: "r", created_at: "2026-12-27T00:00:00.000Z", language: "zh", hypotheses: [{ text: "假設" }] };
    await ctx.addInitScript((value) => localStorage.getItem("oew:portfolio:v1") ?? localStorage.setItem("oew:portfolio:v1", value), JSON.stringify({ schema: "oew.portfolio/0.1", local_id: "x", current: "r", records: [record] }));
    const p = await open(UNIT, ctx);
    await finishUnit(p);
    await p.getByRole("link", { name: "接著做：逆向設計三階段" }).waitFor();
    const links = await p.locator("main section a").evaluateAll((all) => all.map((a) => a.getAttribute("href")));
    assert.deepEqual(links, ["/zh/micro-course", "/zh/courses/teaching-present-perfect/unit-2"]);
    // 只上完單元一、寫好教案，就能選日期（戴良維 2026-12-27 裁示）。
    await p.goto(`${OEW}/zh/courses/teaching-present-perfect/unit-3`);
    await p.locator("#field-next_step").fill("一小步");
    await p.locator("#field-prediction").fill("預測");
    await button(p, "完成，存進成長檔案").click();
    await p.getByRole("link", { name: "選一天帶進教室試，之後回來回報" }).waitFor();
    // 「我的學習」先請老師選日期，單元二排在後面。
    await p.goto(`${OEW}/zh/pathway`);
    const tasks = p.locator('section[aria-labelledby="today-title"] ol > li h3');
    await tasks.first().waitFor();
    const names = await tasks.allTextContents();
    assert.match(names[0], /選一天帶進教室/);
    assert.equal(names[1], "上「逆向設計三階段」");
    await p.goto(`${OEW}/zh/courses/teaching-present-perfect/practice`);
    await p.locator("#field-lesson_on").fill("2027-01-06");
    await button(p, "就這一天").click();
    await p.locator('li[aria-current="step"]').getByText("等你帶進教室").waitFor();
    await ctx.close();
  });
  await check("英文版沒有中文；390 與 320px 走完一遍，沒有左右溢出", async () => {
    for (const [language, width] of [["en", 390], ["zh", 390], ["en", 320], ["zh", 320]]) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 } });
      const p = await open(`/${language}${PATH}`, ctx);
      const en = language === "en";
      for (const [i, step] of unit.steps.entries()) {
        await heading(p, step.title[language]);
        await answerStep(p, "", en ? { submit: "Check my answer", over: "Explanation" } : undefined);
        if (en) assert.doesNotMatch(await p.locator("main").innerText(), /[\u3400-\u9fff]/);
        assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${language} ${width} ${step.id}`);
        if (width === 390 && i === 2) await shot(p, `03-手機-${language}`);
        const last = i === unit.steps.length - 1;
        await button(p, en ? (last ? "Finish this unit" : "Next") : last ? "完成這個單元" : "下一步").click();
      }
      await p.getByText(en ? "Concepts answered correctly: 6 of 6" : "檢核題答對的概念：6／6").waitFor();
      await ctx.close();
    }
  });
  await check("沒有送出資料的請求，也沒有頁面錯誤", () => {
    assert.ok(requests.length > 0);
    for (const { method, url } of requests) assert.equal(method, "GET", url);
    assert.deepEqual(errors, []);
  });
} finally {
  await browser.close();
  sites.stop();
}
