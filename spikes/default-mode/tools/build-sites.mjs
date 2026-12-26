// 用官方建置程式把兩個 .hocon 轉成 network.json。輸出到 build/，原始檔不動。
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeManifests } from "./make-manifest.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const AGENTIC_WEB = process.env.AGENTIC_WEB || path.resolve(ROOT, "../agentic-web"); // cognizant-ai-labs/agentic-web 的 clone
// patch、patchAfter：測試用，在官方建置程式執行前、後改動 build/ 的內容。
export function buildSites({ worker, oew, caller, model, patch, patchAfter }) {
  const out = path.join(ROOT, "build");
  rmSync(out, { recursive: true, force: true });
  cpSync(path.join(ROOT, "sites"), out, { recursive: true });
  writeManifests(out, { worker, oew, caller });
  patch?.(out);
  for (const [site, name] of [["oew", "oew_spike"], ["caller", "teacher_ai"]]) {
    const file = path.join(out, site, `${name}.hocon`);
    writeFileSync(file, readFileSync(file, "utf8").replaceAll("OEW_ORIGIN", oew).replaceAll("MODEL_NAME", model));
    const dir = path.join(out, site);
    const skill = path.join(AGENTIC_WEB, "skills/agentify-website"); // 參考 runtime，Apache 2.0，原封不動複製
    cpSync(path.join(skill, "runtime"), path.join(dir, "runtime"), { recursive: true });
    cpSync(path.join(skill, "templates/assistant.css"), path.join(dir, "assistant.css"));
    writeFileSync(path.join(dir, "links.json"), JSON.stringify({ version: 1, networks: { [name]: {} } }) + "\n");
    execFileSync("node", [path.join(AGENTIC_WEB, "skills/agentify-website/scripts/build_network.mjs"), file,
      "--manifest", path.join(dir, "agent-manifest.json"), "--runtime", path.join(dir, "runtime")], { encoding: "utf8" });
  }
  patchAfter?.(out);
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [worker, oew, caller, model] = process.argv.slice(2);
  buildSites({ worker, oew, caller, model });
}
