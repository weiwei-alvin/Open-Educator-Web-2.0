// OPT-02: root "/" goes to the visitor's language home page.
// Cloudflare Pages Function for the exact root route only; every other
// path is static. The Vercel backup mirrors this in next.config.ts.
import { localeFromAcceptLanguage } from "../lib/root-locale.js";

export function onRequest(context) {
  const { request } = context;
  const locale = localeFromAcceptLanguage(request.headers.get("accept-language"));
  const url = new URL(request.url);
  url.pathname = `/${locale}/`;
  url.search = "";
  return new Response(null, {
    status: 302,
    headers: {
      Location: url.toString(),
      Vary: "Accept-Language",
      "Cache-Control": "no-store",
    },
  });
}
