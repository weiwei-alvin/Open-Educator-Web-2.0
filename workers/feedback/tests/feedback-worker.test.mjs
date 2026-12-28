import assert from "node:assert/strict";
import test from "node:test";
import worker from "../src/index.js";

function fakeEnv() {
  const store = new Map();
  return {
    EXPORT_TOKEN: "test-token",
    FEEDBACK_KV: {
      async put(k, v) { store.set(k, v); },
      async get(k) { return store.get(k) ?? null; },
      async list() {
        return { keys: [...store.keys()].map((name) => ({ name })), list_complete: true };
      },
    },
    store,
  };
}

const post = (body) => new Request("https://x/", {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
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
