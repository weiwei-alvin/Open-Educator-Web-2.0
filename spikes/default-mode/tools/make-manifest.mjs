// 產生兩個測試網站的 agent-manifest.json。Worker 網址與網域在這裡代入。
import { writeFileSync } from "node:fs";
export function writeManifests(root, { worker, oew, caller }) {
  const make = (name, front, brand, extra) => ({
    brand,
    networks: [{ name, front_man: front, hocon: `./${name}.network.json`, description: `${brand}（spike 測試用）`, tags: ["spike"], sample_queries: ["take 和 cost 學生一直搞混"] }],
    llm_router: { base_url: `${worker}/default/v1`, mock: false, publisher_funded: true, byok_router: "https://api.otari.ai/api/v1" },
    peer_policy: { mode: "closed", deny_origins: [] },
    agent_mcp: { protocol: "nsdeploy-agent-mcp/v1", network: name, front_man: front, available: false, reason: "static" },
    linking: { protocol: "nsdeploy-link/v1", exports: [{ network: name, front_man: front, aliases: [name], url: name }], imports: [], link_updates: { mode: "browser-local" } },
    deployment: { mode: "static", self_contained_runtime: true, browser_mock: false, direct_byok: false, direct_mcp_requires_cors: true, public_mcp_facade: false },
    ...extra,
  });
  const save = (site, m) => writeFileSync(`${root}/${site}/agent-manifest.json`, JSON.stringify(m, null, 2) + "\n");
  save("oew", make("oew_spike", "growth_companion", "OEW 微課程（測試）", {
    allowed_peers: [], actions: { version: 1, module: "./site-actions.js", bridge: "./bridge/action-bridge.html", agentTools: ["get_story"] } }));
  save("caller", make("teacher_ai", "teacher_ai", "示範呼叫端（測試）", {
    allowed_peers: [oew], actions: { version: 1, module: "./site-actions.js", bridge: "./bridge/action-bridge.html", agentTools: ["save_next_step"] } }));
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const [worker, oew, caller] = process.argv.slice(2);
  writeManifests(new URL("../sites", import.meta.url).pathname, { worker, oew, caller });
}
