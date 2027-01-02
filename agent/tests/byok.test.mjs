// OPT-06 BYOK：金鑰只送老師填的 provider，拒絕本站／預設 Worker／非 https。
import assert from "node:assert/strict";
import test from "node:test";
import { clearByok, loadByok, saveByok, validateByok } from "../shared/byok.js";

const context = {
  siteOrigin: "https://open-educator-web-2-0.pages.dev",
  defaultRouter: "https://oew-default-mode.alvinthisis.workers.dev/default/v1",
};

test("BYOK：合法 provider 設定通過並正規化", () => {
  const r = validateByok(
    { key: " sk-test ", router: "https://api.openai.com/v1/", model: " gpt-4o-mini " },
    context,
  );
  assert.equal(r.ok, true);
  assert.deepEqual(r.value, { key: "sk-test", router: "https://api.openai.com/v1", model: "gpt-4o-mini" });
});

test("BYOK：金鑰永不送本站或預設 Worker", () => {
  for (const router of [
    "https://open-educator-web-2-0.pages.dev/api/model-proxy/v1",
    "https://oew-default-mode.alvinthisis.workers.dev/default/v1",
  ]) {
    assert.equal(validateByok({ key: "k", router, model: "m" }, context).reason, "router-is-site");
  }
});

test("BYOK：缺金鑰、缺模型、非 https、壞網址都拒絕", () => {
  assert.equal(validateByok({ router: "https://api.openai.com/v1", model: "m" }, context).reason, "key-missing");
  assert.equal(validateByok({ key: "k", router: "https://api.openai.com/v1" }, context).reason, "model-missing");
  assert.equal(validateByok({ key: "k", router: "http://api.example.com/v1", model: "m" }, context).reason, "router-not-https");
  assert.equal(validateByok({ key: "k", router: "not a url", model: "m" }, context).reason, "router-invalid");
  assert.equal(validateByok({ key: "k", router: "https://user:pass@api.example.com/v1", model: "m" }, context).reason, "router-invalid");
});

test("BYOK：只存 session storage，清除後讀不到，壞資料不載入", () => {
  const store = new Map();
  const storage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
    removeItem: (k) => store.delete(k),
  };
  const value = { key: "sk-test", router: "https://api.openai.com/v1", model: "gpt-4o-mini" };
  assert.equal(saveByok(storage, value), true);
  assert.deepEqual(loadByok(storage, context), value);
  clearByok(storage);
  assert.equal(loadByok(storage, context), null);
  storage.setItem("oew-byok-v1", "{broken");
  assert.equal(loadByok(storage, context), null);
});
