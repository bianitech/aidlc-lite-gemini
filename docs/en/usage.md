# Skill usage guide

[← README](../../README.md) | [Document types](documents.md)

## Table of contents

- [1. General principles](#1-general-principles)
- [2. Steering](#2-steering)
- [3. New feature](#3-new-feature)
- [4. Bug fixes, change requests, small features](#4-bug-fixes-change-requests-small-features)
- [5. Test cases](#5-test-cases)
- [6. Review](#6-review)
- [7. Perspectives](#7-perspectives)
- [8. Retro](#8-retro)

## 1. General principles

- Gemini stops at each step for your approval. If you do not agree yet, do not confirm the next step.
- All documents of a feature live in one spec directory. If you do not name it, Gemini looks for a matching spec, or creates a new one and tells you its name. Exception: when reviewing in a repo without a spec directory, Gemini asks where to save the report.
- Each spec has one set of requirements, design and tasks. Work large enough to be delivered separately gets its own spec.
- Existing documents (SRS, BD, BRD, wireframes) can be placed in the spec directory or given to Gemini directly.

## 2. Steering

```text
Use the spec-dev skill: create steering for this project
Use the spec-dev skill: update tech.md: move from Jest to Vitest
```

Gemini analyzes the code and README, then writes `product.md` → `tech.md` → `structure.md` in order, stopping at each file. Do it once and update it when the project changes. If the repo has no code yet, describe the product, actors and stack in the prompt.

## 3. New feature

```text
Use the spec-dev skill: create a spec for article management
```

Gemini writes `requirements.md` → `design.md` → `tasks.md`, **stopping at each step for your confirmation**. Then:

```text
Use the spec-dev skill: implement the tasks of article-management
```

Gemini codes in the order of `tasks.md`, ticks `[x]` for each task, then checks its own work and fixes it until it passes.

Editing an existing spec: Gemini edits in place and keeps the requirement numbers. Later files that are affected go back to `draft` for your approval, and affected tasks already ticked are unticked.

## 4. Bug fixes, change requests, small features

```text
fix bug: an article cannot be saved when its title contains an emoji
small CR: add a button to copy the article link
```

Gemini writes one file (`fixbug_{bug}.md`, `cr_{cr}.md` or `plan_{plan}.md`) in the spec directory and waits for your approval before coding. If the real scope is larger than expected, Gemini suggests switching to the flow in section 3.

For very small changes (a text, one config value; at most 2 files and about 20 lines, not touching DB, API or business flows), Gemini edits directly without creating a file. Full criteria: [light-change.md](../../shared/light-change.md).

## 5. Test cases

```text
Use the testcase skill: write test cases for article-management
Use the testcase skill: update the article-management test cases: question 2 has been answered
Use the testcase skill: export the article-management test cases to Excel
```

- Gemini reads every requirement source you give it and the documents in the spec directory. Attaching mockup images helps it find more cases from the UI.
- Gemini chooses how to split files (the whole spec or by business area) and tells you.
- If `docs/templates/testcase.xlsx` exists, the Excel export uses that template.
- After a bug fix: "create test cases for the bug just fixed".

## 6. Review

```text
Use the review skill: review the code just written for article-management
review again        # after fixing by the report
```

- Review in a **new session**: the session that wrote the code has trouble seeing its own mistakes.
- The report has Code Review, Domain Review and Architecture Review; see [Document types, section 6](documents.md#6-review-report).
- Impact scope analysis is off by default; enable it with `review_impact_analysis: true` in `aidlc.config.yml`.

## 7. Perspectives

A perspective is the team's notes on **how to write** each document type: what to focus on, level of detail, terms, common mistakes. Gemini reads the matching file right before writing. If the file does not exist, it is skipped.

| File in `docs/perspectives/` | Applies to |
| --- | --- |
| `steering.md` | `product.md`, `tech.md`, `structure.md` |
| `spec/requirements.md`, `spec/design.md`, `spec/task.md` | requirements, design, tasks |
| `spec/plan.md`, `spec/cr.md`, `spec/fixbug.md` | Quick Flow |
| `testcase.md` | Test cases |
| `review.md` | Review report |

Example `docs/perspectives/review.md`:

```markdown
- Prioritize checking authorization on every API that changes data.
- A query inside a loop is always ❌ Required.
- Extra checklist:
  - [ ] Logs do not contain users' phone numbers or emails.
```

- **Priority when they conflict:** your request in the session → the skill's mandatory rules → requirement, spec and steering documents → perspectives → the skill's default guidance.
- A perspective is not a source of business requirements: Gemini does not add or remove requirements based on it.
- Skills may write perspectives themselves when needed and always tell you what was written.

## 8. Retro

When you correct, criticize or ask for a redo of an aidlc-lite skill's output, Gemini writes a retro log to `docs/retro/{date}-{session}.yml` without asking. Each issue has a cause, a lesson and a destination:

| Cause | Destination |
| --- | --- |
| A project-specific way of working | The matching perspective file |
| The skill lacks an instruction, or has one that Gemini did not follow | `docs/retro/feedback.md` for the plugin owner |
| Only true for that feature, or a wrong requirement | Kept in the log only |

Retro logs do **not** change perspectives by themselves. To apply them, run:

```text
Use the retro skill
```

Gemini reads the unprocessed issues (`status: new`), updates the perspectives, writes feedback (with project data hidden), then marks them `applied` or `skipped` so they are not scanned again.
