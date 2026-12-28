// 對本機的 OEW 測試站跑官方 check_site.mjs，模型經 Worker 連到真的 Ollama Cloud。輸出存到 results/。
//   OLLAMA_API_KEY=… node tools/check-site.mjs <模型名稱>
// --local-site 只允許連到網站自己的位址，所以這裡用一個小轉送，讓網站與 Worker 在同一個位址（8095）。
import http from "node:http";
import { execFile } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { AGENTIC_WEB } from "./build-sites.mjs";
import { OEW, startAll } from "./harness.mjs";
import { startUpstream } from "./upstream.mjs";
const model = process.argv[2]; const records = [];
const up = await startUpstream(8870, records);
const env = await startAll({ key: process.env.OLLAMA_API_KEY, upstream: "http://127.0.0.1:8870/v1", model, vars: { LIMIT_HOUR_USD: "0.05" } });
const SITE = "http://localhost:8095";
const front = http.createServer(async (req, res) => {
  const api = req.url.startsWith("/default/");
  const chunks = []; for await (const c of req) chunks.push(c);
  const headers = { ...req.headers }; for (const h of ["host", "connection", "content-length", "transfer-encoding"]) delete headers[h];
  if (api) headers.origin = OEW;
  const r = await fetch((api ? env.worker.url : OEW) + req.url, { method: req.method, headers, body: chunks.length ? Buffer.concat(chunks) : undefined });
  const out = Object.fromEntries(r.headers); for (const h of ["content-length", "content-encoding", "transfer-encoding", "connection"]) delete out[h];
  res.writeHead(r.status, out);
  if (req.url.endsWith("agent-manifest.json")) return res.end((await r.text()).replaceAll(env.worker.url, SITE));
  for await (const c of r.body || []) res.write(c);
  res.end();
});
await new Promise((r) => front.listen(8095, "localhost", r));
const vars = { ...process.env, CHROME: process.env.CHROME || "/usr/bin/google-chrome" };
const { code, text } = await new Promise((r) => execFile("node", [path.join(AGENTIC_WEB, "conformance/check_site.mjs"), `${SITE}/`, "--local-site"], { env: vars, timeout: 240000 }, (e, out, err) => r({ code: e?.code ?? 0, text: out + err })));
await env.stop(); up.close(); front.close();
const note = `結束代碼 ${code}；經過 Worker 送到 Ollama Cloud 的請求 ${records.length} 次：${JSON.stringify(records.map(({ model: m, status, ms, usage }) => ({ model: m, status, ms, usage })))}`;
mkdirSync("results", { recursive: true }); writeFileSync(`results/check_site-${model.replace(/\W/g, "-")}.txt`, `${text}\n${note}\n`);
console.log(text, note); process.exit(0);
