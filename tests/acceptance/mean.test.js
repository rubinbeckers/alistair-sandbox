import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

// Acceptance tests: drive the real external interface — the CLI at
// bin/mean.mjs, as a subprocess — never src/mean.js directly. The scenario
// marker [scn:<slug>] lives HERE, not in the unit tests under test/, and
// check-acceptance-isolation.mjs verifies this file imports no app source.
const CLI = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "bin", "mean.mjs");

test("mean CLI prints the average of a non-empty list [scn:mean.compute]", () => {
  const out = execFileSync("node", [CLI, "2", "4", "6"], { encoding: "utf8" });
  assert.equal(out.trim(), "4");
});

test("mean CLI rejects an empty list [scn:mean.reject-empty]", () => {
  assert.throws(() => execFileSync("node", [CLI], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }));
});

test("mean CLI rounds the mean to two decimals [scn:mean.round]", () => {
  const out = execFileSync("node", [CLI, "--round", "1", "2"], { encoding: "utf8" });
  assert.equal(out.trim(), "1.50");
});
