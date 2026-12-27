// 票 08：正式建置的網站、真的 Chrome。日期用假時鐘，不需要模型，也不經過 Worker。
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { OEW, launch, startSites } from "./harness.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const ROUND = "/studio/round-1";
const sites = await startSites({ worker: "http://127.0.0.1:9" });
const browser = await launch();
const lines = [];
const check = async (name, fn) => { await fn(); lines.push(`PASS ${name}`); console.log(`PASS ${name}`); };
const requests = [];
const errors = [];
const newContext = async (now, options = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, locale: "zh-TW", timezoneId: "Asia/Taipei", ...options });
  await ctx.clock.setFixedTime(new Date(now));
  return ctx;
};
const open = async (path, ctx) => {
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  page.on("request", (r) => requests.push({ method: r.method(), url: r.url(), body: r.postData() || "" }));
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`${OEW}${path}`);
  return page;
};
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
const field = (page, id) => page.locator(`#field-${id}`);
const button = (page, name) => page.getByRole("button", { name, exact: true });
const link = (page, name) => page.getByRole("link", { name, exact: true });
const stored = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("oew:portfolio:v1")));
const save = async (page, target) => {
  const [file] = await Promise.all([page.waitForEvent("download"), target.click()]);
  return { name: file.suggestedFilename(), text: readFileSync(await file.path(), "utf8") };
};
const FINISH = "完成回報，存進成長檔案";
const SECRET = { happened: "機密發生甲", surprised: "機密意外乙", change: "機密下次丙", prediction: "機密預測丁", evidence_1: "機密證據戊", evidence_2: "機密證據己", adjusted: "機密調整庚" };

