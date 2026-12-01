# ADR 0001: Use the built-in node:test runner

- **Status:** Accepted
- **Date:** 2026-08-19
- **Deciders:** fixture

## Context

The sample project needs a zero-dependency test runner so the harness fixture
stays dependency-free and portable.

## Decision

We will use the built-in `node:test` runner with the TAP reporter.

## Consequences

No external test dependency. Per ADR-0002, the `[scn:...]` markers
the scenario-mapping checker relies on live only in `tests/acceptance/` test
names — unit test names under `test/` no longer carry them.

## Scenarios

@scn:mean.compute, @scn:mean.reject-empty
