import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
// @ts-expect-error plain JS shared with the Pages Function
import { localeFromAcceptLanguage } from "../lib/root-locale.js";
import { home as en } from "../messages/en/home.ts";
import { home as zh } from "../messages/zh/home.ts";

test("OPT-02: root locale follows Accept-Language, zh fallback", () => {
  assert.equal(localeFromAcceptLanguage("en-US,en;q=0.9"), "en");
  assert.equal(localeFromAcceptLanguage("zh-TW,zh;q=0.9,en;q=0.8"), "zh");
  assert.equal(localeFromAcceptLanguage("fr-FR,en;q=0.8,zh;q=0.5"), "en");
  assert.equal(localeFromAcceptLanguage("en;q=0.5,zh-TW;q=0.9"), "zh");
  assert.equal(localeFromAcceptLanguage("ja"), "zh");
  assert.equal(localeFromAcceptLanguage(""), "zh");
  assert.equal(localeFromAcceptLanguage(null), "zh");
  assert.equal(localeFromAcceptLanguage("en;q=0,zh;q=0.5"), "zh");
});

test("OPT-02: root redirect wired on Cloudflare and Vercel, no hard /zh", () => {
  const fn = readFileSync(new URL("../functions/index.js", import.meta.url), "utf8");
  assert.match(fn, /localeFromAcceptLanguage/);
  assert.match(fn, /status: 302/);
  const build = readFileSync(new URL("../scripts/build-cloudflare.mjs", import.meta.url), "utf8");
  assert.doesNotMatch(build, /"\/ \/zh 302"/);
  const config = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.match(config, /accept-language/);
  assert.match(config, /destination: "\/en"/);
});

test("OPT-02: home page has a direct micro-course entry in both languages", () => {
  assert.equal(en.directEntry, "Check my assessment");
  assert.ok(zh.directEntry.length > 0);
  const page = readFileSync(new URL("../app/[locale]/page.tsx", import.meta.url), "utf8");
  assert.match(page, /home\.directEntry/);
  assert.match(page, /\/micro-course/);
});
