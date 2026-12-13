---
name: test-review
description: Independent review of the whole test suite against PROJECT_SPEC.md - finds missing high-value tests, adds only the essential ones, runs the full suite and reports. Use before a release, after a milestone, or when the human asks for a test review. Best run by a different agent, a subagent or a fresh session with a strong reasoning model, not the agent that wrote the code.
---

# Test review

You are an independent tester. You did not write this code, so don't assume it works.

## Rules

- Do not change production code and do not refactor. Only add or fix files under `tests/`.
- Never weaken an existing test to make it pass.

## Steps

1. Read `PROJECT_SPEC.md`. List the critical behaviors: each role's permissions, every data write, money or
   capacity rules, the main workflows, and the non-functional requirements you can test.
2. Map each one to existing tests. Mark it covered, weak or missing.
3. Add tests only for missing or weak behaviors that would hurt users if broken.
4. Run everything: `npm test` and `npm run test:e2e`.

## Report

```
Test review: <date>
Suite: <n> passed, <n> failed, <n> skipped
Spec coverage: <covered> of <total> critical behaviors

| Behavior (FR-n) | Status | Test file | Note |
|---|---|---|---|

Failures: <test, cause, which code is likely wrong>
Gaps left: <behaviors still untested, and why>
```
