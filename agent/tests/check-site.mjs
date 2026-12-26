// 本機跑官方 check_site.mjs。需要 AGENTIC_WEB 指向 cognizant-ai-labs/agentic-web 的 clone。
//   AGENTIC_WEB=../agentic-web node agent/tests/check-site.mjs            上游用假模型
//   OLLAMA_TARGET=https://ollama.com OLLAMA_API_KEY=… 才會用真的模型（每次都要先經戴良維核准）
import { execFile } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { FAKE_KEY, seen, startFakeOllama } from "./fake-ollama.mjs";
import { OEW, buildAll, startSites, worker } from "./harness.mjs";

const OUT = process.env.OUT || new URL("./results/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const real = process.env.OLLAMA_TARGET;
const fake = real ? null : await startFakeOllama(8897);
const w = await worker({ key: real ? process.env.OLLAMA_API_KEY : FAKE_KEY, upstream: real ? `${real}/v1` : "http://127.0.0.1:8897/v1" });
buildAll(OEW); // --local-site 只准一個位址，所以網站與 Worker 共用 localhost:3000
const sites = await startSites({ worker: w.url });
const script = path.join(process.env.AGENTIC_WEB || "../agentic-web", "conformance/check_site.mjs");
const { code, text } = await new Promise((resolve) => execFile("node", [script, `${OEW}/zh/micro-course`, "--local-site"],
  { env: { ...process.env, CHROME: process.env.CHROME || "/usr/bin/google-chrome" }, timeout: 280000 }, (e, out, err) => resolve({ code: e?.code ?? 0, text: out + err })));
const note = `結束代碼 ${code}。上游是${real ? "真的模型" : `假模型（照劇本回覆，不是 AI），收到 ${seen.length} 次請求`}。`;
writeFileSync(`${OUT}/check_site.txt`, `${text}\n${note}\n`);
console.log(text, note);
sites.stop();
await w.stop();
fake?.close();
process.exit(code);
