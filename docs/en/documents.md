# Document Types

[← README](../../README.md) | [Skill Usage Guide](usage.md)

Use this page to see what each `aidlc-lite` document is for, which files are required vs optional, and where to put information so you avoid duplicating it across files. Paths below follow the default `aidlc.config.yml` settings, where `{spec}` is a feature folder name.

## Table of contents

- [1. Quick reference](#1-quick-reference)
- [2. Steering](#2-steering): [product.md](#21-productmd), [tech.md](#22-techmd), [structure.md](#23-structuremd), [details/](#24-details)
- [3. Feature docs](#3-feature-docs): [requirements.md](#31-requirementsmd), [design.md](#32-designmd), [tasks.md](#33-tasksmd)
- [4. Quick Flow](#4-quick-flow): [plan](#41-plan_planmd), [fixbug](#42-fixbug_bugmd), [cr](#43-cr_crmd)
- [5. Test cases](#5-test-cases)
- [6. Review report](#6-review-report)
- [7. Perspectives and readers](#7-perspectives-and-readers)

---

## 1. Quick reference

| Document | Requirement | Scope | Question it answers | Skill |
| --- | --- | --- | --- | --- |
| `product.md` | Required | Project | What does the project do, what terms are used, and when to read which steering file? | `spec-dev` |
| `tech.md` | Required | Project | What tech stack, libraries, and coding conventions are used? | `spec-dev` |
| `structure.md` | Required | Project | How is code layered and where do files go? | `spec-dev` |
| `details/*.md` | Optional | Project | What complex areas need extra detail when touched? | `spec-dev` |
| `requirements.md` | Required (new features) | Feature | What must the feature do and when is it considered done? | `spec-dev` |
| `design.md` | Required (new features) | Feature | How will it be implemented technically? | `spec-dev` |
| `tasks.md` | Required (new features) | Feature | In what order should the code be built? | `spec-dev` |
| `plan_{plan}.md` | Optional (Quick Flow — small features) | Small feature | What to build and how, combined in one file | `spec-dev` |
| `fixbug_{bug}.md` | Optional (Quick Flow — bug fixes) | One bug | Why did it break and how do we fix it? | `spec-dev` |
| `cr_{cr}.md` | Optional (Quick Flow — CRs) | One change | What changes from the original spec and what is affected? | `spec-dev` |
| Test cases | Optional (recommended per feature) | Feature | Does the feature match its requirements? | `testcase` |
| Review report | Optional (recommended before merge) | One review | Is the code ready to merge? | `review` |

Downstream documents build on upstream ones and record their sources in `based-on`:

```mermaid
flowchart LR
  S["Steering"] --> R["requirements.md"]
  R --> D["design.md"] --> T["tasks.md"] --> C["Code"] --> V["Review report (optional)"]
  R --> TC["Test cases (optional)"]
```

*(For small features, bug fixes, or CRs, use Quick Flow — a single `plan_`, `fixbug_`, or `cr_` file replaces the three-file `requirements.md` → `design.md` → `tasks.md` flow.)*

---

## 2. Steering

Shared project knowledge stored in `docs/steering/`. Gemini reads these files before analyzing, designing, or editing code — even for small changes. Create them once and update when the project changes.

Steering records **general rules**, not a file-by-file inventory. Quick test: if you add a new feature following steering and do not need to edit steering, it is at the right level.

### 2.1. `product.md`

Overview file for steering, covering project domain knowledge and the index of when to read each steering file.

- **Readers:** devs, QA, and AI agents. Gemini always reads this file first.
- **Contents:** steering index; product overview; actors; approved terminology and terms to avoid; business scope; shared business rules; Open Questions.
- **Does not belong here:** tech stack and coding conventions (`tech.md`); single-feature requirements (`requirements.md`).

### 2.2. `tech.md`

Tech stack and coding standards for the project.

- **Readers:** devs and AI agents whenever writing or editing code.
- **Contents:** technologies, build tools, and everyday commands; approved libraries; naming, formatting, error handling, and logging rules; banned patterns; security standards; Definition of Done; testing standards.
- **Note:** Gemini runs the lint and test commands listed here after coding, so make sure they actually work.

### 2.3. `structure.md`

Architecture and source code directory layout.

- **Readers:** devs and AI agents whenever writing or editing code.
- **Contents:** project type; high-level architecture; directory tree; module/layer responsibilities; import rules; file naming; config and environment variables; logging and monitoring; how to scaffold a new feature.

### 2.4. `details/`

**Optional** folder for specific deep-dive topics, keeping the three main steering files concise. Each file covers one topic, and Gemini opens it only when the current task matches its "When to read" entry in the steering index.

| Example file | Contents |
| --- | --- |
| `entity-map.md` | Core entities and their relationships |
| `core-flows.md` | Core business workflows |
| `code-examples.md` | Reference code patterns per component type |
| `deployment.md` | Build and deployment setup |

---

## 3. Feature docs

Stored in `docs/specs/{spec}/`, with one folder and a three-file set per feature. Gemini drafts them one by one, stopping for your approval before moving to the next.

### 3.1. `requirements.md`

Describes what the system must do in terms of observable behavior.

- **When to write:** at the start of each new feature.
- **Input:** your description in chat, or existing docs (SRS, BD, BRD, tickets, wireframes). Existing docs serve only as input — `requirements.md` should still be complete on its own.
- **Contents:** introduction; local terms; scope; requirements with acceptance criteria; non-functional requirements; external integrations; Open Questions.
- **Does not belong here:** API schemas, DB tables, or implementation details (`design.md`).
- **Note:** this is the baseline for test cases and acceptance. Read Open Questions carefully before approving.

### 3.2. `design.md`

Technical solution for the approved requirements in `requirements.md`.

- **Readers:** the implementer and Tech Lead reviewing the technical direction.
- **Input:** `requirements.md`, steering, and current codebase.
- **Contents:** overview; data model and migrations; APIs; processing flows; modules/files to create or modify; error handling; security; performance; test strategy; integration points; Open Questions.
- **Does not belong here:** project-wide conventions (`tech.md`, `structure.md`).

### 3.3. `tasks.md`

Ordered list of coding tasks to execute.

- **Readers:** AI agents or devs implementing the feature (even if they were not present during design).
- **Input:** approved `requirements.md` and `design.md`.
- **Contents:** grouped tasks (data, business logic, API, tests, etc.) with checkboxes; final verification checklist; notes on any deviations from the plan.
- **Note:** Gemini checks off `[x]` after each completed task, so a fresh session can pick up seamlessly.

---

## 4. Quick Flow

For smaller tasks: a **single file** replaces the three-file set in section 3, placed directly in `docs/specs/{spec}/`. Gemini still pauses for your approval before editing code. If analysis reveals the scope is larger than expected, Gemini suggests switching to the full three-file flow.

### 4.1. `plan_{plan}.md`

For small features that do not need three separate files.

- **Contents:** purpose; requirements; design; files to change; steps; verification; Open Questions.

### 4.2. `fixbug_{bug}.md`

Tracks a bug from symptoms to verified fix.

- **Readers:** Tech Lead reviewing the fix; QA checking what needs regression testing.
- **Contents:** symptoms; root cause; solution; files to change; fix steps; post-fix verification.
- **Note:** before approving, verify that the root cause explains every reported symptom.

### 4.3. `cr_{cr}.md`

For changing the behavior of an existing feature.

- **Readers:** CR approver (PM, client); devs and QA checking what changes.
- **Contents:** change request; impact analysis; design; files to change; steps; verification.

---

## 5. Test cases

Manual test scenarios for testers.

- **Location:** `docs/specs/{spec}/testcases/{name}.md`; Excel export creates `{name}-{version}.xlsx`.
- **Input:** any requirement source (`requirements.md`, SRS, tickets, URLs, mockups, or prompt descriptions).
- **Contents:** requirement summary; Open Questions; test coverage approach; test cases prioritized P0–P3. Cases are grouped into 8 categories: Navigation, Permission, UI, State / Flow, Logic, Performance, Security, Impact.
- **Does not belong here:** unit or automated tests in code (`spec-dev`).
- **Note:** unclear points go into Open Questions with no test cases yet. Once answered, ask Gemini to update them.

---

## 6. Review report

Code review results for a feature or change, stored in `docs/specs/{spec}/reviews/`.

| Section | Owner | Contents |
| --- | --- | --- |
| Code Review | Dev | Issues found by AI in the code |
| Domain Review | Dev | Domain checklist for the dev to verify |
| Architecture Review | Tech Lead (or dev when working solo) | System-level risk checklist |

Report filenames follow the review scope:

| Scope | Filename pattern |
| --- | --- |
| Single feature | `{feature-name}-YYMMDD-HHmm.md` |
| Whole spec | `full-...` |
| From `plan_{plan}.md` | `plan-{plan}-...` |
| From CR or bug fix | `cr-{cr}-...`, `fixbug-{bug}-...` |

Re-reviewing after fixes updates the existing report in place and keeps the history of each pass.

---

## 7. Perspectives and readers

Gemini drafts each document from a fixed perspective tailored to its intended audience. If your project has different readers, note that in the corresponding perspective file.

| Document | Written from | Primary reader | Secondary reader | Used to | What readers already know |
| --- | --- | --- | --- | --- | --- |
| `tech.md`, `structure.md` | Tech Lead / Architect documenting the codebase | Dev | AI agent, Tech Lead from another project | Write code matching project standards | Know the stack; don't know project architecture or conventions |
| `product.md` | BA / PO describing the domain | Dev | AI agent, QA | Understand the domain before reading specs or coding | Know the stack; don't know the business domain |
| `requirements.md` | BA describing observable behavior | Dev, AI implementer | QA | Know what to build and acceptance criteria | Read steering; don't know feature requirements |
| `design.md` | Senior dev | Dev, AI implementer | Tech Lead | Code to design; approve technical direction | Read steering and `requirements.md`; know the codebase |
| `tasks.md` | Tech Lead assigning work | AI agent, dev implementer | — | Execute tasks in order and know when done | Only have steering, `requirements.md`, and `design.md` |
| `plan_{plan}.md` | Dev proposing an approach | Plan approver | AI implementer | Approve the approach then implement | Know codebase and requirements; don't know chosen approach |
| `fixbug_{bug}.md` | Dev investigating a bug | Tech Lead | QA | Approve the fix; know what to retest | Know the system; don't know bug details or root cause |
| `cr_{cr}.md` | BA / dev describing a change | CR approver | Dev, QA | Approve the CR; know what changes | Know the original spec; don't know the requested delta |
| Test cases | QA acting as end user | Tester | Dev, client | Follow steps and compare results | Know how to use the app; don't need to know code |
| Review report | Reviewer | Dev, Tech Lead | — | Fix bugs, self-check, decide on merge | Dev knows the code; reviewer knows the system but may not have read the diff |
