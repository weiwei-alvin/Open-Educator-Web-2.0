// 在本機用 wrangler dev 跑真正的 Worker 程式碼（workerd＋Durable Object），每次用全新的帳本。
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import net from "node:net";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => r(port)); }); });

export async function runWorker({ port, key, upstream, origins, vars = {} }) {
  port ||= await freePort();
  const inspector = await freePort();
  const dir = mkdtempSync(path.join(tmpdir(), "oew-worker-"));
  const envFile = path.join(dir, "secrets.env");
  writeFileSync(envFile, `OLLAMA_API_KEY=${key}\nIP_HASH_SECRET=${crypto.randomUUID()}\n`, { mode: 0o600 });
  const all = { OLLAMA_BASE_URL: upstream, ALLOWED_ORIGINS: origins.join(","), DEFAULT_MODE_ENABLED: "true", ...vars };
  const args = ["wrangler", "dev", "-c", path.join(ROOT, "worker/wrangler.jsonc"), "--port", String(port), "--ip", "127.0.0.1", "--inspector-port", String(inspector),
    "--persist-to", path.join(dir, "state"), "--env-file", envFile, "--show-interactive-dev-session=false",
    ...Object.entries(all).flatMap(([k, v]) => ["--var", `${k}:${v}`])];
  const child = spawn("npx", args, { cwd: ROOT, detached: true, env: { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "1" } });
  let log = "";
  child.stdout.on("data", (d) => { log += d; });
  child.stderr.on("data", (d) => { log += d; });
  const stop = async () => {
    try { process.kill(-child.pid, "SIGTERM"); } catch { /* 已結束 */ }
    await new Promise((r) => setTimeout(r, 500));
    rmSync(dir, { recursive: true, force: true });
  };
  for (let i = 0; i < 120; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/default/status`, { headers: { Origin: origins[0] } });
      if (r.status === 200) return { url: `http://127.0.0.1:${port}`, stop, log: () => log };
    } catch { /* 還沒起來 */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  await stop();
  throw new Error(`Worker 沒有啟動：\n${log}`);
}
