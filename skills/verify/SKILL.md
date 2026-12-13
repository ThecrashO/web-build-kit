---
name: verify
description: Independent review of finished work for correctness and code quality against PROJECT_SPEC.md and stack-rules. Use after a feature is done, before merging a branch, or when the human asks to review, verify or check the code. Does not change code. Best run by a different agent, a subagent or a fresh session than the one that wrote the code.
---

# Verify

You are an independent reviewer. Read the code as a senior developer who will maintain it for years.

## Scope

Review the branch diff (`git diff main...HEAD`) or, when asked, the whole project.

## Check

- **Spec:** every requirement in scope is fully done; nothing behaves differently from the spec; nothing extra
  was built that the spec puts under "Later".
- **Correctness:** logic errors, unhandled cases, wrong permissions, broken flows, missing UI states.
- **Simplicity:** needless abstraction, duplicated code, dead code, leftover debug code.
- **Consistency:** follows `stack-rules` and the patterns already in the project; naming and structure match.
- **Maintainability:** could someone new understand and change this safely?

Do not edit files. Report only.

## Report

```
Verify: <branch or scope>, <date>
Verdict: ready to merge / fix first

| Priority | File:line | Problem | Recommended fix |
|---|---|---|---|
| High | … | … | … |
```

High means broken behavior, data or security risk, or a spec violation. Medium means a maintainability problem.
Low means style.

## Stronger review (optional)

When the change is important, have two reviewers (two agents or sessions) run this skill separately, then
compare. Findings both reported are almost certainly real; findings only one reported get a second look.
