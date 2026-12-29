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

The AI-DLC process comes as two plugins, for two project sizes. Both write documents, wait for your approval, and only then code.

- **`aidlc`** is the full version, for systems with several services and teams. Each feature goes from a customer-facing specification (SRS), to an overall design (BD), a detailed design per service, then code, test cases and review. The plugin also manages system-wide documents such as architecture, coding conventions and technical decisions.
- **`aidlc-lite` (this plugin)** is the lightweight version, for a single project. You describe the project once in a few files called steering (domain, stack, code structure). After that each feature needs only three files: `requirements.md` (what to do), `design.md` (how to do it), `tasks.md` (the steps), then code, test cases and review. A bug or a small change needs only one file.

Detailed comparison:

| | `aidlc` | `aidlc-lite` |
| --- | --- | --- |
| Best for | Systems with several services and teams; projects that must hand over documents to a customer | A single project, a small team or one person |
| Foundation documents | SRD, SAD; TDD and playbook for each service | Steering: `product.md`, `tech.md`, `structure.md` |
| Feature documents | SRS, BD, API contract, DB design, Detail Design per service | `requirements.md`, `design.md`, `tasks.md` |
| Requirement changes, bug fixes | A separate change record; closing the change updates SRS, API, DB | One `cr_*.md` or `fixbug_*.md` file in the feature directory |
| Testing | Test cases, cross-feature test suites, test plan | Test cases |
| Technical decisions | SDD, RFC, ADR | None |
| File export | Word (SRS, BD), Excel (test cases) | Excel (test cases) |
| Number of skills | 7 | 4 |
| Trade-off | More documents and more approvals | No SRS / BD, no per-service documentation |

- The customer needs SRS / BD, or a feature often touches two or more services: choose `aidlc`.
- Otherwise, or if unsure: start with `aidlc-lite`.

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
