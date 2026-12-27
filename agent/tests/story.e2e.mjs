// 票 20：有核准故事時的流程。用標明是測試的假故事建置，建完就還原；不含任何真人的內容。
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { OEW, buildAll, launch, open, startSites } from "./harness.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const approved = { by: "測試", date: "2026-01-01" };
const paragraphs = ["這是測試用的文字，不是真人的經歷。", "第二段，用來確認照原文顯示。"];
const stories = [{
  id: "test-story", teacher: { relation: "founder", anonymous: false, name: { zh: "測試老師", en: "Test teacher" } },
  source: { zh: "測試資料。", en: "Test data." }, consent: { ...approved, scope: "測試" },
  texts: { zh: { title: "測試故事", paragraphs, approved } },
}];
const WORKER = "http://127.0.0.1:8787";
buildAll(WORKER, { stories });
const sites = await startSites({ worker: WORKER });
const browser = await launch();
const lines = [];
const check = async (name, fn) => { await fn(); lines.push(`PASS ${name}`); console.log(`PASS ${name}`); };
const START = { language: "zh", difficulty: "測試", hypotheses: [{ text: "測試假設", support: "", counter_evidence: "", missing: "", edited: true }] };
const withRecord = async (language) => {
  const p = await open(browser, `${OEW}/${language}`, { ready: false });
  await p.evaluate(({ start }) => localStorage.setItem("oew:portfolio:v1", JSON.stringify({ schema: "oew.portfolio/0.1", local_id: "x", current: "r", records: [{ id: "r", created_at: "2026-01-01T00:00:00Z", ...start }] })), { start: START });
  await p.goto(`${OEW}/${language}/micro-course`);
  await p.waitForSelector("#route-title");
  return p;
};
try {
  await check("故事排在單元一前面，照原文顯示、標明創辦人經歷，再接單元一", async () => {
    const p = await withRecord("zh");
    const steps = await p.locator("ol li").allInnerTexts();
    assert.ok(steps.findIndex((s) => s.includes("真實經歷")) < steps.findIndex((s) => s.includes("為什麼教了卻不會用")));
    await p.click("text=讀這段經歷");
    await p.waitForSelector("article");
    const text = await p.innerText("article");
    for (const part of ["測試故事", ...paragraphs, "本站創辦人的個人經歷", "測試資料。"]) assert.ok(text.includes(part), part);
    await p.screenshot({ path: `${OUT}/20-7-故事頁（測試文字）.png`, fullPage: true });
    await p.click("text=接著上：");
    await p.waitForURL(/unit-1$/);
    await p.context().close();
  });
  await check("英文還沒核准：英文版跳過故事，流程照常", async () => {
    const p = await withRecord("en");
    assert.equal(await p.locator("text=Read this account").count(), 0);
    assert.equal((await fetch(`${OEW}/en/micro-course/story`)).status, 404);
    await p.click("text=Open Unit 1");
    await p.waitForURL(/unit-1$/);
    await p.context().close();
  });
  console.log("\n2 項通過");
} finally {
  writeFileSync(`${OUT}/story.txt`, lines.join("\n") + "\n");
  await browser.close();
  sites.stop();
}
process.exit(0);
