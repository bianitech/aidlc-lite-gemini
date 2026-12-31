# Skill Usage Guide

[← README](../../README.md) | [Document Types](documents.md)

## Table of contents

- [1. General rules](#1-general-rules)
- [2. Steering](#2-steering)
- [3. New features](#3-new-features)
- [4. Bug fixes, change requests, and small features](#4-bug-fixes-change-requests-and-small-features)
- [5. Test cases](#5-test-cases)
- [6. Review](#6-review)
- [7. Perspective](#7-perspective)
- [8. Retro](#8-retro)

## 1. General rules

- Gemini pauses after every step to wait for your approval. If you are not happy with a draft, do not approve the next step — tell Gemini what to fix first.
- Every document for a feature lives in one spec folder. If you omit the spec name, Gemini finds the matching folder or creates a new one and tells you what it chose. The only exception is running review in a repo with no spec folder yet, where Gemini asks where to save the report.
- Each spec has one `requirements.md`, `design.md`, and `tasks.md`. Anything large enough to implement independently deserves its own spec.
- Existing docs (SRS, BD, BRD, wireframes) can be placed in the spec folder or passed directly to Gemini as input.

## 2. Steering

Run this once when setting up the plugin, and again whenever the project's stack or architecture changes:

```text
Use the spec-dev skill: create steering for this project
Use the spec-dev skill: update tech.md: switch from Jest to Vitest
```

Gemini inspects your codebase and README, then drafts `product.md` → `tech.md` → `structure.md`, pausing for approval after each file. If the repo has no code yet, describe the product, user roles (actors), and tech stack right in your prompt.

## 3. New features

Start a new feature by creating its spec:

```text
Use the spec-dev skill: create spec for article management
```

Gemini drafts `requirements.md` → `design.md` → `tasks.md`, **pausing at each step for your confirmation**. Once approved, run:

```text
Use the spec-dev skill: implement tasks for article-management
```

Gemini implements tasks in the order listed in `tasks.md`, checks off `[x]` as each finishes, and runs checks until everything passes.

When editing an existing spec: Gemini edits in place and preserves requirement numbers. Affected downstream files move back to `draft` for re-approval, and affected completed tasks are unchecked.

## 4. Bug fixes, change requests, and small features

For smaller work, just describe it directly:

```text
fix bug: saving an article fails when the title contains an emoji
small CR: add a copy article link button
```

Gemini drafts a single file (`fixbug_{bug}.md`, `cr_{cr}.md`, or `plan_{plan}.md`) inside the spec folder and waits for approval before editing code. If the actual scope turns out larger than expected, Gemini suggests switching to the full flow in section 3.

For trivial edits (copy tweak or single config line; at most 2 files, ~20 lines, no DB, API, or business flow changes), Gemini edits directly without creating a file. To see the exact criteria for direct edits, read [light-change.md](../../shared/light-change.md).

## 5. Test cases

Use this skill to create and update manual test cases for testers:

```text
Use the testcase skill: write test cases for article-management
Use the testcase skill: update test cases for article-management: question 2 has been answered
Use the testcase skill: export test cases for article-management to Excel
```

- Gemini reads every requirement source you provide along with existing files in the spec folder. Attaching mockups helps catch extra UI test cases.
- Gemini decides whether to keep everything in one file or split by functional area and lets you know.
- If `docs/templates/testcase.xlsx` exists, Excel export uses that template.
- After a bug fix, prompt: "add test cases for the bug we just fixed".

## 6. Review

Run review in a **fresh chat session**, since the session that wrote the code easily overlooks its own mistakes:

```text
Use the review skill: review the code I just wrote for article-management
re-review           # run after fixing issues from the report
```

- The report has 3 sections: Code Review, Domain Review, and Architecture Review (to see what each section is for and who handles it, check [Document Types — section 6](documents.md#6-review-report)).
- Impact analysis is off by default; set `review_impact_analysis: true` in `aidlc.config.yml` to enable it on every review.

## 7. Perspective

Perspectives hold team-specific notes on **how to write** each document type (what to focus on, level of detail, terminology, common pitfalls). Gemini reads the matching file right before drafting; if none exists, it skips it.

| File in `docs/perspectives/` | Applies to |
| --- | --- |
| `steering.md` | `product.md`, `tech.md`, `structure.md` |
| `spec/requirements.md`, `spec/design.md`, `spec/task.md` | `requirements.md`, `design.md`, `tasks.md` |
| `spec/plan.md`, `spec/cr.md`, `spec/fixbug.md` | Quick Flow (`plan_`, `cr_`, `fixbug_`) |
| `testcase.md` | Test cases |
| `review.md` | Review report |

Example `docs/perspectives/review.md`:

```markdown
- Always verify authorization checks on every API that mutates data.
- Queries inside loops are always ❌ Required.
- Extra checklist:
  - [ ] Logs never contain user phone numbers or email addresses.
```

- **Priority order on conflict:** your direct request in the session → mandatory skill rules → requirement, spec, and steering docs → perspective → default skill guidance.
- Perspectives are not a source of business requirements: Gemini will not add or remove requirements based on a perspective.
- When appropriate, a skill may update a perspective itself and will always tell you what it added.

## 8. Retro

Whenever you edit, criticize, or ask to redo output from an `aidlc-lite` skill, Gemini logs it in `docs/retro/{date}-{session}.yml` without interrupting you. Each entry is classified by cause and destination:

| Cause | Destination |
| --- | --- |
| Project-specific convention | Updated in the matching perspective file |
| Missing skill guidance, or Gemini failed to follow existing guidance | Recorded in `docs/retro/feedback.md` for the plugin maintainer |
| Specific only to that feature, or wrong initial requirement | Kept in the log only |

Retro logs do **not** update perspectives automatically. To review and apply them, run:

```text
Use the retro skill
```

Gemini reads unprocessed entries (`status: new`), updates perspectives, writes feedback (with project-sensitive data stripped), and marks entries `applied` or `skipped` so they are not scanned again.
