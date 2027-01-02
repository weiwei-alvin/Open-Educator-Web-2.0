import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/course/legacy-redirects";

const nextConfig: NextConfig = {
  ...(process.env.OEW_STATIC_EXPORT === "1" ? { output: "export" as const, trailingSlash: true } : {}),
  // AGENTS.md is the team's own rulebook; `next dev` must not write into it.
  agentRules: false,
  // Public agent files, readable by other sites (Open Agentic Web profile §3.2).
  async headers() {
    const open = [{ key: "Access-Control-Allow-Origin", value: "*" }];
    return [
      ...[
        "/agent-manifest.json",
        "/links.json",
        "/agent-mcp.json",
        "/oew_micro_course.network.json",
        "/invite/:file*",
        "/.well-known/:file(nsdeploy.*)",
      ].map((source) => ({ source, headers: open })),
      {
        source: "/runtime/sandbox-worker.js",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // OPT-02: root follows the browser language (Cloudflare: functions/index.js).
      {
        source: "/",
        destination: "/en",
        permanent: false,
        has: [{ type: "header", key: "accept-language", value: "^en(?:[-,;].*)?$" }],
      },
      { source: "/", destination: "/zh", permanent: false },
      ...legacyRedirects,
    ];
  },
  experimental: {
    // The root layout lives under [locale], so unmatched URLs need their own document.
    globalNotFound: true,
    agentUpgrade: false,
  },
};

export default nextConfig;
