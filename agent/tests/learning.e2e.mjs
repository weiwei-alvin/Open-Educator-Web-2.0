// 票 09：我的學習。續學、待回報、今日建議與五種進度，和瀏覽器裡的紀錄逐項對照。正式建置的網站、真的 Chrome，不需要模型。
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { OEW, launch, startSites } from "./harness.mjs";
import { answerStep, finishUnit } from "./steps.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const COURSE = "/courses/teaching-present-perfect";
const course = JSON.parse(readFileSync(new URL("../../content/courses/teaching-present-perfect.json", import.meta.url), "utf8"));
const sites = await startSites({ worker: "http://127.0.0.1:9" });
const browser = await launch();
const lines = [];
const check = async (name, fn) => { await fn(); lines.push(`PASS ${name}`); console.log(`PASS ${name}`); };
const requests = [];
const errors = [];
const context = await browser.newContext({ viewport: { width: 1100, height: 900 }, locale: "zh-TW", timezoneId: "Asia/Taipei" });
let page;
let now;
const open = async (path, at = now, ctx = context) => {
  now = at;
  if (page) await page.close();
  page = await ctx.newPage();
  page.setDefaultTimeout(4000);
  await page.clock.setFixedTime(new Date(at));
  page.on("request", (r) => requests.push({ method: r.method(), url: r.url(), body: r.postData() || "" }));
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`${OEW}${path}`);
};
const mine = async (at) => { await open("/zh/pathway", at); await page.locator("#last-title").waitFor(); };
const shot = (name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
const button = (name) => page.getByRole("button", { name, exact: true });
const field = (id) => page.locator(`#field-${id}`);
const section = (id) => page.locator(`section[aria-labelledby="${id}-title"]`);
const tasks = () => section("today").locator("ol > li h3").allTextContents();
const pending = () => section("pending").locator("li h3").allTextContents();
const badge = async () => (await page.locator('header a[href="/zh/pathway"] span[aria-hidden]').allTextContents())[0] ?? null;
const five = async () => Object.fromEntries(await section("dimensions").locator("dl > div").evaluateAll((rows) => rows.map((row) => [row.querySelector("dt").firstChild.textContent, row.querySelector("dd p").textContent.trim()])));
const stored = () => page.evaluate(() => JSON.parse(localStorage.getItem("oew:portfolio:v1")));
const step = async (name) => {
  await answerStep(page, SECRET[0]);
  await button(name).click();
};
const SECRET = ["機密反思甲", "機密一小步乙", "機密預測丙", "機密證據丁", "機密改變己"];

try {
  await check("第一次來：沒有紀錄可接，建議從單元一開始，選單沒有數字", async () => {
    await mine("2027-01-04T20:00:00+08:00");
    await page.getByText("這個瀏覽器裡還沒有你的紀錄").waitFor();
    assert.deepEqual(await tasks(), ["上「為什麼教了卻不會用？」", "看看這一輪共同實驗"]);
    assert.equal(await badge(), null);
    assert.deepEqual(await five(), { 學習進度: "0／3 單元", 知識掌握: "答對 0／6 題檢核題", 實作進度: "完成 0 份教案", 教學實踐: "待實施 0，已回報 0", 能力發展: "待建置 規劃中" });
  });
  await check("單元一上到一半離開：一鍵回到同一單元、同一步", async () => {
    await section("today").getByRole("link", { name: /為什麼教了/ }).click();
    await page.waitForURL(/unit-1$/);
    await step("下一步");
    await step("下一步");
    const heading = await page.locator("main h2").first().textContent();
    await mine("2027-01-05T08:00:00+08:00");
    await page.getByText("你停在「為什麼教了卻不會用？」第 3 步，共 6 步。").waitFor();
    await page.getByText("還剩 4 步。").waitFor();
    await shot("09-1-續學");
    await page.getByRole("link", { name: "回到這一步" }).click();
    await page.waitForURL(/unit-1$/);
    await page.getByRole("heading", { name: heading, exact: true }).waitFor();
    assert.equal(await page.locator('nav button[aria-current="step"]').textContent(), "3");
  });
  await check("放了 7 天：說明幾天沒動；第 6 天不提", async () => {
    // 上一項在 1 月 5 日只有看，沒有作答，所以從 1 月 4 日算起。
    await mine("2027-01-10T08:00:00+08:00");
    assert.equal(await section("today").getByText("天前").count(), 0);
    await mine("2027-01-11T08:00:00+08:00");
    await page.getByText("上次動它是 7 天前。").waitFor();
  });
  await check("上完單元一，續學和建議都接到單元二；看解析的題目不算答對", async () => {
    await open(`/zh${COURSE}/unit-1`, "2027-01-05T19:00:00+08:00");
    await finishUnit(page, SECRET[0]);
    await mine();
    assert.equal((await tasks())[0], "上「逆向設計三階段」");
    await page.getByText("這是下一個單元，共 6 步。").waitFor();
    assert.equal((await five()).學習進度, "1／3 單元");
    await page.getByText("你停在「逆向設計三階段」第 1 步，共 6 步。").waitFor();
    await page.getByRole("link", { name: "回到這一步" }).click();
    await page.waitForURL(/unit-2$/);
    // 第一題一直答錯，然後看解析；其餘照常作答。
    const question = course.units[1].steps.flatMap(({ blocks }) => blocks).find((block) => block.answer);
    const first = page.locator(`#block-${question.id}`);
    const wrong = question.options.map((option, i) => (option.id === question.answer ? -1 : i)).filter((i) => i >= 0);
    for (const i of wrong.slice(0, 2)) {
      await first.locator("input").nth(i).check();
      await first.getByRole("button", { name: "確認答案" }).click();
    }
    await first.getByRole("button", { name: "看答案和解析" }).click();
    await button("下一步").click();
    await finishUnit(page, SECRET[0]);
  });
  await check("寫好教案、選好日期：續學與狀態跟著變", async () => {
    await mine("2027-01-05T21:00:00+08:00");
    await page.getByText("課上完了，還沒有開始寫自己的教案。").waitFor();
    await page.getByRole("link", { name: "開始寫教案" }).click();
    await page.waitForURL(/unit-3$/);
    await field("topic").fill("take 和 cost 主詞");
    await mine();
    await page.getByText("你的教案「take 和 cost 主詞」還沒有完成。").waitFor();
    await page.getByText("還差 2 格：").waitFor();
    assert.equal((await five()).實作進度, "完成 0 份教案");
    await page.getByRole("link", { name: "接著寫教案" }).click();
    await page.waitForURL(/unit-3$/);
    await field("next_step").fill(SECRET[1]);
    await field("prediction").fill(SECRET[2]);
    await button("完成，存進成長檔案").click();
    await mine();
    assert.equal((await tasks())[0], "替「take 和 cost 主詞」選一天帶進教室");
    await page.getByRole("link", { name: "選一個日期" }).click();
    await page.waitForURL(/practice$/);
    await field("lesson_on").fill("2027-01-07");
    await button("就這一天").click();
    await page.getByText("日期記下了").waitFor();
  });
  await check("日期還沒到：列在待回報但不催；五種進度和紀錄一致", async () => {
    await mine("2027-01-06T08:00:00+08:00");
    assert.deepEqual(await pending(), ["take 和 cost 主詞"]);
    await section("pending").getByText("還沒到", { exact: true }).waitFor();
    assert.equal(await badge(), null);
    assert.ok(!(await tasks()).some((name) => name.includes("課堂回報")));
    const { records } = await stored();
    assert.equal(records.filter(({ plan }) => plan).length, 1);
    assert.equal(records.filter(({ practice }) => practice && !practice.report.saved).length, 1);
    assert.deepEqual(await five(), { 學習進度: "3／3 單元", 知識掌握: "答對 5／6 題檢核題", 實作進度: "完成 1 份教案", 教學實踐: "待實施 1，已回報 0", 能力發展: "待建置 規劃中" });
    // 直接從瀏覽器存的作答算一次，和頁面對照。
    const right = await page.evaluate(() => {
      const { choices, revealed } = JSON.parse(localStorage.getItem("oew:progress:v1:teaching-present-perfect:unit-2"));
      return [Object.keys(choices).length, revealed.length];
    });
    assert.deepEqual(right, [6, 1]);
    assert.equal(await page.getByText("還沒開放").count(), 0);
  });
  await check("日期到了，也參加了共同實驗：兩件待回報，每一頁的選單都看得到", async () => {
    await open("/zh/studio/round-1/report", "2027-01-08T17:00:00+08:00");
    await page.waitForSelector("fieldset:not([disabled]) #field-sample");
    await field("happened").fill("實驗寫到一半");
    assert.equal(await badge(), "2");
    await mine();
    await page.getByText("你的共同實驗回報「AI 的答案，錯在哪裡？」寫到一半。").waitFor();
    assert.deepEqual(await pending(), ["take 和 cost 主詞", "AI 的答案，錯在哪裡？"]);
    assert.deepEqual(await tasks(), ["寫「take 和 cost 主詞」的課堂回報", "寫共同實驗的回報"]);
    await page.getByText("你預定 1 天前試。").waitFor();
    assert.equal(await page.locator('header a[href="/zh/pathway"]').innerText().then((text) => text.replace(/\s/g, "")), "我的學習2，2件待回報");
    await shot("09-2-待回報");
  });
  await check("交出共同實驗回報後，那一項消失", async () => {
    await section("pending").getByRole("link", { name: "寫回報" }).nth(1).click();
    await page.waitForURL(/report$/);
    await field("sample").selectOption({ index: 1 });
    await field("age").selectOption({ index: 2 });
    for (const id of ["surprised", "change"]) await field(id).fill(`實驗${id}`);
    await button("完成回報，存進成長檔案").click();
    await page.getByText("已存進成長檔案", { exact: true }).waitFor();
    assert.equal(await badge(), "1");
    await mine();
    assert.deepEqual(await pending(), ["take 和 cost 主詞"]);
    await page.getByText("另外交了 1 份共同實驗回報。").waitFor();
  });
  await check("交出課堂回報後，提醒清空，建議改成寫反思", async () => {
    await section("pending").getByRole("link", { name: "寫回報" }).click();
    await page.waitForURL(/practice$/);
    await field("taught_on").fill("2027-01-07");
    await page.getByLabel("當場改了一些").check();
    await page.getByLabel("有些一樣，有些不一樣").check();
    await field("evidence").fill(SECRET[3]);
    await button("完成回報，存進成長檔案").click();
    await page.getByText("完成時間：").first().waitFor();
    assert.equal(await badge(), null);
    await mine();
    await page.getByText("目前沒有待回報的項目").waitFor();
    assert.deepEqual(await tasks(), ["用三句話記下「take 和 cost 主詞」的反思"]);
    assert.equal((await five()).教學實踐, "待實施 0，已回報 1");
    assert.equal((await stored()).records.filter(({ practice }) => practice?.report.saved).length, 1);
  });
  await check("寫完反思：狀態是完成反思，建議再試一次", async () => {
    await page.getByRole("link", { name: "寫三句話反思" }).click();
    await page.waitForURL(/practice$/);
    for (const id of ["happened", "surprised", "change"]) await field(id).fill(SECRET[4]);
    await button("完成反思，存進成長檔案").click();
    await page.getByText("你走完一輪了").waitFor();
    await mine();
    assert.deepEqual(await tasks(), ["從「下次改什麼」再試一次"]);
    await section("course").getByText("完成反思").waitFor();
    await shot("09-3-走完一輪");
  });
  await check("回頭翻單元一，學習進度不會倒退，續學回到正在看的那一步", async () => {
    await open(`/zh${COURSE}/unit-1`, "2027-01-09T09:00:00+08:00");
    await page.locator("nav ol button").nth(1).click();
    await mine();
    assert.equal((await five()).學習進度, "3／3 單元");
    await page.getByText("第 2 步，共 6 步。").waitFor();
  });
  await check("兩份教案時，從清單點哪一份就打開哪一份", async () => {
    await page.evaluate(() => {
      const data = JSON.parse(localStorage.getItem("oew:portfolio:v1"));
      const [first] = data.records;
      const draft = (id, topic) => ({ ...first, id, plan: null, practice: null, content_done: null, sheet: { ...first.sheet, answers: { topic } } });
      data.records.push(draft("b", "第二份"), draft("c", "第三份"));
      data.current = "c";
      localStorage.setItem("oew:portfolio:v1", JSON.stringify(data));
    });
    await mine();
    await section("course").getByRole("link", { name: "第二份" }).click();
    await page.waitForURL(/unit-3$/);
    await page.waitForFunction(() => document.querySelector("#field-topic")?.value === "第二份");
  });
  await check("頁面沒有總分、排名字眼；標明是固定規則、不是 AI", async () => {
    await mine();
    const text = await page.locator("main").innerText();
    assert.doesNotMatch(text, /總分|排名|名次|分數|等級|%/);
    await page.getByText("由固定規則依序挑出").waitFor();
  });
  await check("老師寫的內容沒有出現在任何網路請求裡", () => {
    for (const { method, url, body } of requests) {
      assert.equal(method, "GET", url);
      for (const text of SECRET) assert.equal((decodeURIComponent(url) + body).includes(text), false, url);
    }
    lines.push(`  共檢查 ${requests.length} 個請求，全部是 GET`);
  });
  await check("英文版沒有中文；390 與 320px 沒有左右溢出", async () => {
    const saved = await stored();
    const [record] = saved.records;
    const due = { ...record, practice: { ...record.practice, report: { draft: {}, saved: null }, reflection: { draft: {}, saved: null } } };
    const english = JSON.stringify({ ...saved, current: due.id, records: [due], experiments: saved.experiments.map((item) => ({ ...item, report: null })) }).replace(/[\u3000-\u9fff\uff00-\uffef]+/g, "x");
    for (const width of [390, 320]) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 }, timezoneId: "Asia/Taipei" });
      await ctx.addInitScript((value) => localStorage.setItem("oew:portfolio:v1", value), english);
      for (const locale of ["en", "zh"]) {
        await open(`/${locale}/pathway`, "2027-01-08T17:00:00+08:00", ctx);
        await page.locator("#pending-title").waitFor();
        assert.equal(await section("pending").locator("li").count(), 2);
        if (locale === "en") assert.doesNotMatch(await page.locator("main").innerText(), /[\u3400-\u9fff]/);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${locale} ${width}`);
        if (width === 390) await shot(`09-手機-${locale}`);
      }
      await page.close();
      page = undefined;
      await ctx.close();
    }
  });
  assert.deepEqual(errors, []);
  lines.push("", `${lines.filter((l) => l.startsWith("PASS")).length} 項通過，頁面沒有錯誤訊息`);
  console.log(lines.at(-1));
} finally {
  writeFileSync(`${OUT}/learning.txt`, lines.join("\n") + "\n");
  await browser.close();
  sites.stop();
}
process.exit(0);
