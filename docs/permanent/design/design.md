# Design System — sample-project

**UI:** none

## Principles

- Plain output over decoration; correctness is the feature.
- Fail loudly: bad input is rejected with a clear error, never a silent default.

## Foundations

- **Interface:** command-line / library (no UI surface).
- **Errors:** throw `Error` with a message naming the offending input.

## Voice & content

- Error messages are lowercase, specific, and name the constraint
  (e.g. "computeMean requires a non-empty array").

## Accessibility

- N/A (non-UI project). UI projects would add contrast/focus/target rules here.

## Testability Contract

- **No UI, no data-testid/route map** (see Accessibility).
- **External interface:** `bin/mean.mjs`, invoked as `node bin/mean.mjs [--round] <numbers...>`.
  Prints the mean (to two decimals with `--round`) to stdout and exits 0 on valid input; prints the error to
  stderr and exits 1 on invalid input (empty or non-array). Acceptance tests
  drive exactly this — see ADR-0002.
