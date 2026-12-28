import { spawn } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { AGENTIC_WEB, buildSites } from "./build-sites.mjs";
import { runWorker } from "./run-worker.mjs";

export const OEW = "http://localhost:8091";
export const CALLER = "http://127.0.0.1:8092"; // 主機名稱不同，對瀏覽器來說是不同網站
export const QUESTION = "take 跟 cost 我教了三次，選擇題都會，叫他們自己造句就用錯。";

export async function startAll({ key, upstream, model, vars, port = 0, patch, patchAfter }) {
  const worker = await runWorker({ port, key, upstream, origins: [OEW, CALLER], vars });
  const out = buildSites({ worker: worker.url, oew: OEW, caller: CALLER, model, patch, patchAfter });
  const servers = [];
  const logs = {};
  for (const [site, host, p] of [["oew", "localhost", "8091"], ["caller", "127.0.0.1", "8092"]]) {
    logs[site] = path.join(out, `${site}.jsonl`);
    rmSync(logs[site], { force: true });
    servers.push(spawn("node", [path.join(AGENTIC_WEB, "skills/agentify-website/scripts/serve_site.mjs"), path.join(out, site), "--port", p, "--open-as", host, "--log", logs[site]], { stdio: "ignore" }));
  }
  for (const url of [OEW, CALLER]) {
    for (let i = 0; i < 50; i++) { try { await fetch(url); break; } catch { await new Promise((r) => setTimeout(r, 100)); } }
  }
  const browser = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox", "--no-proxy-server"] });
  return {
    worker, browser,
    // 伺服器收到的請求（含路徑），不是頁面自己說的
    oewRequests: () => { try { return readFileSync(logs.oew, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)); } catch { return []; } },
    async open(url) {
      const context = await browser.newContext({ locale: "zh-TW", viewport: { width: 1000, height: 1100 } });
      const page = await context.newPage();
      page.errors = [];
      page.on("pageerror", (e) => page.errors.push(String(e)));
      await page.goto(url);
      await page.waitForFunction(() => window.oewEngine?.top?.llm, null, { timeout: 20000 });
      await page.evaluate(() => {
        window.spans = [];
        window.oewEngine.trace.subscribe?.((e) => window.spans.push(e));
      });
      return page;
    },
    async stop() { await browser.close(); for (const s of servers) s.kill(); await worker.stop(); },
  };
}
export async function ask(page, text = QUESTION) {
  await page.fill("#ns-input", text);
  await page.click("#ns-send");
}
