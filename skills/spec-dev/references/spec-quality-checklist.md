# Quality Checklist — Spec Flow

## 1. General self-review (all phases)

- Does the content respect the steering ↔ spec boundary (`references/document-conventions.md` §1)?
- Are all IDs stable and traceable?
- Are there unsupported assumptions (content without evidence from the brief/steering/code)?
- Is the language consistent with the `product.md` glossary?
- Does `scripts/check_doc.py` pass (no leftover placeholders, template comments)?

## 2. Exit criteria — requirements.md

- [ ] User Stories and acceptance criteria meet criteria U1–U5, C1–C20 in `references/requirements-criteria.md`; criteria are not wrapped in a code block.
- [ ] No conflicting requirements (manually scan all of Section 4).
- [ ] `requirements.md` is self-contained: covers all requirements of the feature, without replacing content by pointing to source documents.
- [ ] `requirements.md` does not contain schema/endpoint contracts/component trees (they belong in `design.md`).

## 3. Exit criteria — design.md

- [ ] Every technical decision traces to `Requirement N` / `GBR-XXX`.
- [ ] No scope beyond the approved `requirements.md`.
- [ ] Error Handling (Section 6) is the single source for Error Codes — Sections 3/4 only reference them.
- [ ] Important decisions use the correct Context/Options/Decision/Rationale format (see `templates/design.md` Section 1).

## 4. Exit criteria — tasks.md

- [ ] Each task group has a Checkpoint; each subtask has a Verify — no duplicated content between the two tiers.
- [ ] The Final Verification Checklist copies all acceptance criteria from `requirements.md`, without reinterpreting them.
- [ ] Tasks are ordered by the correct dependencies.
- [ ] No task outside the scope of the approved `design.md`.

## 5. Spec drafting — operation checklist

- [ ] Requirements are numbered `Requirement N` and testable; each requirement follows the exact order User Story → Acceptance Criteria. Criteria as a numbered list (not wrapped in a code block), per `references/requirements-criteria.md`. `GBR-XXX` only references global rules.
- [ ] Design traces to requirements/GBR; tasks are ordered and traceable.
- [ ] Depth matches complexity; no sections/tasks generated without evidence.
- [ ] Cross-model quality gate applied (if complexity requires it).
- [ ] User confirms before each subsequent artifact.

## 6. Spec implementation — operation checklist

- [ ] Steering has been read and followed.
- [ ] Requirements and design have been consulted; `tasks.md` governs the order.
- [ ] Checkboxes are updated; verification at checkpoints/at the end has been run.
- [ ] **Quality Gate:** Code self-checked against `references/code-criteria.md`; all items pass before reporting completion.
