# aidlc-lite — Lightweight AI Development Lifecycle for Gemini (Antigravity)

English | [Tiếng Việt](docs/vi/README.vi.md)

A lightweight plugin that helps Gemini (Antigravity) follow a documented workflow for **a single project** (not a monorepo or multi-project system): steering → requirements → design → tasks → code → test cases → review. All documents for a feature live in one flat directory.

The plugin does not generate SRS/BD documents. Projects that already have SRS, BD or other requirement documents can still pass them as input.

| Skill | When to use |
| --- | --- |
| `spec-dev` | Create steering; write requirements → design → tasks then code; bug fixes, change requests, small features |
| `testcase` | Generate test cases from any requirement source; export Excel |
| `review` | Review code, generate a 3-part report (Code Review, Domain Review, Architecture Review) |
| `retro` | Update perspectives from retro logs; record feedback for the plugin owner |

Details: [Document types](docs/en/documents.md) and the [Skill usage guide](docs/en/usage.md).

### Choosing `aidlc` or `aidlc-lite`

Both `aidlc` and `aidlc-lite` are concrete **agentic coding** workflows built on the same loop: Gemini drafts a document, stops for your approval, and only then writes code.

- **[`aidlc`](https://github.com/bianitech/aidlc-gemini)** is the current version, suited for anything from multi-service, multi-team systems to single projects. For large projects or client-facing deliverables, use the full workflow (SRS, BD, per-service DD, architecture, technical decisions). For a single project, small team, or solo work, skip the optional docs to stay lightweight — and you can still scale up later on the same structure.
- **`aidlc-lite` (this plugin)** is the **legacy** version of `aidlc`, aimed at single projects, small teams, or solo developers, with the advantage of being **simpler to set up and use than `aidlc`**. You describe the project once in a few steering files (domain, stack, code structure), each feature uses three files (`requirements.md`, `design.md`, `tasks.md`), and bugs or small changes use a single file.

| Criterion | `aidlc` (current) | `aidlc-lite` (legacy) |
| --- | --- | --- |
| Best for | Any project size: full workflow for multi-service/multi-team systems, or skip optional docs for single projects, small teams, or solo work | Single projects, small teams, or solo developers who want the simplest setup and usage |
| Foundation documents | SRD, per-service TDD (SAD and playbook optional) | Steering: `product.md`, `tech.md`, `structure.md` |
| Feature documents | SRS required; BD, API contract, DB design, and per-service Detail Design optional | `requirements.md`, `design.md`, `tasks.md` |
| Requirement changes, bug fixes | Separate change record; SRS, API, and DB docs are updated when closing the change | One `cr_*.md` or `fixbug_*.md` file in the feature directory |
| Testing | Test cases (required); cross-feature test suites and test plan (optional) | Test cases |
| Technical decisions | SDD, RFC, ADR (optional) | None |
| File export | Word (SRS, BD), Excel (test cases) | Excel (test cases) |
| Number of skills | 7 | 4 |
| Trade-off | More folders and concepts (change records, document statuses) | Legacy version; simpler to set up and use, but no SRS / BD and no per-service docs |

- **Starting a new project:** choose [`aidlc`](https://github.com/bianitech/aidlc-gemini). For a single project, small team, or solo work, just skip the optional docs.
- **Single project where you want the simplest possible setup, or already using the old layout:** you can choose `aidlc-lite`.

Enable only **one** of the two plugins per project: with both enabled, hooks run twice and the skills overlap. The two plugins use different `docs/` structures and do not convert between them, so choose at the start of the project. `aidlc` lives in its own repo: [aidlc-gemini](https://github.com/bianitech/aidlc-gemini).

---

## 1. Installation

### Requirements

- Google Antigravity (Gemini)
- Node.js (runs the plugin's hooks in `hooks/aidlc-hooks.js`)
- Python 3 — document check scripts; Excel test case export also needs `pip install openpyxl`

### Install the plugin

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

### Verify and update

- Confirm **AI-DLC Lite** (`aidlc-lite`) is enabled on the **Customizations / Plugins** page with 4 skills (`spec-dev`, `testcase`, `review`, `retro`), rules, and hooks.
- Optionally run hook tests:

```bash
node --test ~/.gemini/config/plugins/aidlc-lite/hooks/aidlc-hooks.test.js
```

- Update: `git -C ~/.gemini/config/plugins/aidlc-lite pull` (or `.agents/plugins/aidlc-lite`).

---

## 2. Configuration — `aidlc.config.yml`

Optional file at the project root. Copy [shared/aidlc.config.yml](shared/aidlc.config.yml) and override only the keys you need:

| Key | Default | Meaning |
| --- | --- | --- |
| `specs_dir` | `docs/specs` | Root containing all specs |
| `steering_dir` | `docs/steering` | Project steering: `product.md`, `tech.md`, `structure.md`, optional `details/` |
| `template_dir` | `docs/templates` | Project templates: `testcase.xlsx`, `testcase.md` |
| `perspective_dir` | `docs/perspectives` | Project perspective files |
| `retro_dir` | `docs/retro` | Retro logs and `feedback.md` for the plugin owner |
| `review_impact_analysis` | `false` | `true`: adds an "Impact scope" table to review reports |

---

## 3. Directory structure

```text
project-root/
├── aidlc.config.yml                   # (optional)
└── docs/
    ├── steering/                      # steering_dir (spec-dev — steering flow)
    │   ├── product.md                 # entry point: domain + Steering Map (Section 0)
    │   ├── tech.md                    # tech stack & coding standards
    │   ├── structure.md               # architecture & directory structure
    │   └── details/                   # (optional) specific cases, one file per topic
    ├── specs/                         # specs_dir
    │   └── {spec}/                    # one flat directory per feature
    │       ├── requirements.md        # spec-dev (spec flow)
    │       ├── design.md
    │       ├── tasks.md
    │       ├── plan_{plan}.md         # spec-dev (quick flow)
    │       ├── fixbug_{bug}.md
    │       ├── cr_{cr}.md
    │       ├── testcases/             # testcase ({name}.md, {name}-{version}.xlsx)
    │       └── reviews/               # review ({task}-YYMMDD-HHmm.md)
    ├── perspectives/                  # perspective_dir (optional)
    ├── templates/                     # template_dir (optional)
    └── retro/                         # retro_dir
```

---

## 4. Bundled rules and hooks

- **Rules (`rules/`):** `AGENTS.md` (process priority + steering as project rules) plus `communication.md`, `coding-principles.md`, `context-optimization.md`, `git-safety.md`, `karpathy-coding-guideline.md`. Remove any optional rule file you do not want (keep `AGENTS.md`).
- **Hooks (`hooks.json`):** `SessionStart` injects steering file list; `PreToolUse` (`write_file|edit_file`) blocks editing code once per session if steering is unread; `Stop` suggests review/test cases for significant code changes and writes retro logs when steering is violated or skill output is corrected.
