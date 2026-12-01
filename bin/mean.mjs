#!/usr/bin/env node
// The real external interface for this non-UI fixture: a CLI wrapper
// around src/mean.js. Acceptance tests spawn THIS as a subprocess — they never
// import src/mean.js directly (see tests/acceptance/mean.test.js and
// paths.appSource in alistair.config.json).
import { computeMean } from "../src/mean.js";

// `--round` prints the mean to two decimals (scenario mean.round).
const args = process.argv.slice(2);
const round = args.includes("--round");
const numbers = args.filter((a) => a !== "--round").map(Number);
try {
  const mean = computeMean(numbers);
  console.log(round ? mean.toFixed(2) : mean);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
