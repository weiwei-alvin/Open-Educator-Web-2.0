import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

/** Proper names that stay in English on Chinese pages. */
const properNames = /Open Agentic Web|Open Educator Web|Open Stack|Cloudflare Workers AI|Cloudflare Worker|Llama|Ollama Cloud|TBCL|TOCFL|\bAI\b/g;

function strings(value: unknown, path: string): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  return Object.entries(value as object).flatMap(([key, item]) => strings(item, `${path}.${key}`));
}

async function load(locale: string) {
  const root = new URL(`../messages/${locale}/`, import.meta.url);
  const files = readdirSync(root).filter((file) => file !== "index.ts");
  const modules = await Promise.all(files.map((file) => import(new URL(file, root).href)));
  return modules.flatMap((module) => strings({ ...module }, locale));
}

const zh = await load("zh");
const en = await load("en");

test("Chinese text contains no English beyond proper names", () => {
  assert.ok(zh.length > 0);
  // Single letters are allowed: role codes such as A01. {name} slots are filled in before anyone reads them.
  assert.deepEqual(zh.filter(([, text]) => /[A-Za-z]{2,}/.test(text.replace(properNames, "").replace(/\{\w+\}/g, ""))), []);
});

test("course Chinese may carry English teaching examples, never placeholders", () => {
  // Whitelist: course content (content/courses/*.json) teaches English, so its
  // Chinese text legitimately contains English terms and example sentences.
  // The strict no-English rule above still applies to UI strings in messages/.
  const root = new URL("../content/courses/", import.meta.url);
  const courseZh = readdirSync(root)
    .filter((file) => file.endsWith(".json"))
    .flatMap((file) => strings(JSON.parse(readFileSync(new URL(file, root), "utf8")), file))
    .filter(([path]) => path.endsWith(".zh"));
  assert.ok(courseZh.length > 0);
  // The whitelist is real: restored teaching examples contain English.
  assert.ok(courseZh.some(([, text]) => /[A-Za-z]{2,}/.test(text)));
  // But a hole left as "see the English version" is never acceptable.
  assert.deepEqual(courseZh.filter(([, text]) => /見英文版|英文例句見|英文詞見/.test(text)), []);
});

test("English text contains no Chinese", () => {
  assert.deepEqual(en.filter(([, text]) => /[\u3000-\u9fff\uff00-\uffef]/.test(text)), []);
});

test("every Chinese string has an English translation", () => {
  const translated = new Set(en.filter(([, text]) => text.trim()).map(([path]) => path.slice(3)));
  assert.deepEqual(zh.map(([path]) => path.slice(3)).filter((path) => !translated.has(path)), []);
});
