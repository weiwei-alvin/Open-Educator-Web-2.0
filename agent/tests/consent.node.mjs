// 票 19 同意邊界的 Node 版檢查：在沒有瀏覽器的機器上，用假 DOM 跑示範呼叫端真正的頁面程式（site.js、chat.js、官方 runtime），
// 記下頁面程式發出的每一個 fetch 與每一次模組載入。Worker 是真正的程式碼（wrangler dev），上游是照劇本回覆的假模型，不是 AI。
// 這不是 Chrome：沒有排版與 CSS，跨網域請求的 Origin 標頭由這裡照瀏覽器的規則補上。瀏覽器版是 consent.e2e.mjs。
//   用法：先用同一組位址建置（npm run build，見 harness.mjs），再 PREBUILT=1 node consent.node.mjs allow|decline
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { FAKE_KEY, agentOf, seen, startFakeOllama } from "./fake-ollama.mjs";
import { CALLER, OEW, buildAll, startSites, worker } from "./harness.mjs";
import { installDom } from "./node-dom/dom.mjs";
import { registerHttpLoader } from "./node-dom/register.mjs";
import { composed } from "./steps.mjs";

const scenario = process.argv[2] === "decline" ? "decline" : "allow";
const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const ANSWERS = [
  "take 和 cost 我教了三次，學生還是用錯。",
  "用講義比較兩個字的句型，講解後寫十題選擇題，再對答案說明主詞的差別。",
  null,
  "請學生不看講義自己造兩個句子，大約一半的人把 take 寫成 cost，而且主詞放錯。這段回答故意寫長一點，用來確認同意卡顯示的是全文，不是開頭一小段。全文結束。",
];
const FULL = composed(ANSWERS);
const typed = ANSWERS.filter(Boolean);

const fake = await startFakeOllama(8898);
const w = await worker({ port: 8787, key: FAKE_KEY, upstream: "http://127.0.0.1:8898/v1" });
buildAll(w.url);
const sites = await startSites({ worker: w.url });
const lines = [];
let passed = 0;
const check = async (name, fn) => { await fn(); passed++; lines.push(`PASS ${name}`); console.log(`PASS ${name}`); };

// --- 記下頁面發出的每一個請求 ---
const net = { phase: "載入", entries: [] };
const originOf = (url) => new URL(url).origin;
registerHttpLoader((url) => net.entries.push({ phase: net.phase, kind: "module", method: "GET", url, origin: originOf(url), body: null }));
installDom(`${CALLER}/`);
const nodeFetch = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === "string" ? input : input.url || String(input), location.href).href;
  const body = typeof init.body === "string" ? init.body : null;
  net.entries.push({ phase: net.phase, kind: "fetch", method: init.method || "GET", url, origin: originOf(url), body });
  const headers = new Headers(init.headers);
  if (originOf(url) !== CALLER) headers.set("Origin", CALLER); // 瀏覽器對跨網域請求會帶 Origin
  return nodeFetch(url, { ...init, headers });
};
const waitFor = async (fn, ms = 60000) => {
  for (const end = Date.now() + ms; Date.now() < end; await new Promise((r) => setTimeout(r, 50))) { const v = fn(); if (v) return v; }
  throw new Error("等太久");
};
const carriesTyping = (e) => typed.some((text) => [e.url, e.body ?? ""].some((s) => s.includes(text) || decodeURIComponent(s).includes(text)));

const before = seen.length;
try {
  await import(`${CALLER}/site.js`); // site.js 等到對話畫面準備好才結束
  const root = document.querySelector("#chat");
  assert.equal(root.dataset.ready, "true");
  const form = root.find((n) => n.tagName === "FORM");
  const input = root.find((n) => n.id === "oew-input");
  const skip = root.find((n) => n.dataset.agentCheck === "skip");
  const card = (name) => root.find((n) => (n.className || "").split(" ").includes(name));

  await check("載入時只向示範頁自己的網域要檔案：沒有任何請求到 OEW 或 Worker", () => {
    assert.ok(net.entries.length > 0);
    assert.deepEqual(net.entries.filter((e) => e.origin !== CALLER), []);
    assert.deepEqual(sites.log, []);
    assert.equal(seen.length, before);
  });

  await check("回答固定問題（含一題「不知道，跳過」）到同意卡出現，頁面沒有發出任何請求", async () => {
    net.phase = "回答固定問題";
    for (const answer of ANSWERS) {
      if (answer === null) skip.click();
      else { input.value = answer; form.requestSubmit(); }
    }
    await waitFor(() => card("oew-consent"));
    net.phase = "同意卡顯示中";
    await new Promise((r) => setTimeout(r, 1000));
    assert.deepEqual(net.entries.filter((e) => e.phase !== "載入"), []);
    assert.deepEqual(net.entries.filter(carriesTyping), []);
    assert.deepEqual(sites.log, []);
    assert.equal(seen.length, before);
  });

  await check("同意卡顯示照固定格式排出的完整全文（超過 140 字）", () => {
    assert.ok(FULL.length > 140, `${FULL.length}`);
    assert.equal(card("oew-request").textContent, FULL);
  });

  const buttons = card("oew-consent").all().filter((n) => n.tagName === "BUTTON");
  if (scenario === "allow") {
    await check("同意後才第一次聯絡 OEW；第一次呼叫 Worker 就是邀請微課程 agent，內容與同意卡一字不差", async () => {
      const from = seen.length;
      net.phase = "同意後";
      buttons[0].click();
      await waitFor(() => card("oew-hypothesis"));
      const after = net.entries.filter((e) => e.phase === "同意後");
      assert.equal(after.find((e) => e.origin !== CALLER).url, `${OEW}/invite/agent-manifest.json`);
      const first = after.find((e) => e.url.startsWith(`${w.url}/`) && e.method === "POST");
      const body = JSON.parse(first.body);
      assert.deepEqual(body.messages.map((m) => m.role), ["system", "user"]);
      assert.equal(body.messages[1].content, FULL);
      assert.equal(seen[from].body.messages[1].content, FULL);
      assert.deepEqual(seen.slice(from).map(agentOf), ["growth_companion", "challenge_diagnoser", "growth_companion", "learning_tutor", "growth_companion"]);
      assert.equal(form.hidden, true);
    });
  } else {
    await check("老師拒絕：沒有發出任何請求；回答留在頁面上，可以重新回答", async () => {
      net.phase = "拒絕後";
      buttons[1].click();
      await new Promise((r) => setTimeout(r, 1000));
      assert.deepEqual(net.entries.filter((e) => e.phase !== "載入"), []);
      assert.deepEqual(sites.log, []);
      assert.equal(seen.length, before);
      assert.equal(form.hidden, false);
      assert.equal(form.find((n) => n.tagName === "LABEL").textContent, "最近哪一堂課卡住了？");
      assert.equal(card("oew-hypothesis"), null);
    });
  }
  lines.push("", `${passed} 項通過（${scenario}）`);
  console.log(`\n${passed} 項通過（${scenario}）`);
} finally {
  writeFileSync(`${OUT}/consent-node-${scenario}.txt`, lines.join("\n") + "\n");
  writeFileSync(`${OUT}/consent-node-${scenario}-network.json`, JSON.stringify({
    note: `票 19 同意邊界網路紀錄（Node 假 DOM，不是 Chrome；情境：${scenario}）。示範呼叫端 ${CALLER}，OEW ${OEW}，Worker ${w.url}。上游是假模型，不是 AI。`,
    entries: net.entries,
  }, null, 2) + "\n");
  sites.stop();
  await w.stop();
  fake.close();
}
process.exit(0);
