# aidlc-lite — Lightweight AI Development Lifecycle (legacy) for Gemini (Antigravity)

English | [Tiếng Việt](docs/vi/README.vi.md)

## Table of contents

- [Introduction](#introduction)
  - [Choosing between aidlc and aidlc-lite](#choosing-between-aidlc-and-aidlc-lite)
  - [Skills](#skills)
  - [Which doc to read next](#which-doc-to-read-next)
- [1. Installation](#1-installation)
  - [1.1. Requirements](#11-requirements)
  - [1.2. Install the plugin](#12-install-the-plugin)
  - [1.3. Verify and update](#13-verify-and-update)
  - [1.4. Bundled rules](#14-bundled-rules)
- [2. Quick start](#2-quick-start)
- [3. Project configuration](#3-project-configuration)
- [4. Directory structure](#4-directory-structure)
- [5. Automatic behavior (hooks)](#5-automatic-behavior-hooks)
- [6. FAQ](#6-faq)

## Introduction

`aidlc-lite` is a concrete **agentic coding** workflow for Gemini (Antigravity) — currently the **legacy** version of `aidlc`, aimed at a **single project**, small team, or solo developer (not for monorepos or multi-service systems). Instead of letting AI code from ad-hoc prompts, you follow a documented loop: project steering → `requirements.md` → `design.md` → `tasks.md` → code → test cases → review. Every document for a feature lives in one folder.

This plugin does not generate SRS or BD documents. If your project already has an SRS, BD, or other requirement docs, you can still pass them in as input.

### Choosing between `aidlc` and `aidlc-lite`

Both `aidlc` and `aidlc-lite` are concrete **agentic coding** workflows built on the same loop: Gemini drafts a document, stops for your approval, and only then writes code.

- **[`aidlc`](https://github.com/bianitech/aidlc-gemini)** is the current version, suited for anything from multi-service, multi-team systems to single projects. For large projects or client-facing deliverables, use the full workflow (SRS, BD, per-service DD, architecture, technical decisions). For a single project, small team, or solo work, skip the optional docs to stay lightweight — and you can still scale up later on the same structure.
- **`aidlc-lite` (this plugin)** is the **legacy** version of `aidlc`, aimed at single projects, small teams, or solo developers, with the advantage of being **simpler to set up and use than `aidlc`**. You describe the project once in a few steering files (domain, stack, code structure), each feature uses three files (`requirements.md`, `design.md`, `tasks.md`), and bugs or small changes use a single file.

| Criterion | `aidlc` (current) | `aidlc-lite` (legacy) |
| --- | --- | --- |
| Best for | Any project size: full workflow for multi-service/multi-team systems, or skip optional docs for single projects, small teams, or solo work | Single projects, small teams, or solo developers who want the simplest setup and usage |
| Foundation docs | SRD, per-service TDD (SAD and playbook optional) | Steering: `product.md`, `tech.md`, `structure.md` |
| Feature docs | SRS required; BD, API contract, DB design, and per-service Detail Design optional | `requirements.md`, `design.md`, `tasks.md` |
| Change requests and bug fixes | Separate change record; SRS, API, and DB docs are updated when closing the change | A single `cr_*.md` or `fixbug_*.md` file inside the feature folder |
| Testing | Test cases (required); cross-feature test suites and test plan (optional) | Test cases |
| Technical decisions | SDD, RFC, ADR (optional) | None |
| File exports | Word (SRS, BD), Excel (test cases) | Excel (test cases) |
| Number of skills | 7 | 4 |
| Trade-off | More folders and concepts (change records, document statuses) | Legacy version; simpler to set up and use, but no SRS/BD and no per-service docs |

Quick guide:

- **Starting a new project:** pick [`aidlc`](https://github.com/bianitech/aidlc-gemini). For a single project, small team, or solo work, just skip the optional docs.
- **Single project where you want the simplest possible setup, or already using the old layout:** you can pick `aidlc-lite`.

Enable only **one** of the two plugins per project. Enabling both causes hooks to fire twice and skills to overlap. The two plugins also use different `docs/` layouts and do not auto-migrate between each other. `aidlc` lives in its own repo: [aidlc-gemini](https://github.com/bianitech/aidlc-gemini).

### Skills

| Skill | When to use |
| --- | --- |
| `spec-dev` | Create project steering; write `requirements.md` → `design.md` → `tasks.md` and code; fix bugs, handle CRs, build small features |
| `testcase` | Generate manual test cases from any requirement source; export to Excel |
| `review` | Review code and produce a report with checklists for devs and Tech Lead |
| `retro` | Turn lessons from your corrections of AI output into perspectives or plugin feedback |

You do not have to name the skill every time. Speak naturally (for example, "create a spec for the login screen" or "review the code I just changed") and Gemini picks the right skill. Name the skill explicitly if Gemini chooses the wrong one, e.g. "use the `spec-dev` skill of the `aidlc-lite` plugin".

### Which doc to read next

| Document | Why read it |
| --- | --- |
| [Document Types](docs/en/documents.md) | Understand what each file is for, which ones are required vs optional, and where to put information |
| [Skill Usage Guide](docs/en/usage.md) | See how to call each skill day to day, with example prompts and how to customize via perspectives and retro |

---

## 1. Installation

### 1.1. Requirements

- Google Antigravity (Gemini).
- Node.js to run the plugin hooks in `hooks/aidlc-hooks.js`.
- Python 3 to run document validation scripts. To export test cases to Excel, install `pip install openpyxl`.

### 1.2. Install the plugin

This repo is an Antigravity plugin root (`plugin.json`, `hooks.json`, `rules/`, `skills/`, `hooks/`, `shared/`). Choose **one** scope:

**Option 1: User scope (recommended — available in every project on the machine)**

macOS / Linux:

```bash
git clone https://github.com/bianitech/aidlc-lite-gemini.git ~/.gemini/config/plugins/aidlc-lite
```

Windows (PowerShell):

```powershell
git clone https://github.com/bianitech/aidlc-lite-gemini.git "$env:USERPROFILE\.gemini\config\plugins\aidlc-lite"
```

**Option 2: Workspace scope (shared with the team in one repository)**

```bash
git clone https://github.com/bianitech/aidlc-lite-gemini.git .agents/plugins/aidlc-lite
```

> Enable only one of `aidlc` or `aidlc-lite` per project: enabling both causes hooks to run twice and overlapping skills to compete.

### 1.3. Verify and update

- Confirm **AI-DLC Lite** (`aidlc-lite`) is enabled on the **Customizations / Plugins** page with 4 skills (`spec-dev`, `testcase`, `review`, `retro`), rules, and hooks.
- Optionally run hook tests:

```bash
node --test ~/.gemini/config/plugins/aidlc-lite/hooks/aidlc-hooks.test.js
```

- Update: `git -C ~/.gemini/config/plugins/aidlc-lite pull` (or `git -C .agents/plugins/aidlc-lite pull`).

### 1.4. Bundled rules

Unlike Claude Code, this plugin bundles both the AIDLC rules and recommended always-on rules inside `rules/`: `AGENTS.md` (process priority + steering as project rules) plus `communication.md`, `coding-principles.md`, `context-optimization.md`, `git-safety.md`, and `karpathy-coding-guideline.md`. Remove any optional rule file you do not want (keep `AGENTS.md`).

---

## 2. Quick start

**Step 1. Create project steering** (once per project):

```text
Use the spec-dev skill: create steering for this project
```

**Step 2. Build a feature through the workflow:**

```text
Use the spec-dev skill: create spec for article management
Use the spec-dev skill: implement tasks for article-management
Use the testcase skill: write test cases for article-management
Use the review skill: review the code I just wrote for article-management
```

Gemini stops for your approval after each document and before editing code. Run review in a fresh chat session.

**For bug fixes or small change requests**, just state them directly:

```text
fix bug: saving an article fails when the title contains an emoji
```

To see how to call each skill in different situations and customize the workflow, read the [Skill Usage Guide](docs/en/usage.md).

---

## 3. Project configuration

`aidlc.config.yml` is **optional**. If omitted, the plugin uses the defaults below (recommended for new projects). To override paths, copy [shared/aidlc.config.yml](shared/aidlc.config.yml) to your project root and keep only the keys you want to change. All paths are relative to the project root.

| Key | Default | Meaning |
| --- | --- | --- |
| `specs_dir` | `docs/specs` | Folder holding all feature specs |
| `steering_dir` | `docs/steering` | Folder holding project steering docs |
| `template_dir` | `docs/templates` | Custom project templates: `testcase.xlsx` (Excel export), `testcase.md` (test case structure) |
| `perspective_dir` | `docs/perspectives` | Team notes on how to write each doc type — see [Perspective](docs/en/usage.md#7-perspective) |
| `retro_dir` | `docs/retro` | Retro logs and plugin feedback — see [Retro](docs/en/usage.md#8-retro) |
| `review_impact_analysis` | `false` | Set to `true` to include an impact analysis table in every review report |

---

## 4. Directory structure

The layout below reflects the default configuration. Names in parentheses show which skill creates each file.

```text
project-root/
├── aidlc.config.yml                 # [optional] path config, section 3
└── docs/
    ├── steering/                    # shared project knowledge        (spec-dev)
    │   ├── product.md               # overview: domain, glossary, steering index
    │   ├── tech.md                  # tech stack, coding conventions
    │   ├── structure.md             # architecture, code folder layout
    │   └── details/                 # [optional] deep-dive docs for complex areas
    ├── specs/
    │   └── article-management/      # one spec folder per feature
    │       ├── requirements.md      # what to build                   (spec-dev)
    │       ├── design.md            # how to build it                 (spec-dev)
    │       ├── tasks.md             # implementation steps            (spec-dev)
    │       ├── plan_{plan}.md       # [optional] Quick Flow for small features (spec-dev)
    │       ├── fixbug_{bug}.md      # [optional] Quick Flow for bug fixes      (spec-dev)
    │       ├── cr_{cr}.md           # [optional] Quick Flow for CRs            (spec-dev)
    │       ├── testcases/           # [optional] manual test cases    (testcase)
    │       └── reviews/             # [optional] review reports       (review)
    ├── perspectives/                # [optional] team-specific notes per doc type
    ├── templates/                   # [optional] custom doc and Excel templates
    └── retro/                       # [optional] retro logs, feedback (retro)
```

- **Required** in the standard workflow: the 3 steering files (`product.md`, `tech.md`, `structure.md`); for each new feature, the 3-file set `requirements.md`, `design.md`, `tasks.md` (or a single `plan_`, `fixbug_`, or `cr_` file for smaller work).
- **Optional:** `aidlc.config.yml`, `details/`, `testcases/`, `reviews/`, `perspectives/`, `templates/`, and `retro/` — create only when needed.
- To see what each file is for and where specific details belong, check [Document Types](docs/en/documents.md).

---

## 5. Automatic behavior (hooks)

The plugin ships with hooks (`hooks.json`) that enforce the workflow automatically so you do not have to remember every step:

| When | What the plugin does |
| --- | --- |
| Session start (when `docs/steering/` exists) | Lists steering files and reminds Gemini to read them before analyzing, designing, or coding (AIDLC workflow priority rules are always on via `rules/AGENTS.md`) |
| Before Gemini edits code without having read steering | Blocks once per session and lists the steering files to read first |
| End of a turn that edited code | Suggests running review and updating test cases if the change is substantial |
| End of a turn that edited code when steering was still not read | Writes a retro log, reads steering, and re-checks the edits |
| End of a turn where Gemini edited a file in a session using an `aidlc-lite` skill | If you asked to fix the skill's output, writes a [retro log](docs/en/usage.md#8-retro) so the lesson is captured |

Each suggestion is asked at most once; if you decline, Gemini will not repeat it. End-of-turn hooks can add a few seconds of processing. To turn off all hooks, disable the **AI-DLC Lite** plugin on the Customizations page.

---

## 6. FAQ

**Gemini picked the wrong skill?** Name it explicitly, e.g. "use the `spec-dev` skill of the `aidlc-lite` plugin".

**Plugin not showing up?** Check that the directory is at `~/.gemini/config/plugins/aidlc-lite` (or `.agents/plugins/aidlc-lite`), contains `plugin.json`, and is enabled on the Customizations page.

**Want Gemini to stop at a draft without touching code?** Gemini always pauses for your approval after each doc and before coding. Simply do not approve the next step.

**Already have existing docs in a different folder layout?** The plugin only reads and writes using the layout in [section 4](#4-directory-structure). Move existing docs into `docs/specs/{spec}/` first.

**Steering conflicts with project rules?** Project rules (`AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `.agents/rules/`) always win; non-conflicting parts of steering still apply.
