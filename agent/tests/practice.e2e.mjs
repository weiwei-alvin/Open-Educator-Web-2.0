// 票 05 第二步：從單元一走到完成反思，每一步在不同的一天。正式建置的網站、真的 Chrome，不需要模型。
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { answerStep } from "./steps.mjs";
import { OEW, launch, startSites } from "./harness.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const COURSE = "/courses/teaching-present-perfect";
const sites = await startSites({ worker: "http://127.0.0.1:9" });
const browser = await launch();
const lines = [];
const check = async (name, fn) => { await fn(); lines.push(`PASS ${name}`); console.log(`PASS ${name}`); };
const requests = [];
const errors = [];
const context = await browser.newContext({ viewport: { width: 1100, height: 900 }, locale: "zh-TW", timezoneId: "Asia/Taipei" });
let today = "2027-01-04T20:00:00+08:00";
const open = async (path, ctx = context) => {
  const page = await ctx.newPage();
  page.setDefaultTimeout(4000);
  await page.clock.setFixedTime(new Date(today));
  page.on("request", (r) => requests.push({ method: r.method(), url: r.url(), body: r.postData() || "" }));
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`${OEW}${path}`);
  return page;
};
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
const button = (page, name) => page.getByRole("button", { name, exact: true });
const field = (page, id) => page.locator(`#field-${id}`);
const now = (page) => page.locator('li[aria-current="step"] span').first().textContent();
const stored = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("oew:portfolio:v1")));
/** Walks the open unit to the end, however many steps it has. */
const takeUnit = async (page) => {
  const steps = await page.locator("nav ol button").count();
  for (let i = 0; i < steps; i++) {
    await answerStep(page, "機密反思甲");
    await button(page, i === steps - 1 ? "完成這個單元" : "下一步").click();
  }
};
const SECRET = ["機密反思甲", "機密一小步乙", "機密預測丙", "機密證據丁", "機密意外戊", "機密改變己"];
const saveFile = async (page, name) => {
  const [file] = await Promise.all([page.waitForEvent("download"), button(page, name).click()]);
  return readFileSync(await file.path(), "utf8");
};

