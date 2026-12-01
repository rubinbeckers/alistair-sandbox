# ADR 0002: Acceptance suite drives the CLI as a subprocess

- **Status:** Accepted
- **Date:** 2026-08-25
- **Deciders:** fixture

## Context

This project is non-UI (a library + CLI wrapper). Acceptance tests drive the
real external boundary rather than importing the implementation. There was no external boundary to drive before
this ADR — `src/mean.js` was only ever called in-process.

## Decision

Add `bin/mean.mjs`, a minimal CLI wrapper around `computeMean`. Acceptance
tests under `tests/acceptance/` spawn it as a subprocess (`node bin/mean.mjs
...`) and assert on stdout/exit code — never importing `src/`. The acceptance
command reuses the same `node --test` runner as unit tests
(`commands.acceptanceTest`), scoped to `tests/acceptance/*.test.js`; what makes
these acceptance tests is the directory and the subprocess boundary, not
different tooling: a non-UI project can reuse its unit-test runner.

## Consequences

`paths.acceptanceTests` = `tests/acceptance`, `paths.appSource` = `src` in
`alistair.config.json`. `scripts/check-acceptance-isolation.mjs` verifies
`tests/acceptance/mean.test.js` imports nothing under `src/`. The `[scn:...]`
markers move from `test/mean.test.js` (ADR-0001) to here.

## Scenarios

@scn:mean.compute, @scn:mean.reject-empty
