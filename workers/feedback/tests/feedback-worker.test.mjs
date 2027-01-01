import assert from "node:assert/strict";
import test from "node:test";
import worker from "../src/index.js";

function fakeEnv() {
  const store = new Map();
  return {
    EXPORT_TOKEN: "test-token",
    FEEDBACK_SECRET: "s3cret",
    FEEDBACK_KV: {
      async put(k, v, opts) { store.set(k, v); (this.opts ??= {})[k] = opts; },
      async get(k) { return store.get(k) ?? null; },
      async list() {
        return { keys: [...store.keys()].map((name) => ({ name })), list_complete: true };
      },
    },
    store,
  };
}

const post = (body, extra = {}) => new Request("https://x/", {
  method: "POST", headers: { "content-type": "application/json", "x-oew-feedback-secret": "s3cret", ...extra }, body: JSON.stringify(body),
});

test("POST stores feedback, export returns it with token", async () => {
  const env = fakeEnv();
  const res = await worker.fetch(post({ unclear: "這裡停了一下", locale: "zh" }), env);
  assert.equal(res.status, 201);
  const exp = await worker.fetch(new Request("https://x/export", {
    headers: { authorization: "Bearer test-token" },
  }), env);
  const data = await exp.json();
  assert.equal(data.count, 1);
  assert.equal(data.feedback[0].unclear, "這裡停了一下");
});

test("export without token is 401", async () => {
  const res = await worker.fetch(new Request("https://x/export"), fakeEnv());
  assert.equal(res.status, 401);
});

test("empty feedback is rejected", async () => {
  const res = await worker.fetch(post({ unclear: "  " }), fakeEnv());
  assert.equal(res.status, 400);
});

test("POST without or with wrong secret is 401, nothing stored", async () => {
  const env = fakeEnv();
  for (const headers of [{}, { "x-oew-feedback-secret": "nope" }]) {
    const res = await worker.fetch(new Request("https://x/", {
      method: "POST", headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify({ unclear: "x" }),
    }), env);
    assert.equal(res.status, 401);
  }
  assert.equal(env.store.size, 0);
});

test("POST with secret unset is 503", async () => {
  const env = fakeEnv(); delete env.FEEDBACK_SECRET;
  assert.equal((await worker.fetch(post({ unclear: "x" }), env)).status, 503);
});

test("oversized body is 413", async () => {
  const res = await worker.fetch(post({ unclear: "a".repeat(2000), unnatural: "b".repeat(2000), stay: "c".repeat(2000), subject: "d".repeat(100), contact: "e".repeat(200), pad: "f".repeat(9000) }), fakeEnv());
  assert.equal(res.status, 413);
});

test("per-client limit blocks the 6th but not another client", async () => {
  const env = fakeEnv();
  const a = "a".repeat(64), b = "b".repeat(64);
  for (let i = 0; i < 5; i++) assert.equal((await worker.fetch(post({ unclear: "x" }, { "x-oew-client": a }), env)).status, 201);
  assert.equal((await worker.fetch(post({ unclear: "x" }, { "x-oew-client": a }), env)).status, 429);
  assert.equal((await worker.fetch(post({ unclear: "x" }, { "x-oew-client": b }), env)).status, 201);
});

test("feedback has retention TTL and export skips counters", async () => {
  const env = fakeEnv();
  await worker.fetch(post({ unclear: "x" }, { "x-oew-client": "a".repeat(64) }), env);
  const id = [...env.store.keys()].find((k) => !k.startsWith("rl:"));
  assert.ok(env.FEEDBACK_KV.opts[id].expirationTtl > 0);
  const exp = await worker.fetch(new Request("https://x/export", { headers: { authorization: "Bearer test-token" } }), env);
  assert.equal((await exp.json()).count, 1);
});
