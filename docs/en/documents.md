# Document types

[← README](../../README.md) | [Skill usage guide](usage.md)

Each section below explains which question a document type answers, where it lives, who writes it, who reads it and what it contains. Paths use the default values of `aidlc.config.yml`; `{spec}` is the directory name of a feature.

## Table of contents

- [1. Quick reference](#1-quick-reference)
- [2. Steering](#2-steering): [product.md](#21-productmd), [tech.md](#22-techmd), [structure.md](#23-structuremd), [details/](#24-details)
- [3. Feature documents](#3-feature-documents): [requirements.md](#31-requirementsmd), [design.md](#32-designmd), [tasks.md](#33-tasksmd)
- [4. Quick Flow](#4-quick-flow): [plan](#41-plan_planmd), [fixbug](#42-fixbug_bugmd), [cr](#43-cr_crmd)
- [5. Test cases](#5-test-cases)
- [6. Review report](#6-review-report)
- [7. Point of view and readers](#7-point-of-view-and-readers)

---

## 1. Quick reference

| Document | Scope | Question it answers | Skill |
| --- | --- | --- | --- |
| `product.md` | Project | What does the project do, which terms are correct, which steering file to read? | `spec-dev` |
| `tech.md` | Project | Which stack, libraries and coding conventions? | `spec-dev` |
| `structure.md` | Project | How is the code layered and where do files go? | `spec-dev` |
| `details/*.md` | Project | Which specific cases must be known when touching them? | `spec-dev` |
| `requirements.md` | Feature | What must be done, and when is it accepted? | `spec-dev` |
| `design.md` | Feature | How is it done? | `spec-dev` |
| `tasks.md` | Feature | In what order? | `spec-dev` |
| `plan_{plan}.md` | Small feature | What to do and how, in one file | `spec-dev` |
| `fixbug_{bug}.md` | One bug | Why does it fail and how to fix it? | `spec-dev` |
| `cr_{cr}.md` | One change | What changes from the original, and what does it affect? | `spec-dev` |
| Test cases | Feature | Does the feature meet the requirements? | `testcase` |
| Review report | One review | Can the code be merged? | `review` |

Later documents build on earlier ones and record their source in `based-on`:

```mermaid
flowchart LR
  S["Steering"] --> R["requirements.md"]
  R --> D["design.md"] --> T["tasks.md"] --> C["Code"] --> V["Review report"]
  R --> TC["Test cases"]
```

---

## 2. Steering

Shared project knowledge, in `docs/steering/`. Gemini reads it before analyzing, designing or editing code, even for small changes. Create it once and update it when the project changes.

Steering records **rules**, not a list of what currently exists. The test: after adding a feature that follows steering, steering is still correct without edits.

### 2.1. `product.md`

The entry point of steering: the project domain and a table telling when to read which file.

- **Readers:** devs, QA, AI agents. Gemini always reads this file.
- **Contents:** Steering Map; product overview; actors; correct terms and forbidden terms; domain scope; shared business rules; Open Questions.
- **Not in this file:** stack and coding conventions (`tech.md`); requirements of one feature (`requirements.md`).

### 2.2. `tech.md`

Stack and coding standards.

- **Readers:** devs and AI agents, whenever they write or edit code.
- **Contents:** stack, build tools, commands; approved libraries; conventions for naming, formatting, error handling, logging; forbidden patterns; security standards; Definition of Done; testing standards.
- **Note:** Gemini runs the lint and test commands recorded here after coding, so they must work.

### 2.3. `structure.md`

Architecture and code directory structure.

- **Readers:** devs and AI agents, whenever they write or edit code.
- **Contents:** project type; architecture overview; directory structure; responsibilities of each module and layer; import rules; file naming; configuration and environments; logging and monitoring; how to scaffold a new feature.

### 2.4. `details/`

Specific but important cases, split out to keep the three files above short. Optional, one topic per file. Gemini reads them only when the current work matches the "When to read" column of the Steering Map.

| Sample file | Contents |
| --- | --- |
| `entity-map.md` | Entities and relationships |
| `core-flows.md` | Core business flows |
| `code-examples.md` | Sample code for each component type |
| `deployment.md` | Build and deployment files |

---

## 3. Feature documents

Located in `docs/specs/{spec}/`: one directory and one set of three files per feature. Gemini writes them in order and stops at each file for your approval.

### 3.1. `requirements.md`

What the system must do, described as observable behavior.

- **When to write:** at the start of each feature.
- **Input:** your description, or existing documents (SRS, BD, BRD, ticket, wireframe). Existing documents are only input: `requirements.md` is still written in full.
- **Contents:** introduction; feature-specific terms; scope; each requirement with acceptance criteria; non-functional requirements; external integrations; Open Questions.
- **Not in this file:** API, tables, how to code (`design.md`).
- **Note:** this is the basis for test cases and acceptance. Read the Open Questions carefully before approving.

### 3.2. `design.md`

The technical solution for the approved requirements.

- **Readers:** whoever will code; the tech lead approves the technical direction.
- **Input:** `requirements.md`, steering, current code.
- **Contents:** overview; data and migrations; API; processing flows; modules and files to create or edit; error handling; security; performance; testing strategy; integration points; Open Questions.
- **Not in this file:** project-wide conventions (`tech.md`, `structure.md`).

### 3.3. `tasks.md`

The ordered list of work to code.

- **Readers:** the AI agent or dev doing the work, who was not there when it was written.
- **Input:** approved `requirements.md` and `design.md`.
- **Contents:** grouped tasks (data, business logic, API, tests...) with checkboxes; final verification checklist; notes on deviations from the plan.
- **Note:** Gemini ticks `[x]` as each task is done, so a new session can continue the work.

---

## 4. Quick Flow

For small work: a single file replaces the set of three in section 3, in the same `docs/specs/{spec}/` directory. Gemini waits for you to approve the file before coding. If the real scope is larger than expected, Gemini suggests switching to the full set.

### 4.1. `plan_{plan}.md`

A small feature that does not need the full set.

- **Contents:** purpose; requirements; design; changed files; steps; verification; Open Questions.

### 4.2. `fixbug_{bug}.md`

One bug, from symptoms to fix.

- **Readers:** the tech lead approves the fix; QA learns what to retest.
- **Contents:** symptoms; root cause; solution; changed files; fix steps; verification after the fix.
- **Note:** when approving, check that the root cause explains all the symptoms.

### 4.3. `cr_{cr}.md`

A change to existing behavior.

- **Readers:** the CR approver (PM, customer); devs and QA learn what changes.
- **Contents:** requested change; impact analysis; design; changed files; steps; verification.

---

## 5. Test cases

Scenarios for testers to run manually.

- **Location:** `docs/specs/{spec}/testcases/{name}.md`, exported to Excel as `{name}-{version}.xlsx`.
- **Input:** any requirement source: `requirements.md`, SRS, ticket, URL, mockup, description in the prompt.
- **Contents:** requirement summary; Open Questions; coverage strategy; test cases with priority P0–P3. Test cases are split into 8 groups: Navigation, Permission, UI, State / Flow, Logic, Performance, Security, Impact.
- **Not in this document:** automated tests in code (`spec-dev`).
- **Note:** unclear points stay in Open Questions and have no test cases yet. Once they are answered, ask Gemini to update the file.

---

## 6. Review report

The result of a code review, in `docs/specs/{spec}/reviews/`.

| Part | Used by | Contents |
| --- | --- | --- |
| Code Review | Dev | Issues found by AI |
| Domain Review | Dev | Checklist the dev verifies personally |
| Architecture Review | Tech lead, or the dev when no MR is used | Checklist from a system perspective |

File names follow the review scope:

| Scope | File name |
| --- | --- |
| One function | `{function-name}-YYMMDD-HHmm.md` |
| The whole spec | `full-...` |
| By `plan_{plan}.md` | `plan-{plan}-...` |
| By CR or bug fix | `cr-{cr}-...`, `fixbug-{bug}-...` |

On a re-review, Gemini updates that same report and keeps the history of each round.

---

## 7. Point of view and readers

Each document is written from one point of view, for one group of readers, so they can do a specific job. If your project has different readers, record that in the matching perspective file.

| Document | Written from the view of | Main readers | Other readers | Used to | What readers already know |
| --- | --- | --- | --- | --- | --- |
| `tech.md`, `structure.md` | Tech lead or architect describing the current state | Devs | AI agents, tech leads of other projects | Code to the project's standards | The stack; not the project's architecture and conventions |
| `product.md` | BA or PO describing the domain | Devs | AI agents, QA | Understand the domain before reading specs or coding | The stack; not the domain |
| `requirements.md` | BA; describes observable behavior | Devs, AI implementing it | QA | Know what to do and the acceptance criteria | Has read steering; not the feature's requirements |
| `design.md` | Senior dev | Devs, AI implementing it | Tech lead | Code to the design; approve the technical direction | Has read steering and `requirements.md`; knows the codebase |
| `tasks.md` | Tech lead assigning work | AI agents, devs doing it | — | Do each task in order and know when it is done | Only steering, `requirements.md`, `design.md` |
| `plan_{plan}.md` | Dev proposing an approach | Plan approver | AI implementing it | Approve the approach, then carry it out | The codebase and requirements; not the chosen approach |
| `fixbug_{bug}.md` | Dev investigating | Tech lead | QA | Approve the fix; know what to retest | The system; not the bug and its cause |
| `cr_{cr}.md` | BA or dev describing the change | CR approver | Devs, QA | Decide on approval; know what changes | The original spec; not the change |
| Test cases | QA; acts like an end user | Testers | Devs, customer | Follow each step and compare results | How to use the application; not the code |
| Review report | Reviewer | Devs, tech lead | — | Fix issues, self-check, decide on merging | The dev knows the code; the reviewer knows the system and may not have read the diff |
