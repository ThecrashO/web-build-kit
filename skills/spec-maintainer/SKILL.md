---
name: spec-maintainer
description: Keep PROJECT_SPEC.md in sync with the code. Use after a feature is merged, after an intentional change from the plan, when the human says "update the spec", or at the start of a session when the spec may be stale. Fits a cheaper, faster model or a background subagent.
---

# Spec maintainer

The spec is the memory every new session starts from. A stale spec misleads every agent after it.

## Steps

1. Read `PROJECT_SPEC.md` and its `Last synced with code` commit.
2. See what changed since then: `git log --oneline <commit>..HEAD` and `git diff <commit>..HEAD --stat`, then
   read the relevant diffs.
3. Compare the code with each spec section: roles and permissions, functional requirements, data model
   (`supabase/migrations/`), server actions, pages, workflows, outside services, environment variables.
4. For each difference, decide:
   - **Intentional change or new feature:** update the spec to match the code.
   - **Looks like a bug** (the code breaks a requirement that still makes sense): do not change the spec.
     Report it.
   - **Unclear:** ask the human.
5. Edit with care:
   - Keep the existing structure, numbering (FR-n) and writing style. Add; don't rewrite.
   - Describe what exists, not plans or guesses.
   - Record behavior changes and architecture decisions in the Decision log with the date and reason.
6. Update `Last synced with code` to the current commit and date.
7. If `PROJECT_SPEC.html` exists, regenerate it from the Markdown.
8. Report in a few lines: sections updated, possible bugs found, questions.
