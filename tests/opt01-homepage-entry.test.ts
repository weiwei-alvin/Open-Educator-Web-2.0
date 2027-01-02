// OPT-01：首頁有可見輸入框＋送出鈕（data-agent-check），送出即同意文案明示，
// 對話在首頁內跑，不跳頁才送模型。
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { home as homeZh } from "../messages/zh/home.ts";
import { home as homeEn } from "../messages/en/home.ts";
import { microCourse as microZh } from "../messages/zh/micro-course.ts";
import { microCourse as microEn } from "../messages/en/micro-course.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("OPT-01：首頁掛微課程對話與 manifest，輸入框送出標記在 chat.js", () => {
  const page = read("../app/[locale]/page.tsx");
  assert.match(page, /BottleneckForm/);
  assert.match(page, /rel="agent-manifest"/);
  assert.match(page, /\/agent\/chat\.css/);
  const form = read("../components/BottleneckForm.tsx");
  assert.match(form, /MicroCourseChat/);
  assert.doesNotMatch(form, /router\.push/);
  const chat = read("../agent/shared/chat.js");
  assert.match(chat, /dataset\.agentCheck = "input"/);
  assert.match(chat, /dataset\.agentCheck = "send"/);
});

test("OPT-01：送出即同意文案中英明示，選定後續走文案齊全", () => {
  assert.match(microZh.chat.disclosure, /送出即送給 AI/);
  assert.match(microEn.chat.disclosure, /Sending sends it to the AI/);
  for (const home of [homeZh, homeEn]) {
    assert.ok(home.bottleneck.chosen.length > 0);
    assert.ok(home.bottleneck.scripted.length > 0);
    assert.ok(home.bottleneck.continue.length > 0);
  }
  assert.doesNotMatch(JSON.stringify(homeEn.bottleneck), /[\u3400-\u9fff]/);
});

test("OPT-06：BYOK 文案明示金鑰不經本站伺服器，中英同步", () => {
  assert.match(microZh.chat.byok.note, /不經過本站伺服器/);
  assert.match(microEn.chat.byok.note, /never through this site's server/);
  assert.ok(microZh.chat.byok.errors["router-is-site"].length > 0);
  assert.ok(microEn.chat.byok.errors["router-is-site"].length > 0);
});
