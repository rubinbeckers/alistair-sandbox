import { test } from "node:test";
import assert from "node:assert/strict";
import { computeMean } from "../src/mean.js";

// Unit tests (implementer-owned, TDD): internal correctness of computeMean.
// The [scn:<slug>] scenario markers live in tests/acceptance/ — a
// unit test importing src/ directly is exactly what must NOT satisfy the
// @scn: mapping (see scripts/scenario-map-check.mjs). This file covers cases
// the acceptance suite doesn't need to: e.g. non-array input.

test("computeMean averages a non-empty list", () => {
  assert.equal(computeMean([2, 4, 6]), 4);
});

test("computeMean rejects an empty list", () => {
  assert.throws(() => computeMean([]), /non-empty/);
});

test("computeMean rejects non-array input", () => {
  assert.throws(() => computeMean("not an array"), /non-empty/);
});