try {
  let page;
  await check("還沒上課也沒有教案時，不能選日期，也看不到回報表", async () => {
    page = await open(`/zh${COURSE}/practice`);
    assert.equal(await now(page), "尚未開始");
    await page.getByText("先上完「為什麼教了卻不會用？」").waitFor();
    await page.getByText("先完成教案，寫下一小步和預測").waitFor();
    assert.equal(await page.locator("input, textarea").count(), 0);
  });
  await check("只寫好教案、沒上完單元一：還是學習中，不能跳過", async () => {
    await page.goto(`${OEW}/zh${COURSE}/unit-3`);
    await field(page, "topic").fill("take 和 cost 主詞");
    await page.getByLabel("範例：take、cost、spend、pay").check();
    await field(page, "next_step").fill(SECRET[1]);
    await field(page, "prediction").fill(SECRET[2]);
    await button(page, "完成，存進成長檔案").click();
    await page.getByRole("link", { name: "選一天帶進教室試，之後回來回報" }).click();
    await page.waitForURL(/practice$/);
    assert.equal(await now(page), "學習中");
    assert.equal(await field(page, "lesson_on").count(), 0);
  });
  await check("只上完單元一還不能選日期；單元二也上完，就可以", async () => {
    await page.getByRole("link", { name: /先上完/ }).click();
    await page.waitForURL(/unit-1$/);
    await page.clock.setFixedTime(new Date("2027-01-04T20:40:00+08:00"));
    await takeUnit(page);
    await page.goto(`${OEW}/zh${COURSE}/practice`);
    assert.equal(await now(page), "學習中");
    assert.equal(await field(page, "lesson_on").count(), 0);
    await page.getByRole("link", { name: "先上完「逆向設計三階段」。" }).click();
    await page.waitForURL(/unit-2$/);
    await takeUnit(page);
    // 教案早就存好了，所以上完最後一個單元就記下來。
    assert.deepEqual((await stored(page)).records[0].content_done.units, ["unit-1", "unit-2"]);
    await page.clock.setFixedTime(new Date("2027-01-04T21:30:00+08:00"));
    await page.goto(`${OEW}/zh${COURSE}/practice`);
    assert.equal(await now(page), "完成教案");
    await button(page, "就這一天").click();
    await page.getByText("請先選一個日期。").waitFor();
    await field(page, "lesson_on").fill("2027-01-06");
    await button(page, "就這一天").click();
    await page.getByText("日期記下了：2027年1月6日").waitFor();
    assert.equal(await now(page), "等你帶進教室");
  });
  await check("日期還沒到：首頁不提醒，成長檔案說明哪一天要試", async () => {
    await page.close();
    today = "2027-01-05T09:00:00+08:00";
    page = await open("/zh/portfolio");
    await page.getByText("你打算 2027年1月6日 試").waitFor();
    await page.goto(`${OEW}/zh`);
    await page.waitForTimeout(200);
    assert.equal(await page.getByText("接著上次").count(), 0);
  });
  await check("日期到了：首頁用當時的一小步和預測問結果", async () => {
    await page.close();
    today = "2027-01-06T17:30:00+08:00";
    page = await open("/zh");
    await page.getByText("這一小步試過了嗎？").waitFor();
    assert.ok(await page.getByText(SECRET[2]).isVisible());
    await shot(page, "05-1-首頁提醒");
    await page.getByRole("link", { name: "寫課堂回報" }).click();
    await page.waitForURL(/practice$/);
  });
  await check("回報缺欄位、日期在未來、人數不合理都會被擋，並說明原因", async () => {
    const finish = button(page, "完成回報，存進成長檔案");
    assert.equal(await field(page, "happened").count(), 0);
    await page.getByText("完成課堂回報後，就可以寫反思").waitFor();
    await finish.click();
    await page.getByText("還不能算完成。請先填這幾格：哪一天試的、有照原本的一小步做嗎、你看到什麼、和你的預測比").waitFor();
    assert.equal(await page.evaluate(() => document.activeElement.id), "field-taught_on");
    await page.getByLabel("當場改了一些").check();
    await page.getByLabel("有些一樣，有些不一樣").check();
    await field(page, "evidence").fill(SECRET[3]);
    await field(page, "taught_on").fill("2027-01-07");
    await finish.click();
    await page.getByText("日期不能是還沒到的日子").waitFor();
    await field(page, "taught_on").fill("2027-01-06");
    await field(page, "students").fill("28");
    await finish.click();
    await page.getByText("請先填這幾格：會自己試著用的人數、用對的人數").waitFor();
    await field(page, "attempted").fill("20");
    await field(page, "correct").fill("21");
    await finish.click();
    await page.getByText("用對的人數比試著用的人數多").waitFor();
    assert.equal(await now(page), "等你帶進教室");
  });
  await check("寫到一半關掉，回來還在；填好後完成回報", async () => {
    await page.close();
    page = await open(`/zh${COURSE}/practice`);
    assert.equal(await field(page, "evidence").inputValue(), SECRET[3]);
    await field(page, "correct").fill("9");
    await button(page, "完成回報，存進成長檔案").click();
    await page.getByText("完成時間：2027年1月6日 下午5:30").waitFor();
    assert.equal(await now(page), "完成課堂回報");
    await shot(page, "05-2-回報");
  });
  await check("回報後，教案和預測鎖住", async () => {
    await page.goto(`${OEW}/zh${COURSE}/unit-3`);
    await page.getByText("這份教案和預測固定下來了").waitFor();
    assert.equal(await field(page, "prediction").evaluate((node) => node.readOnly), true);
    assert.equal(await button(page, "更新成長檔案").count(), 0);
  });
  await check("隔天寫三句話反思，走到完成反思", async () => {
    await page.close();
    today = "2027-01-07T08:15:00+08:00";
    page = await open("/zh");
    await page.getByRole("link", { name: "寫三句話反思" }).click();
    await page.waitForURL(/practice$/);
    await field(page, "happened").fill("大家都敢寫");
    await button(page, "完成反思，存進成長檔案").click();
    await page.getByText("請先填這幾格：什麼讓你意外？、下次改什麼？").waitFor();
    await field(page, "surprised").fill(SECRET[4]);
    await field(page, "change").fill(SECRET[5]);
    await button(page, "完成反思，存進成長檔案").click();
    await page.getByText("你走完一輪了").waitFor();
    assert.equal(await now(page), "完成反思");
    await shot(page, "05-3-完成反思");
  });
  await check("時間線看得到回報與反思，日期時間正確，最近的在最上面", async () => {
    await page.goto(`${OEW}/zh/portfolio`);
    const list = page.locator('section[aria-labelledby="timeline-title"] ol > li');
    await list.first().waitFor();
    const rows = await list.evaluateAll((items) => items.map((li) => `${li.querySelector("time").textContent}｜${li.querySelector("h3").textContent}`));
    assert.deepEqual(rows, [
      "2027年1月7日 上午8:15｜三句話反思",
      "2027年1月6日 下午5:30｜課堂回報",
      "2027年1月4日 晚上9:30｜選定要試的日期",
      "2027年1月4日 晚上8:40｜上完已開放的單元",
      "2027年1月4日 晚上8:00｜完成教案",
      "2027年1月4日 晚上8:00｜寫下一個困難，或開始一份教案",
    ]);
    const report = await list.nth(1).innerText();
    for (const part of ["2027年1月6日", "28 位學生，20 位會自己試著用，9 位用對", SECRET[3], "有些一樣，有些不一樣"]) assert.ok(report.includes(part), part);
    await shot(page, "05-4-時間線");
    lines.push(...rows.map((row) => `  ${row}`));
  });
  await check("共同實驗的回報也排進同一條時間線", async () => {
    await page.goto(`${OEW}/zh/studio/round-1/report`);
    await page.waitForSelector("fieldset:not([disabled]) #field-sample");
    await field(page, "sample").selectOption({ index: 1 });
    await field(page, "age").selectOption({ index: 2 });
    for (const id of ["happened", "surprised", "change"]) await field(page, id).fill(`實驗${id}`);
    await button(page, "完成回報，存進成長檔案").click();
    await page.getByText("已存進成長檔案", { exact: true }).waitFor();
    await page.goto(`${OEW}/zh/portfolio`);
    const list = page.locator('section[aria-labelledby="timeline-title"]');
    await list.getByRole("heading", { name: "共同實驗的回報" }).waitFor();
    await list.getByText("實驗surprised").waitFor();
    await list.getByText("參加共同實驗：試一次").waitFor();
  });
  await check("匯出檔包含回報與反思", async () => {
    const text = await saveFile(page, "下載文字檔");
    for (const part of ["### 課堂回報", "### 三句話反思", ...SECRET, "28 位學生", "2027年1月6日 下午5:30"]) assert.ok(text.includes(part), part);
    const data = JSON.parse(await saveFile(page, "下載完整資料檔"));
    assert.equal(data.portfolio.records[0].practice.reflection.saved.fields.change, SECRET[5]);
    writeFileSync(`${OUT}/成長檔案-含回報.md`, text);
  });
  await check("單元一重新開始，也不會弄壞已完成的紀錄", async () => {
    await page.goto(`${OEW}/zh${COURSE}/unit-1`);
    await button(page, "重新開始").click();
    await button(page, "清除並重新開始").click();
    await page.goto(`${OEW}/zh${COURSE}/practice`);
    assert.equal(await now(page), "完成反思");
    await page.goto(`${OEW}/zh${COURSE}/unit-1`);
    await takeUnit(page);
  });
  await check("從「下次改什麼」開始下一份：帶著原本的教案，一小步和預測重新寫，舊紀錄留著", async () => {
    await page.goto(`${OEW}/zh${COURSE}/practice`);
    await page.getByRole("link", { name: "用「下次改什麼」寫下一份教案" }).click();
    await page.waitForURL(/unit-3$/);
    assert.equal(await page.locator("#difficulty").inputValue(), SECRET[5]);
    assert.equal(await field(page, "topic").inputValue(), "take 和 cost 主詞");
    assert.equal(await field(page, "prediction").inputValue(), "");
    assert.equal((await stored(page)).records.length, 2);
  });
  await check("老師寫的內容沒有出現在任何網路請求裡", () => {
    for (const { method, url, body } of requests) {
      assert.equal(method, "GET", url);
      for (const text of SECRET) assert.equal((decodeURIComponent(url) + body).includes(text), false, url);
    }
    lines.push(`  共檢查 ${requests.length} 個請求，全部是 GET`);
  });
  await check("英文版沒有中文；390 與 320px 沒有左右溢出", async () => {
    const [record] = (await stored(page)).records;
    const english = JSON.stringify({ schema: "oew.portfolio/0.1", local_id: "x", current: record.id, records: [record] }).replace(/[\u3000-\u9fff\uff00-\uffef]+/g, "x");
    for (const width of [390, 320]) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 } });
      await ctx.addInitScript((value) => localStorage.setItem("oew:portfolio:v1", value), english);
      for (const path of [`/en${COURSE}/practice`, "/en/portfolio", `/zh${COURSE}/practice`, "/zh/portfolio"]) {
        const p = await open(path, ctx);
        await p.waitForSelector("#after-title, #timeline-title");
        if (path.startsWith("/en")) assert.doesNotMatch(await p.locator("main").innerText(), /[\u3400-\u9fff]/, path);
        assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} ${width}`);
        if (width === 390) await shot(p, `05-手機-${path.split("/")[1]}-${path.split("/").pop()}`);
        await p.close();
      }
      await ctx.close();
    }
  });
  assert.deepEqual(errors, []);
  lines.push("", `${lines.filter((l) => l.startsWith("PASS")).length} 項通過，頁面沒有錯誤訊息`);
  console.log(lines.at(-1));
} finally {
  writeFileSync(`${OUT}/practice.txt`, lines.join("\n") + "\n");
  await browser.close();
  sites.stop();
}
process.exit(0);