try {
  await check("剩餘天數跟著台北日期走：開始前、第一天、最後一天、結束後；別的時區看到的一樣", async () => {
    for (const [now, text, tz] of [
      ["2026-12-27T02:00:00Z", "還有 8 天開始"],
      ["2027-01-03T15:59:00Z", "還有 1 天開始"],
      ["2027-01-03T16:01:00Z", "還有 14 天（含今天）。今天是第 1 天", "America/New_York"],
      ["2027-01-17T15:59:00Z", "還有 1 天（含今天）。今天是第 14 天"],
      ["2027-01-17T16:01:00Z", "這一輪已經結束，還是可以補寫回報"],
    ]) {
      const ctx = await newContext(now, tz ? { timezoneId: tz } : {});
      for (const path of ["/zh", `/zh${ROUND}`]) {
        const p = await open(path, ctx);
        await p.getByText(text, { exact: true }).waitFor();
        await p.getByText("2027年1月4日到 2027年1月17日").waitFor();
        await p.close();
      }
      await ctx.close();
    }
  });
  const context = await newContext("2027-01-06T02:00:00Z");
  let page = await open("/zh", context);
  await check("沒參加時人數是 0，並說明只算這個瀏覽器；首頁三層各連到主題頁的位置", async () => {
    await page.getByText("0 位（只算這個瀏覽器）").waitFor();
    await page.getByText("網站還沒有統計其他老師").waitFor();
    await shot(page, "1-首頁");
    for (const [name, id] of [["旁觀", "observe"], ["試一次", "try"], ["完整", "full"]]) {
      await page.goto(`${OEW}/zh`);
      await page.getByRole("link", { name: new RegExp(`^${name}`) }).click();
      await page.waitForURL(`**${ROUND}#${id}`);
      assert.equal(await page.locator(`#${id} h3`).innerText(), name);
    }
    assert.equal(await stored(page), null);
  });
  await check("四科範例：教師版預設收起，打開後說明錯在第幾句；學生版檔案不透露", async () => {
    assert.equal(await page.locator("article").count(), 4);
    assert.equal(await page.getByText("錯在第 3 句").first().isVisible(), false);
    await shot(page, "2-主題頁");
    for (const article of await page.locator("article").all()) {
      const file = await save(page, article.getByRole("button"));
      assert.match(file.name, /^oew-find-the-error-(chinese|english|math|science)\.txt$/);
      assert.doesNotMatch(file.text, /錯在第|正確的說法/);
      await article.locator("summary").click();
      const wrong = await article.locator("ol li").nth(2).innerText();
      assert.ok((await article.locator("details").innerText()).includes(wrong));
    }
    await page.locator("#sample-math").screenshot({ path: `${OUT}/3-數學範例教師版.png` });
  });
  await check("旁觀：記下後人數變 1，成長檔案看得到，不要求寫任何東西", async () => {
    await button(page, "記下我在旁觀").click();
    await page.getByText("你選了這一種").waitFor();
    await page.getByText("1 位（只算這個瀏覽器）").waitFor();
    await page.goto(`${OEW}/zh/portfolio`);
    await page.getByText("你記下了這一輪旁觀。").waitFor();
    assert.equal(await page.getByText("這個瀏覽器裡還沒有你的紀錄").count(), 0);
  });
  await check("試一次：缺一句不能完成，會說缺哪裡；寫一半關掉還在", async () => {
    await page.goto(`${OEW}/zh${ROUND}`);
    await link(page, "我要試一次").click();
    await page.waitForURL(/report$/);
    assert.equal(await page.locator("textarea").count(), 4);
    await field(page, "sample").selectOption("math");
    await field(page, "age").selectOption("lower");
    for (const id of ["happened", "surprised"]) await field(page, id).fill(SECRET[id]);
    await button(page, FINISH).click();
    await page.getByText("還不能算完成。請先填這幾格：下次改什麼？").waitFor();
    assert.equal(await page.evaluate(() => document.activeElement.id), "field-change");
    assert.equal((await stored(page)).experiments[0].report, null);
    await page.close();
    page = await open(`/zh${ROUND}/report`, context);
    assert.equal(await field(page, "happened").inputValue(), SECRET.happened);
  });
  await check("三句話寫完，存進成長檔案，預設私人", async () => {
    await field(page, "change").fill(SECRET.change);
    await button(page, FINISH).click();
    await page.getByText("已存進成長檔案", { exact: true }).waitFor();
    await shot(page, "4-試一次回報");
    const [record] = (await stored(page)).experiments;
    assert.equal(record.visibility, "private");
    assert.equal(record.report.level, "try");
    await link(page, "看成長檔案").click();
    await page.getByText("只有你看得到", { exact: true }).waitFor();
    await page.getByText(SECRET.surprised).waitFor();
    await page.getByText("回報已完成").waitFor();
  });
  await check("換成完整實驗：三句話還在；人數不合理會擋下；兩次都填好才算完成", async () => {
    await link(page, "打開回報").click();
    await page.waitForURL(/report$/);
    await page.getByLabel("完整：兩次嘗試、證據和反思").check();
    assert.equal(await field(page, "happened").inputValue(), SECRET.happened);
    await button(page, "更新成長檔案裡的回報").click();
    await page.getByText(/請先填這幾格：你的預測、第一次的「參加的學生人數」/).waitFor();
    for (const id of ["prediction", "evidence_1", "adjusted", "evidence_2"]) await field(page, id).fill(SECRET[id]);
    for (const [id, n] of Object.entries({ total_1: 30, found_1: 12, explained_1: 13, total_2: 28, found_2: 20, explained_2: 14 })) await field(page, id).fill(String(n));
    await button(page, "更新成長檔案裡的回報").click();
    await page.getByText("第一次的「說得出理由的人數」比找到錯誤的人數多").waitFor();
    assert.equal((await stored(page)).experiments[0].report.level, "try");
    await field(page, "explained_1").fill("5");
    await button(page, "更新成長檔案裡的回報").click();
    await page.getByText("內容和成長檔案裡的一樣。").waitFor();
    await shot(page, "5-完整回報");
  });
  await check("成長檔案顯示兩次嘗試；完成後再改，仍保留完成當時的內容", async () => {
    await field(page, "happened").fill("後來改的");
    await page.getByText("你存檔之後又改過").waitFor();
    await page.goto(`${OEW}/zh/portfolio`);
    await page.getByText("30 位學生，12 位找到錯誤，5 位說得出理由").waitFor();
    await page.getByText("28 位學生，20 位找到錯誤，14 位說得出理由").waitFor();
    await page.getByText("回報後來又改過").waitFor();
    assert.equal(await page.getByText("後來改的", { exact: true }).count(), 0);
    await shot(page, "6-成長檔案");
  });
  await check("匯出的文字檔和資料檔都有這份回報；寫工作表不會弄丟它", async () => {
    await page.goto(`${OEW}/zh/courses/teaching-present-perfect/unit-3`);
    await field(page, "topic").fill("另一份教案");
    await page.goto(`${OEW}/zh/portfolio`);
    const text = await save(page, button(page, "下載文字檔"));
    for (const part of [...Object.values(SECRET), "另一份教案", "30 位學生", "只有你看得到"]) assert.ok(text.text.includes(part), part);
    const data = JSON.parse((await save(page, button(page, "下載完整資料檔"))).text);
    assert.equal(data.portfolio.experiments[0].report.fields.found_2, "20");
    writeFileSync(`${OUT}/成長檔案範例.md`, text.text);
  });
  await check("刪除要按兩次，刪掉後參與人數回到 0", async () => {
    const entry = page.locator("li").filter({ hasText: "共同實驗：完整" });
    await entry.getByRole("button", { name: "刪除這筆" }).click();
    assert.equal((await stored(page)).experiments.length, 1);
    await entry.getByRole("button", { name: "刪除", exact: true }).click();
    const left = await stored(page);
    assert.deepEqual([left.experiments.length, left.records.length], [0, 1]);
    await page.goto(`${OEW}/zh${ROUND}`);
    await page.getByText("0 位（只算這個瀏覽器）").waitFor();
  });
  await check("老師寫的內容沒有出現在任何網路請求裡，也沒有送出資料的請求", () => {
    for (const { method, url, body } of requests) {
      assert.equal(method, "GET", url);
      for (const text of Object.values(SECRET)) assert.equal((decodeURIComponent(url) + body).includes(text), false, url);
    }
    lines.push(`  共檢查 ${requests.length} 個請求，全部是 GET`);
  });
  await check("瀏覽器不讓存時，明說不會留下", async () => {
    const ctx = await newContext("2027-01-06T02:00:00Z");
    await ctx.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error("blocked"); }; });
    const p = await open(`/zh${ROUND}/report`, ctx);
    await field(p, "happened").fill("一句");
    await p.getByText("這個瀏覽器不讓網站保存資料").waitFor();
    await ctx.close();
  });
  await check("英文版走得完、沒有中文；390 與 320px 沒有左右溢出", async () => {
    for (const width of [390, 320]) {
      const ctx = await newContext("2027-01-06T02:00:00Z", { viewport: { width, height: 800 } });
      for (const path of ["/en", "/en/studio", `/en${ROUND}`, `/en${ROUND}/report`, "/en/portfolio", "/zh", "/zh/studio", `/zh${ROUND}`, `/zh${ROUND}/report`]) {
        const p = await open(path, ctx);
        await p.waitForLoadState("networkidle");
        for (const summary of await p.locator("summary").all()) await summary.click();
        if (path === `/en${ROUND}/report`) {
          await p.getByLabel(/^Full:/).check();
          await field(p, "sample").selectOption("own");
          await field(p, "age").selectOption("mixed");
          for (const id of Object.keys(SECRET)) await field(p, id).fill("words");
          for (const id of ["total_1", "found_1", "explained_1", "total_2", "found_2", "explained_2"]) await field(p, id).fill("9");
          await p.getByRole("button", { name: /^(Finish and save|Update the report)/ }).click();
          await p.getByText("Saved to your portfolio", { exact: true }).waitFor();
        }
        if (path === "/en/portfolio") await p.getByText("9 students, 9 found the error, 9 explained it").first().waitFor();
        if (path.startsWith("/en")) assert.doesNotMatch(await p.locator("main").innerText(), /[\u3400-\u9fff]/, path);
        assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} ${width}`);
        if (width === 390) await shot(p, `手機${path.replaceAll("/", "-")}`);
        await p.close();
      }
      await ctx.close();
    }
  });
  assert.deepEqual(errors, []);
  lines.push("", `${lines.filter((l) => l.startsWith("PASS")).length} 項通過，頁面沒有錯誤訊息`);
  console.log(lines.at(-1));
} finally {
  writeFileSync(`${OUT}/experiment.txt`, lines.join("\n") + "\n");
  await browser.close();
  sites.stop();
}
process.exit(0);
