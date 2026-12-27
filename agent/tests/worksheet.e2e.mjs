// 票 04 與票 05 第一步：正式建置的網站、真的 Chrome。不需要模型，也不經過 Worker。
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
let context = await browser.newContext({ viewport: { width: 1100, height: 900 }, locale: "zh-TW", timezoneId: "Asia/Taipei" });
const watch = (page) => {
  page.setDefaultTimeout(4000);
  page.on("request", (r) => requests.push({ method: r.method(), url: r.url(), body: r.postData() || "" }));
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  return page;
};
const open = async (path, ctx = context) => { const page = watch(await ctx.newPage()); await page.goto(`${OEW}${path}`); return page; };
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
const field = (page, id) => page.locator(`#field-${id}`);
const button = (page, name) => page.getByRole("button", { name, exact: true });
const stored = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("oew:portfolio:v1")));
const saveFile = async (page, name) => {
  const [file] = await Promise.all([page.waitForEvent("download"), button(page, name).click()]);
  return { name: file.suggestedFilename(), text: readFileSync(await file.path(), "utf8") };
};
const WORDS = { difficulty: "機密困難甲", topic: "take 和 cost 主詞", next_step: "機密一小步乙", prediction: "機密預測丙" };

try {
  let page;
  await check("沒有紀錄時，成長檔案明說是空的；只打開工作表不會留下紀錄", async () => {
    page = await open("/zh/portfolio");
    await page.getByText("這個瀏覽器裡還沒有你的紀錄").waitFor();
    await page.goto(`${OEW}/zh${COURSE}/unit-3`);
    await page.waitForSelector("fieldset:not([disabled]) #field-topic");
    assert.equal(await stored(page), null);
  });
  await check("單元一走完後，可以接到工作表", async () => {
    await page.goto(`${OEW}/zh${COURSE}/unit-1`);
    await button(page, "下一步").click();
    for (const set of await page.locator("fieldset").all()) await set.locator("input").first().check();
    for (let i = 0; i < 4; i++) {
      await button(page, "下一步").click();
      for (const set of await page.locator("fieldset").all()) await set.locator("input").first().check();
    }
    await page.locator("textarea").fill("證據沒有對準");
    await button(page, "完成這個單元").click();
    await page.getByRole("link", { name: /接著做/ }).click();
    await page.waitForURL(/unit-3$/);
  });
  await check("預設帶入現在完成式範例；一小步、預測、對照不預填，只在旁邊給例子", async () => {
    assert.match(await field(page, "outcome").inputValue(), /have 或 has/);
    for (const id of ["next_step", "prediction", "compare_later"]) {
      assert.equal(await field(page, id).inputValue(), "");
      assert.match(await page.textContent(`#hint-${id}`), /例如：/);
    }
    assert.equal(await page.getByText("範例文字", { exact: true }).count(), 8);
  });
  await check("換成 take／cost 範例後欄位跟著變，自己寫的內容不變", async () => {
    await field(page, "topic").fill(WORDS.topic);
    await page.getByLabel("範例：take、cost、spend、pay").check();
    assert.match(await field(page, "outcome").inputValue(), /主詞和動詞/);
    assert.equal(await field(page, "topic").inputValue(), WORDS.topic);
    await page.fill("#difficulty", WORDS.difficulty);
    await shot(page, "1-工作表");
  });
  await check("沒填一小步或預測時，不能算完成", async () => {
    await button(page, "完成，存進成長檔案").click();
    await page.getByText("還不能算完成。請先填這幾格：下一堂課的一小步、你的預測").waitFor();
    assert.equal(await page.evaluate(() => document.activeElement.id), "field-next_step");
    await field(page, "next_step").fill(WORDS.next_step);
    await button(page, "完成，存進成長檔案").click();
    await page.getByText("還不能算完成。請先填這幾格：你的預測").waitFor();
    assert.equal((await stored(page)).records[0].plan, null);
  });
  await check("檢查抓得到不一致，改好就消失", async () => {
    const original = Object.fromEntries(await Promise.all(["outcome", "evidence_task", "scaffold"].map(async (id) => [id, await field(page, id).inputValue()])));
    await field(page, "outcome").fill("學生會自己寫出句子");
    await field(page, "evidence_task").fill("二十題選擇題");
    await field(page, "scaffold").fill("");
    await field(page, "attempt").fill("數一數有寫的人");
    await button(page, "檢查目標、證據和活動").click();
    await page.getByText("有 3 個地方可以再看一下").waitFor();
    await shot(page, "2-檢查結果");
    await button(page, "去看「什麼時候拿掉提示」").click();
    assert.equal(await page.evaluate(() => document.activeElement.id), "field-scaffold");
    for (const [id, text] of Object.entries(original)) await field(page, id).fill(text);
    await field(page, "attempt").fill("希望全班有七成");
    await page.getByText("沒有找到對不上的地方").waitFor();
  });
  await check("關掉分頁再打開，草稿還在，並接著問還差哪一格", async () => {
    await page.close();
    page = await open("/zh/portfolio");
    await page.getByText("還差「你的預測」。你會怎麼寫？").waitFor();
    assert.ok((await page.getByText(WORDS.difficulty).count()) > 0);
    await page.getByRole("link", { name: "接著寫教案" }).click();
    await page.waitForURL(/unit-3$/);
    assert.equal(await field(page, "next_step").inputValue(), WORDS.next_step);
  });
  await check("填好預測後完成，存進成長檔案", async () => {
    await field(page, "prediction").fill(WORDS.prediction);
    await button(page, "完成，存進成長檔案").click();
    await page.getByText("已存進成長檔案", { exact: true }).waitFor();
    assert.equal((await stored(page)).records[0].plan.fields.prediction, WORDS.prediction);
    await shot(page, "3-完成");
  });
  await check("教案文字檔內容完整", async () => {
    const file = await saveFile(page, "下載文字檔");
    assert.match(file.name, /^oew-plan-\d{4}-\d{2}-\d{2}\.md$/);
    for (const text of Object.values(WORDS)) assert.ok(file.text.includes(text), text);
    assert.equal(file.text.match(/^## /gm).length, 12);
    writeFileSync(`${OUT}/教案範例.md`, file.text);
  });
  await check("列印只印教案，長文字沒有被切掉", async () => {
    await page.emulateMedia({ media: "print" });
    assert.equal(await page.locator("textarea").first().isVisible(), false);
    assert.equal(await page.locator("body > header").isVisible(), false);
    assert.equal(await page.getByText("回到課程目錄").isVisible(), false);
    assert.equal(await page.locator(".print-only").isVisible(), true);
    assert.ok((await page.locator(".print-only").innerText()).includes(WORDS.prediction));
    await page.pdf({ path: `${OUT}/列印.pdf`, format: "A4" });
    await page.emulateMedia({ media: "screen" });
  });
  await check("關掉後回來，用當時的一小步和預測接著問，並請老師選日期", async () => {
    await page.close();
    page = await open("/zh/portfolio");
    await page.getByText("哪一天要帶進教室試？").waitFor();
    assert.ok((await page.getByText(WORDS.prediction).count()) > 0);
    await page.getByRole("link", { name: "選一個日期" }).waitFor();
    await page.getByText("證據沒有對準").waitFor();
    await shot(page, "4-成長檔案");
  });
  await check("存檔後再改，成長檔案保留完成當時的預測，並說明有改過", async () => {
    await page.getByRole("link", { name: "打開教案" }).click();
    await page.waitForURL(/unit-3$/);
    await field(page, "prediction").fill("後來改的預測");
    await page.getByText("你存檔之後又改過").waitFor();
    await page.goto(`${OEW}/zh/portfolio`);
    await page.getByText("工作表後來又改過").waitFor();
    assert.equal(await page.getByText("後來改的預測").count(), 0);
  });
  await check("另外寫一份：舊的留著；匯出檔包含全部；刪除要按兩次", async () => {
    await page.goto(`${OEW}/zh${COURSE}/unit-3`);
    await button(page, "另外寫一份教案").click();
    assert.equal(await field(page, "prediction").inputValue(), "");
    await field(page, "topic").fill("第二份教案");
    await page.goto(`${OEW}/zh/portfolio`);
    const text = await saveFile(page, "下載文字檔");
    for (const part of [WORDS.difficulty, WORDS.prediction, "第二份教案", "證據沒有對準"]) assert.ok(text.text.includes(part), part);
    const data = JSON.parse((await saveFile(page, "下載完整資料檔")).text);
    assert.equal(data.portfolio.records.length, 2);
    assert.equal(data.course_progress["teaching-present-perfect/unit-1"].finished, true);
    writeFileSync(`${OUT}/成長檔案範例.md`, text.text);
    await button(page, "刪除這筆").first().click();
    assert.equal((await stored(page)).records.length, 2);
    await button(page, "刪除").click();
    assert.deepEqual((await stored(page)).records.map((r) => r.plan !== null), [true]);
  });
  await check("老師寫的內容沒有出現在任何網路請求裡，也沒有送出資料的請求", () => {
    assert.ok(requests.length > 0);
    for (const { method, url, body } of requests) {
      assert.equal(method, "GET", url);
      for (const text of [...Object.values(WORDS), "證據沒有對準"]) assert.equal((decodeURIComponent(url) + body).includes(text), false, url);
    }
    lines.push(`  共檢查 ${requests.length} 個請求，全部是 GET`);
  });
  await check("讀不懂的舊資料會另外留一份，不會被蓋掉", async () => {
    const ctx = await browser.newContext();
    const p = await open(`/zh${COURSE}/unit-3`, ctx);
    await p.evaluate(() => localStorage.setItem("oew:portfolio:v1", '{"schema":"未來版本"}'));
    await p.reload();
    await field(p, "topic").fill("新的");
    assert.equal(await p.evaluate(() => localStorage.getItem("oew:portfolio:v1:unreadable")), '{"schema":"未來版本"}');
    assert.equal((await stored(p)).records.length, 1);
    await ctx.close();
  });
  await check("瀏覽器不讓存時，明說不會留下，仍可寫完並下載", async () => {
    const ctx = await browser.newContext();
    await ctx.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error("blocked"); }; });
    const p = await open(`/zh${COURSE}/unit-3`, ctx);
    await field(p, "next_step").fill("一步");
    await field(p, "prediction").fill("猜測");
    await p.getByText("這個瀏覽器不讓網站保存資料").waitFor();
    await button(p, "完成，存進成長檔案").click();
    await p.getByText("已存進成長檔案").first().waitFor();
    assert.ok((await saveFile(p, "下載文字檔")).text.includes("猜測"));
    await ctx.close();
  });
  await check("英文版沒有中文；390 與 320px 沒有左右溢出", async () => {
    for (const width of [390, 320]) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 } });
      for (const path of [`/en${COURSE}/unit-3`, "/en/portfolio", `/zh${COURSE}/unit-3`, "/zh/portfolio"]) {
        const p = await open(path, ctx);
        await p.waitForSelector("fieldset:not([disabled]), #records-title");
        if (path.endsWith("unit-3")) {
          await field(p, "next_step").fill("a small step");
          await field(p, "prediction").fill("a guess");
          await p.getByRole("button", { name: /^(Finish and save|Update portfolio|完成，存進|更新成長)/ }).click();
          await p.getByText(/^(Saved to your portfolio|已存進成長檔案)$/).waitFor();
          await p.getByRole("button", { name: /^(Check goal|檢查目標)/ }).click();
        }
        if (path.startsWith("/en")) assert.doesNotMatch((await p.locator("main").innerText()), /[\u3400-\u9fff]/, path);
        assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} ${width}`);
        if (width === 390) await shot(p, `手機-${path.split("/")[1]}-${path.split("/").pop()}`);
        await p.close();
      }
      await ctx.close();
    }
  });
  assert.deepEqual(errors, []);
  lines.push("", `${lines.filter((l) => l.startsWith("PASS")).length} 項通過，頁面沒有錯誤訊息`);
  console.log(lines.at(-1));
} finally {
  writeFileSync(`${OUT}/worksheet.txt`, lines.join("\n") + "\n");
  await browser.close();
  sites.stop();
}
process.exit(0);
