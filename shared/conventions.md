# AIDLC — Shared conventions (config, steering & spec layout, perspective)

Every skill in the `aidlc-lite` plugin reads this file before working.

## Rules

1. Look for `aidlc.config.yml` at the project root.
2. File missing or key omitted → use the default value in the table below. Do not create the config file on your own.
3. All paths are relative to the project root.
4. Each key is a variable of the same name (e.g. `specs_dir` → `{specs_dir}`), shared across all skills and flow files.

## Keys and default values

| Key / variable | Default | Meaning |
|----------------|---------|---------|
| `specs_dir` | `docs/specs` | Root containing all specs (see § Spec directory structure) |
| `steering_dir` | `docs/steering` | Root containing project steering (see § Steering directory structure) |
| `template_dir` | `docs/templates` | Project templates: `testcase.xlsx` (Excel export), `testcase.md` (test case file structure) |
| `perspective_dir` | `docs/perspectives` | Project perspective files |
| `retro_dir` | `docs/retro` | Retro logs and `feedback.md` for the plugin owner (`retro` skill) |
| `review_impact_analysis` | `false` | Whether `aidlc-lite:review` analyzes the impact scope of code changes. `true` → adds the analysis step, the "Impact scope" table and the dev confirmation item to the report |

## Steering directory structure

```
{steering_dir}/
├── product.md               # entry point: domain & business + Steering Map (Section 0)
├── tech.md                  # stack & coding standards
├── structure.md             # architecture & directory structure
└── details/                 # optional: steering for specific cases, one topic per file
```

Each `{steering_dir}` serves a single project.

### Read steering

When a skill/flow says "read steering": read `{steering_dir}/product.md` (the entry point). Other steering files (`tech.md`, `structure.md`, `details/*.md`) are read only when the current work matches the "When to read" column in `product.md` Section 0 (Steering Map); when writing or changing code, always read `tech.md` and `structure.md`.

## Spec directory structure

```
{specs_dir}/
└── {spec}/                        ← {spec_dir}
    ├── requirements.md            # spec-dev skill — spec flow
    ├── design.md
    ├── tasks.md
    ├── plan_{plan}.md             # spec-dev skill — quick flow plan
    ├── fixbug_{bug}.md            # spec-dev skill — quick flow fixbug
    ├── cr_{cr}.md                 # spec-dev skill — quick flow cr
    ├── testcases/                 # testcase skill
    └── reviews/
        └── {task}-YYMMDD-HHmm.md  # review skill
```

Projects may place other requirement documents in `{spec_dir}` (SRS, BD, BRD, wireframes…). The plugin does not create these documents but can use them as input.

### Derived variables

| Variable | Value |
|----------|-------|
| `{spec}` | Spec directory name (kebab-case, e.g. `article-management`) |
| `{spec_dir}` | `{specs_dir}/{spec}` |
| `{plan}` / `{cr}` / `{bug}` | Quick Flow file name (kebab-case, e.g. `export-csv`, `login-timeout`) |

### Determine `{spec}`

Every artifact (including reviews, test cases, bug fixes, CRs) is always tied to a spec:
1. User names the spec → use it.
2. Not named → search `{specs_dir}/` for a spec matching the request (by directory name, requirement documents, related code). Found → announce the chosen spec.
3. No matching spec → create a new spec directory, announce the name to the user.

Each spec has one set of `requirements.md` / `design.md` / `tasks.md`. A new request belonging to a feature that already has a spec → update that set; a part large enough to implement separately → create a separate spec. Unsure → ask the user.

## Perspective (project viewpoints)

### What it is for

A perspective is the project's own viewpoint on **how to produce** a given artifact type, written and accumulated over time by the team: what to focus on, level of detail, terminology, naming conventions, common mistakes to avoid, what this project always/never does.

A perspective is **not** a source of requirements: do not add, remove or modify business requirements based on a perspective.

### File per artifact

| Artifact | Skill / flow | Perspective file |
|----------|--------------|------------------|
| Review report | `review` | `{perspective_dir}/review.md` |
| Test case | `testcase` | `{perspective_dir}/testcase.md` |
| Steering (`product.md`, `tech.md`, `structure.md`) | `spec-dev` — steering flow | `{perspective_dir}/steering.md` |
| `requirements.md` | `spec-dev` — spec flow | `{perspective_dir}/spec/requirements.md` |
| `design.md` | `spec-dev` — spec flow | `{perspective_dir}/spec/design.md` |
| `tasks.md` | `spec-dev` — spec flow | `{perspective_dir}/spec/task.md` |
| Plan | `spec-dev` — quick flow `plan` | `{perspective_dir}/spec/plan.md` |
| Change request | `spec-dev` — quick flow `cr` | `{perspective_dir}/spec/cr.md` |
| Fix bug | `spec-dev` — quick flow `fixbug` | `{perspective_dir}/spec/fixbug.md` |

### When to read

- Read **right before drafting** the artifact, after reading the inputs (requirements, spec, steering, code to review). Do not read at the start of the session.
- Flows that create multiple artifacts (e.g. `requirements.md` → `design.md` → `tasks.md`): read each artifact's perspective file right before drafting that artifact.
- Updating an existing artifact: still read the perspective, but apply it only to the part being edited — do not rewrite other parts just to match the perspective.
- File does not exist → skip it, do not ask the user, do not create an empty file.
- Skills may create/edit perspectives when needed (e.g. `retro` writes lessons from retro logs). New files start with heading `# Perspective — {artifact}`. After writing, tell the user the file and what was written.

### Precedence on conflict

1. The user's direct request in the current session.
2. Mandatory skill rules: Red Flags, Gates, output format and structure, templates.
3. The feature's source of truth: requirement documents, approved specs, steering.
4. **Perspective.**
5. Default guidance and best practices in the skill's `references/`.

A perspective only overrides item 5. When skipping a point in a perspective because it conflicts with items 1–3, note the reason briefly in the artifact's Open Questions / notes.

### How to apply

- Adapt it to the feature at hand; do not copy the perspective verbatim into the artifact.
- Points in the perspective unrelated to the current feature → skip them.
- Checklist items in the perspective → use them as an extra checklist in the skill's self-review / quality gate step.

## Actions requiring confirmation

Reading files, running check/export scripts, and running the project's lint/test commands are allowed on your own. The actions below are hard to undo or affect things outside the document being drafted, so stop and ask the user first:

- **Installing packages** (`pip install`, `npm install`…): script reports a missing package → report the package name and install command, wait for the user's approval. User declines → stop the step that needs that script and report back.
- **Editing or overwriting an existing document in place** (steering, spec set, plan file, test cases): before the first write in a run, check whether the file is tracked in git (`git ls-files --error-unmatch {file}`). Not tracked in git → ask the user before editing and suggest committing first, because editing in place loses the previous version. Do not create backup files next to the original (easy to mistake for the current version).
- **Deleting approved files or content** — list what will be deleted, delete only what the user confirms.

## Example `aidlc.config.yml`

Full sample file: `aidlc.config.yml` (in the same directory as this file). Only declare keys you want to override:

```yaml
specs_dir: specs
steering_dir: steering
```
