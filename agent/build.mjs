// 產生公開檔案。輸出都是產物，不進版控，也不要手改：
//   public/            OEW 網站：manifest、network、runtime、對話畫面
//   dist/demo-caller/  示範呼叫端（另一個網域）
// 環境變數（部署時必填，本機有預設值）：
//   OEW_ORIGIN        OEW 網站，例如 https://oew.example
//   CALLER_ORIGIN     示範呼叫端
//   DEFAULT_MODE_URL  預設模式 Worker
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const SKILL = path.join(HERE, "vendor/agentic-web/skills/agentify-website");
const COURSE = "teaching-present-perfect";
const read = (...parts) => readFileSync(path.join(...parts), "utf8");
const writeJson = (file, data) => writeFileSync(file, JSON.stringify(data, null, 2) + "\n");

/** 只收 https 網址；本機測試可以用 http。回傳不含結尾斜線的 origin。 */
function origin(name, fallback) {
  const deploying = Boolean(process.env.VERCEL || process.env.CI_DEPLOY);
  const value = process.env[name] || (deploying ? "" : fallback);
  if (!value) throw new Error(`部署時必須設定環境變數 ${name}`);
  const url = new URL(value);
  const local = ["localhost", "127.0.0.1"].includes(url.hostname);
  if (url.protocol !== "https:" && !(local && !deploying)) throw new Error(`${name} 必須是 https：${value}`);
  return url.origin;
}

function manifest({ name, frontMan, brand, description, sampleQueries, router, peers, agentTools }) {
  return {
    brand,
    networks: [{ name, front_man: frontMan, hocon: `./${name}.network.json`, description, tags: ["education"], sample_queries: sampleQueries }],
    // byok_router 是官方建置工具的必填欄位。畫面目前沒有輸入金鑰的地方，BYOK 之後才加。
    llm_router: { base_url: `${router}/default/v1`, mock: false, publisher_funded: true, byok_router: "https://api.otari.ai/api/v1" },
    allowed_peers: peers,
    peer_policy: { mode: "closed", deny_origins: [] },
    agent_mcp: { protocol: "nsdeploy-agent-mcp/v1", network: name, front_man: frontMan, available: false, reason: "static" },
    linking: { protocol: "nsdeploy-link/v1", exports: [{ network: name, front_man: frontMan, aliases: [name, frontMan], url: name }], imports: [], link_updates: { mode: "browser-local" } },
    deployment: { mode: "static", self_contained_runtime: true, browser_mock: false, direct_byok: false, direct_mcp_requires_cors: true, public_mcp_facade: false },
    actions: { version: 1, module: agentTools.module, bridge: "./bridge/action-bridge.html", agentTools: agentTools.names },
  };
}

/** 換掉網址、寫 manifest，再用官方工具產生 network.json 與探索檔並檢查。回傳工具的輸出。 */
function buildNetwork(out, source, replacements, options) {
  let hocon = read(source);
  for (const [from, to] of Object.entries(replacements)) hocon = hocon.replaceAll(from, to);
  const file = path.join(out, `${options.name}.hocon`);
  writeFileSync(file, hocon);
  cpSync(path.join(SKILL, "runtime"), path.join(out, "runtime"), { recursive: true });
  // 說明與範例問句只寫在 .hocon，manifest 照抄。
  const metadata = JSON.parse(execFileSync("node", ["--input-type=module", "-e",
    `import { parseHocon } from ${JSON.stringify(path.join(SKILL, "runtime/hocon.js"))}; import { readFileSync } from "node:fs"; console.log(JSON.stringify(parseHocon(readFileSync(process.argv[1], "utf8")).metadata));`, file], { encoding: "utf8" }));
  writeJson(path.join(out, "agent-manifest.json"), manifest({ ...options, description: metadata.description, sampleQueries: metadata.sample_queries }));
  writeJson(path.join(out, "links.json"), { version: 1, networks: { [options.name]: {} } });
  const args = [path.join(SKILL, "scripts/build_network.mjs"), file, "--manifest", path.join(out, "agent-manifest.json"), "--runtime", path.join(out, "runtime")];
  return execFileSync("node", args, { encoding: "utf8" }) + execFileSync("node", [...args, "--check"], { encoding: "utf8" });
}

function copyChat(out) {
  mkdirSync(path.join(out, "agent"), { recursive: true });
  for (const file of ["chat.js", "chat.css", "hypotheses.js", "handoff.js"]) cpSync(path.join(HERE, "shared", file), path.join(out, "agent", file));
}

/** 給教學導師與成長夥伴讀的單元重點，直接取自課程檔，不另外寫一份。 */
function unitSummary() {
  const course = JSON.parse(read(ROOT, "content/courses", `${COURSE}.json`));
  const unit = course.units.find(({ id }) => id === "unit-1");
  const blocks = unit.steps.flatMap((step) => step.blocks);
  const summary = (lang) => ({
    title: unit.title[lang],
    course: course.title[lang],
    summary: unit.summary[lang],
    steps: unit.steps.map((step) => step.title[lang]),
    figures: blocks.filter((b) => b.type === "case").flatMap((b) => b.figures.map((f) => `${f.value} ${f.label[lang]}`)),
    dataNote: blocks.find((b) => b.type === "case").dataNote[lang],
    keyPoints: blocks.filter((b) => b.id === "diagnosis-summary" || b.id === "diagnosis-limit").map((b) => b.body[lang]),
    reviewStatus: course.reviewStatus,
    sources: blocks.filter((b) => b.type === "method-card").flatMap((b) => b.sources.map((s) => s.citation)),
    path: `/${lang}/courses/${course.id}/${unit.id}`,
  });
  return { zh: summary("zh"), en: summary("en") };
}

