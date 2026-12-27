// 起一整套本機環境：正式建置的 OEW 網站、示範呼叫端、真正的 Worker 程式碼、真的 Chrome。
// 兩個網站的主機名稱不同（localhost 與 127.0.0.1），對瀏覽器來說是不同網站。
import { execFileSync, spawn } from "node:child_process";
import { createReadStream, existsSync, readFileSync, writeFileSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { runWorker } from "./run-worker.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const OEW = "http://localhost:3000";
export const CALLER = "http://127.0.0.1:3001";
const NEXT = 3100;
const TYPES = { ".mjs": "text/javascript; charset=utf-8", ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8" };

/**
 * 用指定的 Worker 位址建置網站與示範呼叫端。
 * PREBUILT=1：已經用同一組位址建置過，直接用。stories：只在建置期間換上的測試故事，建完就還原。
 */
export function buildAll(worker, { stories } = {}) {
  if (process.env.PREBUILT) return "PREBUILT\n";
  const env = { ...process.env, OEW_ORIGIN: OEW, CALLER_ORIGIN: CALLER, DEFAULT_MODE_URL: worker };
  const file = path.join(ROOT, "content/stories.json");
  const original = readFileSync(file);
  if (stories) writeFileSync(file, JSON.stringify(stories));
  try {
    return execFileSync("npm", ["run", process.env.SKIP_NEXT_BUILD ? "build:agent" : "build"], { cwd: ROOT, env, encoding: "utf8" });
  } finally {
    writeFileSync(file, original);
  }
}

/** 轉送並記錄每個請求。rules 可以讓某個路徑壞掉。 */
function frontServer({ log, rules, worker }) {
  return http.createServer(async (req, res) => {
    const { pathname } = new URL(req.url, OEW);
    if (req.method !== "OPTIONS") log.push({ path: pathname, origin: req.headers.origin || null, headers: Object.keys(req.headers) });
    const rule = rules.get(pathname);
    if (rule === "missing") { res.writeHead(404).end(); return; }
    if (rule === "hang") return;
    const api = pathname.startsWith("/default/");
    const target = api ? new URL(worker) : new URL(`http://localhost:${NEXT}`);
    const headers = { ...req.headers, ...(api ? { origin: OEW, host: target.host } : {}) };
    const up = http.request({ host: target.hostname, port: target.port, path: req.url, method: req.method, headers }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
    up.on("error", () => { if (!res.headersSent) res.writeHead(502); res.end(); });
    req.pipe(up);
  });
}

function callerServer() {
  const dir = path.join(ROOT, "dist/demo-caller");
  return http.createServer((req, res) => {
    const { pathname } = new URL(req.url, CALLER);
    const file = path.join(dir, pathname === "/" ? "index.html" : path.normalize(pathname));
    if (!file.startsWith(dir) || !existsSync(file)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "text/plain", "Cache-Control": "no-store" });
    createReadStream(file).pipe(res);
  });
}

const listen = (server, port, host) => new Promise((resolve) => server.listen(port, host, resolve));

export async function startSites({ worker }) {
  const log = [];
  const rules = new Map();
  const next = spawn("npx", ["next", "start", "-p", String(NEXT)], { cwd: ROOT, detached: true, stdio: "ignore" });
  const front = frontServer({ log, rules, worker });
  const caller = callerServer();
  await listen(front, 3000, "localhost");
  await listen(caller, 3001, "127.0.0.1");
  for (let i = 0; i < 100; i++) {
    try { if ((await fetch(`http://localhost:${NEXT}/zh`)).ok) break; } catch { /* 還沒起來 */ }
    await new Promise((r) => setTimeout(r, 100));
  }
  return { log, rules, stop() { try { process.kill(-next.pid, "SIGTERM"); } catch { /* 已結束 */ } for (const s of [front, caller]) { s.closeAllConnections(); s.close(); } } };
}

export const worker = (options) => runWorker({ origins: [OEW, CALLER], ...options });

export const launch = () => chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox", "--no-proxy-server"] });

export async function open(browser, url, { ready = true, viewport = { width: 1100, height: 1000 } } = {}) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") page.errors.push(m.text()); });
  await page.goto(url);
  if (ready) await page.waitForSelector('.oew-chat[data-ready="true"]').catch((e) => { throw new Error(`${e.message}\n${page.errors.join("\n")}`); });
  return page;
}
