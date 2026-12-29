# Changelog

Notable changes to the `aidlc-lite:spec-dev` skill. Format based on [Keep a Changelog](https://keepachangelog.com/), versioned with [Semantic Versioning](https://semver.org/).

## [1.0.0]

Split from the `develop 12.0.1` skill of the `aidlc` plugin 0.11.1.

### Changed

- **Skill renamed `develop` → `spec-dev`**.
- **One `{steering_dir}` for one project** (steering-flow.md): `product.md`, `tech.md`, `structure.md`, `details/` sit directly in `docs/steering/`.
- **One spec, one document set** (spec-flow.md, quick-flow.md): requirements, design, tasks, plan, cr, fixbug sit directly in `docs/specs/{spec}/`.
- **`requirements.md` is always written in full** (templates/requirements.md): source documents are only input, recorded in `based-on`.

### Removed

- **`overview.md`, the `{project}/` tier, `details/{detail}/`**, the `projects` field and the `[{project}]` labels.
- **The base-on mechanism** (delta form, scope slice).
