---
name: test-changes
description: Write and run a small set of high-value tests for the code just changed. Use after writing or fixing code, or when the human says "test this", "add tests", or asks to prove a bug is fixed (for example a race condition or permission hole).
---

# Test the changes

Few tests that matter beat many that don't.

## What to test

- Business rules and calculations
- Server Actions and APIs: valid input, invalid input, wrong user, logged out
- Permissions and RLS: a user cannot read or change someone else's data
- Edge cases: empty, maximum, duplicate, concurrent requests (capacity, stock, double submit)
- **Bug fixes:** first write a test that fails because of the bug, then fix the code until it passes.

Skip trivial getters, framework code, and markup that has no logic.

## How

- Test behavior (inputs and outcomes), not internal details.
- Extend existing test files and helpers before creating new ones; no duplicate tests.
- Keep tests fast; mock outside services (email, payments), not your own code.
- Run only what is relevant: `npx vitest run <path>`. Run `npm run test:e2e` only when a main user flow
  changed.

## Never

- Change, skip or delete a failing test, or loosen its assertion, to make it pass. If a test is wrong, explain
  why and ask before changing it.
- Write tests only to raise coverage numbers.

## Report

What was tested, the result, and for each failure a one-line explanation and the likely cause.
