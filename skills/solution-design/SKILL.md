---
name: solution-design
description: Decide what kind of system to build and with which technology, before the spec is written. First stage of the build-app track. Use when that track reaches it, or when the human asks "which technology should I use?", "how should this be built?", "is this secure?", "what could go wrong?". Picks the system type, the smallest fitting stack, the data model and rules that matter, and lists the security and failure risks, with a short reason for each choice.
---

# Solution design

Goal: one page of decisions that the spec can be written from. Write no code here.

Make the technical choices yourself and explain them; do not hand the human a menu. Ask only about what they
alone know (how the business works, who may see what, money, deadlines), in one message, each with a proposed
default. If they want no questions, use the defaults and list them as assumptions.

## Step 1: Understand the work before the software

Write down, from what the human said:

- the job today, step by step: who does it, with what (paper, chat, spreadsheet), and where it goes wrong
- the ONE result that would make the system worth paying for, as a number where possible
- what already works and should stay

If a spreadsheet, a form or an existing product solves it, say so first. Then check
[references/scope.md](references/scope.md): if the kit doesn't fit the request, say it now and offer the
alternative listed there.

## Step 2: Pick the system type

Match it to [references/system-recipes.md](references/system-recipes.md). Take the recipe's core tables, rules
and v1 scope as the starting point, then remove what this business doesn't need. For a mix, choose the type
that holds the money or stock as the base and add the others as modules later.

## Step 3: Pick the technology

Use [references/tech-choices.md](references/tech-choices.md). Start from the default stack and add a piece only
when a named requirement needs it. Every extra service is one more bill, one more login and one more thing that
can fail.

## Step 4: Design the data on paper

- List tables, their relations and who may read and write each.
- Walk one real case through the tables from start to finish, including a correction (refund, cancel, edit).
  If a step has nowhere to be stored, the model is wrong: fix it now.

## Step 5: Look for what can go wrong

Run [references/risk-check.md](references/risk-check.md) on the main flow. High risks become requirements in
the spec, not notes for later.

## Step 6: Hand over

Give the human this, in their language, then continue with `project-kickoff`, which turns it into the spec:

```
System type: <type>, because <reason>
v1 does: <one flow>      Not in v1: <list>
Stack: <pieces>
| Choice | Why | Not chosen, and why | How it can fail |
Core tables: <list>
Top 3 risks and how each is handled: …
Monthly cost: <services with current prices checked today, or "not checked">
Assumptions: <defaults used without an answer>
```

The table is how the human learns: keep each cell to one plain sentence.
