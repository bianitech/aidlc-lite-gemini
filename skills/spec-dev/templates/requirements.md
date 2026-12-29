---
name: requirements-{spec}
version: 1.0.0
description: {One-sentence summary of what this feature does — do not repeat Introduction content}
based-on: {Document path / URL}
author: {username}
created-at: {YYYY-MM-DD}
reviewer:
reviewed-at:
status: draft
---

# requirements.md — Feature Requirements

> **How to use this file:**
>
> - **Dev:** Write Introduction (Section 1) in a few sentences, then prompt AI to generate the entire file.
> - **AI generating this file:** Read steering before writing:
>   - `product.md` Section 2 (Actors) → use the correct persona in User Story
>   - `product.md` Section 3 (Glossary) → use the correct terms; do not redefine terms already there
>   - `product.md` Section 5 (Global Business Rules) → reference `GBR-XXX`, do not duplicate
>   - `structure.md` Section 0 (Project Type) → identify the project type
> - **AI generating this file:** This file specifies only **WHAT** and **WHY**. Do not write schema, endpoint contract, component tree, algorithms — those belong in `design.md`.
> - **AI generating this file:** Each requirement is a self-contained unit: user story + acceptance criteria. Do not repeat information across sections.
> - **AI generating this file:** User Stories and Acceptance Criteria are written per `references/requirements-criteria.md`. Criteria are a numbered list — **not wrapped in code blocks**.
> - **AI generating this file:** If there is a source requirement document → read it in full, record the path in `based-on` in the frontmatter, then write the full requirements here. Readers should not have to open the source document.
> - **AI generating this file:** Scale to complexity. Small features may use 1–2 requirements, skip Glossary/NFR/Integrations if not applicable.
> - **AI reading this file (when executing tasks):** This is the source of truth for WHAT and WHY. Each requirement has enough context to implement without extensive cross-referencing.
> - **Traceability:** `design.md` / `tasks.md` reference requirements via `Requirement N`, or `Requirement N.M` when pointing to a specific acceptance criterion. Requirement numbering stays stable — new requirements are appended, never renumbered.
> - **Sections marked `[REQUIRED]`:** Must be fully filled before presenting for user review. Agent does not begin creating `design.md` until `requirements.md` has `Status: Approved` or the user explicitly confirms in chat.
> - **Conditional sections:** Only add when applicable — do not leave empty sections as noise.
> - Before presenting for review: remove unfilled placeholders, template comments, unused sections.

---

## 1. Introduction `[REQUIRED]`

<!--
Provide a clear and concise summary of this feature: problem it solves, why it is needed, and feature scope.
-->

---

## 2. Glossary `[REQUIRED if feature has its own terms/actors/components]`

<!--
Define terminology and COMPONENT NAMES used throughout this document — the purpose is
to keep acceptance criteria concise without ambiguity.
Name components using Pascal_Snake_Case so criteria can reference them directly.

Should include: app/system, each screen/page/component appearing in criteria, actor/role,
fields or configuration flags that govern behavior.

E.g.:
- **Frontend_App**: Client-side SPA application
- **Organization_List_Page**: Page displaying the list of organizations
- **effective_relation_type**: Field from API response, representing user's effective permission on entity
- **allow_member_invite**: Flag in project settings, controlling invite member permission

Terms already defined in product.md Section 3 (Glossary) MUST NOT be redefined here.
Remove this entire section if the feature has no unique terms.
-->

- **{Term}**: {One-line definition}

---

## 3. Scope `[REQUIRED]`

<!--
Only list what is in scope.
Out of Scope: only add when there are items easily mistaken as in-scope but actually not covered (or put in Open Questions); do not list obvious items, none → drop Out of Scope entirely.
-->

-

---

## 4. Requirements `[REQUIRED]`

<!--
STRUCTURE OF EACH REQUIREMENT (in this exact order):
  ### Requirement N: <title>
  **User Story:**       ← actor + what they want + what they achieve, natural sentence
  #### Acceptance Criteria  ← numbered list, NOT wrapped in code block

Criteria for writing User Stories, Acceptance Criteria, and edge case suggestions:
`references/requirements-criteria.md`. The example below uses English markers;
documents in other languages use that language's markers (criteria C5–C6, C20).

Include field-level validation (required, format, min/max) — write directly
in the criterion, do not create a separate section.
-->

### Requirement 1: [Requirement title]

**User Story:** [Persona from product.md] wants to [specific action], so that [value delivered].

#### Acceptance Criteria

1. When [event], [component] [observable outcome, emphasizing the **phrase to verify**].
2. While [state], [component] [outcome].
3. If [error condition], [component] [error handling].
4. With [configuration], [component] [outcome].
5. [Component] [outcome that always holds, no condition].

**UI/UX notes:** *(remove this line if none)*

-

---

<!-- Repeat the block above for each requirement, numbering sequentially: Requirement 2, Requirement 3, ... -->

---

## 5. Non-Functional Requirements `[OPTIONAL]`

<!--
Only NFRs specific to this feature. General NFRs are already in tech.md.
Remove this section if there are no special NFRs.
Refs column: specify which requirement the NFR applies to (e.g.: Requirement 3, Requirement 5.2)
— prevents AI from applying it broadly across the entire feature when design.md designs performance/caching/security.
-->

| Type | Requirement | How to measure | Refs |
| ---- | ----------- | -------------- | ---- |
|      |             |                |      |

---

## 6. External Integrations `[OPTIONAL]`

<!--
Remove this section if the feature does not call/receive from external systems.
Only describe at business level: which system, for what purpose, direction of call. Endpoint/retry/timeout details belong in design.md.
-->

| System | Purpose | Call direction | Refs |
| ------ | ------- | -------------- | ---- |
|        |         |                |      |

---

## 7. Open Questions `[REQUIRED]`

<!--
Questions needing user confirmation before approval.
If none remain: write "None."
-->

- **OQ-01:** {Question}
