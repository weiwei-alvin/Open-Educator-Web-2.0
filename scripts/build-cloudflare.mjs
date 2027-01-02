// Cloudflare Pages build: static export. app/api is Vercel-only (feedback
// is a Pages Function in functions/api on Cloudflare), so it is moved
// aside for the export and always restored, even on failure.
import { execSync } from "node:child_process";
import { existsSync, renameSync } from "node:fs";

const api = "app/api";
const aside = ".api-vercel-only";
if (existsSync(api)) renameSync(api, aside);
try {
  execSync("npm run check:content && npm run build:agent && npx next build", {
    stdio: "inherit",
    env: { ...process.env, OEW_STATIC_EXPORT: "1" },
  });
} finally {
  if (existsSync(aside)) renameSync(aside, api);
}

// Pages equivalents of next.config headers()/redirects() (ignored by export).
import { writeFileSync } from "node:fs";
// Root "/" is handled by functions/index.js (Accept-Language, OPT-02).
const redirects = [];
for (const loc of ["zh", "en"]) {
  redirects.push(`/${loc}/academy/backward-design /${loc}/courses/backward-design/syllabus 308`);
  for (let m = 0; m <= 8; m++) {
    redirects.push(`/${loc}/academy/backward-design/m${m} /${loc}/courses/backward-design/m${m} 308`);
  }
}
writeFileSync("out/_redirects", redirects.join("\n") + "\n");
writeFileSync("out/_headers", [
  ...["/agent-manifest.json", "/links.json", "/agent-mcp.json",
      "/oew_micro_course.network.json", "/invite/*", "/.well-known/nsdeploy*"]
    .map((p) => `${p}\n  Access-Control-Allow-Origin: *`),
  "/runtime/sandbox-worker.js\n  Content-Security-Policy: default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'",
].join("\n") + "\n");
