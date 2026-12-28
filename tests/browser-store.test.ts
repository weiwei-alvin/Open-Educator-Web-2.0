import assert from "node:assert/strict";
import { test } from "node:test";
import { exportRecords, isUnsaved, read, write } from "../lib/browser-store.ts";

// Node has no IndexedDB or localStorage: the store must degrade to
// this-visit memory and say so, never throw.
test("browser store degrades without IndexedDB and keeps values for the visit", async () => {
  assert.equal(read("oew:test:missing"), null);
  write("oew:test:one", "value");
  assert.equal(read("oew:test:one"), "value");
  assert.equal(isUnsaved("oew:test:one"), true);
  write("oew:test:one", null);
  assert.equal(read("oew:test:one"), null);
  const exported = await exportRecords();
  assert.equal("oew:test:one" in exported, false);
});
