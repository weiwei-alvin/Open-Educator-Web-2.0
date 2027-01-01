// 微課程對話畫面的中英文模式：真的 Chrome 跑 build:agent 的產物，模型是照劇本回覆的假 Worker，不是 AI。
// 只驗畫面與送出的內容，不能用來判斷模型會不會照指示用英文。
// 跑法（repo 根目錄）：npm run build:agent && CHROME=<chrome 路徑> node agent/tests/chat-language.e2e.mjs
import assert from "node:assert/strict";
import { createReadStream, existsSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { microCourse as en } from "../../messages/en/micro-course.ts";
import { microCourse as zh } from "../../messages/zh/micro-course.ts";
import { SCHEMA_LINE } from "../shared/hypotheses.js";

const PUBLIC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public");
const WORKER = "http://127.0.0.1:8787"; // build:agent 的預設位址，由 page.route 攔下
const TYPES = { ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".html": "text/html" };
const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://x");
  if (pathname === "/") { res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end('<!doctype html><link rel="stylesheet" href="/agent/chat.css"><main id="chat"></main>'); return; }
  const file = path.join(PUBLIC, path.normalize(pathname));
  if (!existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "text/plain" });
  createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox", "--no-proxy-server"] });
const HAN = /[\u3400-\u9fff]/;
const SAID = {
  zh: ["文法題都對，寫作不會用。", "28 位裡 9 位用過。"],
  en: ["They pass the quiz but never use it in writing.", "9 of 28 tried it."],
};

try {
  for (const [language, t] of Object.entries({ zh: zh.chat, en: en.chat })) {
    const page = await browser.newPage();
    page.setDefaultTimeout(10000);
    const sent = [];
    let release; // 選定後的那一輪先卡住，才看得到等待中的畫面
    const held = new Promise((r) => { release = r; });
    const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Expose-Headers": "*" };
    await page.route(`${WORKER}/**`, async (route) => {
      const request = route.request();
      if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
      if (request.url().endsWith("/status")) return route.fulfill({ headers: cors, json: { mode: "agent" } });
      if (request.url().endsWith("/session")) return route.fulfill({ headers: cors, json: { token: "t" } });
      const { messages, tools } = request.postDataJSON();
      sent.push(messages);
      const picked = messages.findLast((m) => m.role === "user").content.startsWith(t.pickMessage.split("{")[0]);
      if (picked) await held;
      const one = { text: "H", support: "S", counter_evidence: "C", missing: "M" };
      let delta = { content: picked ? "REPLY-2" : "REPLY-1" };
      if (messages[0].content.includes(SCHEMA_LINE)) delta = { content: JSON.stringify({ mode: "agent", hypotheses: [one, { ...one, text: "H2" }] }) };
      else if (tools && !picked && !messages.some((m) => m.role === "tool")) delta = { tool_calls: [{ index: 0, id: "c1", type: "function", function: { name: "challenge_diagnoser", arguments: '{"request":"R"}' } }] };
      const chunk = { id: "x", object: "chat.completion.chunk", choices: [{ index: 0, delta, finish_reason: delta.tool_calls ? "tool_calls" : "stop" }] };
      return route.fulfill({ headers: { ...cors, "Content-Type": "text/event-stream", "X-OEW-Mode": "agent" }, body: `data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n` });
    });
    await page.goto(base);
    await page.evaluate(async ({ language, t, base }) => {
      const { mountChat } = await import("/agent/chat.js");
      await mountChat(document.querySelector("#chat"), { base, language, strings: t, unitUrl: "#" });
    }, { language, t, base });

    const send = async (text) => { await page.fill("#oew-input", text); await page.press("#oew-input", "Enter"); };
    await send(SAID[language][0]);
    assert.equal(await page.textContent(".oew-assistant .oew-who"), t.fixed);
    assert.equal(sent.length, 0);
    await send(SAID[language][1]);
    await page.waitForSelector(".oew-hypothesis");
    assert.equal(sent[0].at(-1).content, SAID[language].join(language === "en" ? "\nClassroom evidence: " : "\n證據補充："));
    assert.equal(await page.locator(".oew-who").last().textContent(), t.assistant);
    console.log(`PASS ${language}：第一句標固定問題、沒有送出；證據標籤跟著語言；AI 回覆仍標 AI`);

    await page.check(".oew-hypothesis input >> nth=1");
    const before = sent.length;
    await page.click('.oew-card button[type="submit"]');
    while (sent.length === before) await page.waitForTimeout(20);
    assert.equal(await page.textContent(".oew-status"), "");
    assert.equal(await page.locator(".oew-card :is(input, textarea, button)").count(), 0);
    assert.equal(await page.locator(".oew-form").isHidden(), true);
    assert.equal(await page.textContent(".oew-picked"), "H2");
    assert.equal(await page.textContent(".oew-mode"), t.modeAgent);
    release();
    await page.getByText("REPLY-2").waitFor();
    assert.equal(await page.locator(".oew-form").isVisible(), true);
    assert.equal(await page.textContent(".oew-status"), "");
    if (language === "en") assert.doesNotMatch(await page.innerText("#chat"), HAN);
    console.log(`PASS ${language}：選定後沒有載入文字、失效表單收起，做完後可以接著問`);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