/**
 * 教學導師的模組推薦表（FIX-25），直接取自旗艦課課程檔的 syllabus：
 * 模組名、時數、「什麼情況推薦」與網址都不另外手抄一份。
 */
function tutorModules(oew) {
  const course = JSON.parse(read(ROOT, "content/courses", "backward-design.json"));
  const titleOf = (unitId) => course.units.find(({ id }) => id === unitId)?.title.zh ?? unitId;
  return course.syllabus.modules
    .filter((mod) => mod.recommendWhen)
    .map(
      (mod) =>
        `- ${mod.unitId.toUpperCase()}「${titleOf(mod.unitId)}」（約 ${mod.hours} 小時）：${mod.recommendWhen.zh}。網址：${oew}/zh/courses/${course.id}/${mod.unitId}`,
    )
    .join("\n");
}

export function build({ publicDir = path.join(ROOT, "public"), callerDir = path.join(ROOT, "dist/demo-caller") } = {}) {
  const oew = origin("OEW_ORIGIN", "http://localhost:3000");
  const caller = origin("CALLER_ORIGIN", "http://127.0.0.1:3001");
  const router = origin("DEFAULT_MODE_URL", "http://127.0.0.1:8787");
  if (oew === caller) throw new Error("示範呼叫端必須和 OEW 放在不同網域");
  const logs = [];

  rmSync(publicDir, { recursive: true, force: true });
  mkdirSync(publicDir, { recursive: true });
  // 品牌圖示來源在 assets/brand（public 整包重建，手放的檔案會被刪掉）。
  cpSync(path.join(ROOT, "assets/brand/logo"), path.join(publicDir, "logo"), { recursive: true });
  cpSync(path.join(ROOT, "assets/brand/manifest.webmanifest"), path.join(publicDir, "manifest.webmanifest"));
  copyChat(publicDir);
  cpSync(path.join(HERE, "oew/site-actions.js"), path.join(publicDir, "agent/site-actions.js"));
  writeJson(path.join(publicDir, "agent/unit-1.json"), unitSummary());
  logs.push(buildNetwork(publicDir, path.join(HERE, "oew/oew_micro_course.hocon"), { OEW_ORIGIN: oew, TUTOR_MODULES: tutorModules(oew) }, {
    name: "oew_micro_course", frontMan: "growth_companion", brand: "Open Educator Web", router, peers: [],
    agentTools: { module: "./agent/site-actions.js", names: ["open_unit"] },
  }));
  // 給外部呼叫端的入口：同一份 network，但 manifest 不列 site action。
  // 只要 manifest 有 actions，參考 runtime 就會先載入 bridge；bridge 壞掉會卡住整個邀請，即使什麼都沒分享。
  const invite = JSON.parse(read(publicDir, "agent-manifest.json"));
  delete invite.actions;
  invite.networks[0].hocon = "../oew_micro_course.network.json";
  mkdirSync(path.join(publicDir, "invite"));
  writeJson(path.join(publicDir, "invite/agent-manifest.json"), invite);
  writeJson(path.join(publicDir, "invite/links.json"), { version: 1, networks: {} });
  // H5P 示範教材（自製內容在 assets/h5p，播放器 frame 取自 h5p-standalone 套件，MIT）。
  cpSync(path.join(ROOT, "assets/h5p"), path.join(publicDir, "h5p"), { recursive: true });
  mkdirSync(path.join(publicDir, "h5p-player/styles"), { recursive: true });
  cpSync(path.join(ROOT, "node_modules/h5p-standalone/dist/frame.bundle.js"), path.join(publicDir, "h5p-player/frame.bundle.js"));
  cpSync(path.join(ROOT, "node_modules/h5p-standalone/dist/styles/h5p.css"), path.join(publicDir, "h5p-player/styles/h5p.css"));

  rmSync(callerDir, { recursive: true, force: true });
  mkdirSync(callerDir, { recursive: true });
  copyChat(callerDir);
  for (const file of ["index.html", "site.js", "site-actions.js", "handoff.js", "cards.js", "strings.js", "_headers"]) cpSync(path.join(HERE, "caller", file), path.join(callerDir, file));
  // inviteUrl 和 teacher_ai 的 OEW_INVITE 是同一個網址：同意前的固定問題由頁面自己問，同意後頁面直接邀請這個 network 一次。
  writeFileSync(path.join(callerDir, "config.js"), `export const config = ${JSON.stringify({ oewOrigin: oew, inviteUrl: `${oew}/invite/oew_micro_course` })};\n`);
  logs.push(buildNetwork(callerDir, path.join(HERE, "caller/teacher_ai.hocon"), { OEW_INVITE: `${oew}/invite/oew_micro_course` }, {
    name: "teacher_ai", frontMan: "teacher_ai", brand: "示範：老師自己的 AI", router, peers: [oew],
    agentTools: { module: "./site-actions.js", names: ["open_oew_page"] },
  }));
  return logs.join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(build());
