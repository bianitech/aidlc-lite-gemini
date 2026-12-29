# Quality Checklist — Steering Flow

## 1. Steering drafting (general operations)

- [ ] Repo discovery done before drafting or updating.
- [ ] `{steering_dir}/` has `product.md`, `tech.md`, `structure.md`.
- [ ] Required sections are filled; inapplicable optional sections are removed.
- [ ] Boundaries are correct; global rules use `GBR-XXX`.
- [ ] **Generalization** (`steering-flow.md` § Generalization): written as rules/patterns, not listing existing features, modules, screens. Test: adding a new feature that follows the steering requires no edits to the main files.
- [ ] Specific but important cases and catalogs that grow with features live in `details/`; they do not contradict the rules in the main files.
- [ ] `product.md` Section 0 (Steering Map) lists `tech.md`, `structure.md` and every `details/` file, each with a specific "When to read".
- [ ] Contains no endpoint/DTO/schema/acceptance criteria or feature-only rules.
- [ ] `scripts/check_doc.py` passes (no leftover placeholders, template comments).
- [ ] Cross-model quality gate applied (if complexity requires it).
- [ ] User confirms before moving to the next file.

## 2. Steering maintenance (general operations)

- [ ] Change scope classified (small vs. large).
- [ ] Only relevant sections updated; existing dialect preserved.
- [ ] User confirms before deleting steering content.
- [ ] Consistency checked across `product.md`, `tech.md`, `structure.md`.
- [ ] Quality gate applied for large changes.

## 3. Specific checklist — product.md

- [ ] Glossary (Section 3) is the single standard, with no internal conflicts
- [ ] Glossary only contains core terms used across many features
- [ ] Global business rules (Section 5) apply to ≥ 2 features, with a stable GBR-XXX ID
- [ ] `details/entity-map.md` (if any) only has name/state/relationship — no detailed attributes

## 4. Specific checklist — tech.md

- [ ] Contains only project-specific conventions — no generic best practices copied in (clean code, OWASP, async/await…)
- [ ] All code examples (including `details/code-examples.md`) are generic patterns, not the design of 1 specific feature
- [ ] Forbidden patterns do not conflict with Coding Standards
- [ ] Approved Libraries do not list multiple choices for the same purpose

## 5. Specific checklist — structure.md

- [ ] Directory Structure, Module Responsibilities, Dependency Matrix are described by module type / layer / placeholder — not listing each existing module, feature
- [ ] Answers "where does a new component type (not yet in the code) go, and what does it depend on"
- [ ] Feature scaffolding (Section 10) is a placement pattern — not an implementation plan
- [ ] Dependency Matrix has no cycles (circular dependency)
- [ ] File Placement Rules match the declared Directory Structure (Section 2)
