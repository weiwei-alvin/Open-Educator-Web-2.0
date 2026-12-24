import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AGENTS.md is the team's own rulebook; `next dev` must not write into it.
  agentRules: false,
  async redirects() {
    return [{ source: "/", destination: "/zh", permanent: false }];
  },
  experimental: {
    // The root layout lives under [locale], so unmatched URLs need their own document.
    globalNotFound: true,
    agentUpgrade: false,
  },
};

export default nextConfig;
