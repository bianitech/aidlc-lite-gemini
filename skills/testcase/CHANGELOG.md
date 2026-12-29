# Changelog

Notable changes to the `aidlc-lite:testcase` skill. Format based on [Keep a Changelog](https://keepachangelog.com/), versioned with [Semantic Versioning](https://semver.org/).

## [1.0.0]

Split from `testcase 8.0.1` of the `aidlc` 0.11.1 plugin.

### Changed

- **Accepts any source containing requirements** (SKILL.md): removed fixed source priority order; on conflicts, follow the user-specified source or apply the Gap Policy.
- **Removed per-detail scope** (SKILL.md): test case files are scoped to the whole spec or a business group.
