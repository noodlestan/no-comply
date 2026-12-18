# Plan: Fix ModalDialog Outside-Click Boundary

**ID:** `click-outside-boundary`

**Status:** `DONE`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Stop treating clicks on the dialog's empty surface as outside clicks while preserving true backdrop dismissal.

**Description:** Confirm and implement a geometry-based boundary behind the existing `clickOutsideDismisses` prop, add regression coverage, and verify in the playground.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable         | Path                                              | Purpose                                |
| ---------------- | ------------------------------------------------- | -------------------------------------- |
| `$WORKSPACE`     | Workspace root                                    | Workspace root directory.              |
| `$DOMAINS`       | `$WORKSPACE/.agents/domains`                      | Agent context files.                   |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                  | Repository root.                       |
| `$PLAN`          | `$PROJECT/_backlog/1-done/click-outside-boundary` | Plan, instructions, and reports.       |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                    | Click dismissal logic.                 |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                       | Dialog content styling and props docs. |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                  | Playground verification.               |

## Summary

`clickOutsideDismisses` currently treats any click whose target is the `<dialog>` element as outside. Native backdrop clicks do that, but so do clicks on empty dialog space below the content. This plan uses the dialog's geometry to distinguish backdrop clicks from clicks inside its own surface.

## Scope

### (Scope) Package: Solid Contexts

**Record:** `$MODAL_CONTEXT/_records/package.art`

**Role:** — Click dismissal boundary changed.

**Changes:**

- Replace `ev.target === targetEl` with a boundary check that excludes the dialog's own empty surface.
- Keep `clickOutsideDismisses={false}` as a full opt-out.

**Dependencies:**

- None.

### (Scope) Package: Standard UI

**Record:** `$STANDARD_UI/_records/package.art`

**Role:** — Public API documentation and any required presentation support.

**Changes:**

- Keep the public render-prop API unchanged; add presentation support only if required by the geometry boundary.
- Document that only clicks outside the dialog's bounding rectangle count as outside clicks.

**Dependencies:**

- Geometry boundary implementation.

### (Scope) Application: Standard UI Demo

**Record:** `$DEMO/_records/package.art`

**Role:** — Verification with short content that leaves empty dialog space.

**Changes:**

- Add a playground example with short content so the empty surface is visible.
- Verify backdrop clicks still dismiss and empty-surface clicks do not.

**Dependencies:**

- Public implementation.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in the `$PROJECT` checkout, with the playground route as the browser verification surface.

## Context

### Upstream Work

- Plan: `modal-dialog-dismissal-props` – `$PROJECT/_backlog/1-done/modal-dialog-dismissal-props/plan.md` — introduced `clickOutsideDismisses` with the current target-based check.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.
- `render-template` – `$WORKSPACE/.agents/skills/render-template/SKILL.md` — instruction rendering.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`
- Commits – `$DOMAINS/commits/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Items:

| Iteration / Instructions                                                                       | Status  |
| ---------------------------------------------------------------------------------------------- | ------- |
| Iteration: Diagnose Click Boundary `$PLAN/instructions/diagnose-click-boundary.md`             | `READY` |
| Iteration: Fix Outside Click Detection `$PLAN/instructions/fix-outside-click-detection.md`     | `READY` |
| Iteration: Add Boundary Regression Tests `$PLAN/instructions/add-boundary-regression-tests.md` | `READY` |
| Iteration: Verify Click Boundary in Playground `$PLAN/instructions/verify-click-boundary.md`   | `READY` |

### Iteration: Diagnose Click Boundary

**Id:** `diagnose-click-boundary`

**Status:** `DONE`

**Purpose:** Confirm which element receives clicks on the empty dialog surface versus the backdrop.

**Description:** Confirm browser event targets and coordinates for backdrop, empty dialog surface, and content clicks, and validate the geometry-based boundary.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `$PLAN/instructions/diagnose-click-boundary.md`

**Changes:**

- Inspect the current `handleClick` boundary and confirm event targets and client coordinates for backdrop, empty dialog surface, and dialog content in the browser.
- Confirm that a bounding-rectangle check separates backdrop coordinates from points inside the empty dialog surface.
- Record the evidence and any browser-specific caveat in the report.

**Dependencies:**

- None.

### Iteration: Fix Outside Click Detection

**Id:** `fix-outside-click-detection`

**Status:** `DONE`

**Purpose:** Make only clicks outside the dialog's bounding rectangle dismiss it.

**Description:** Replace the target-only proxy with a geometry check that excludes the dialog's empty surface.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `$PLAN/instructions/fix-outside-click-detection.md`

**Changes:**

- In `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`, dismiss only when a click on the dialog element has coordinates outside `targetEl.getBoundingClientRect()`.
- Document the precise outside-click boundary in `$STANDARD_UI/README.md`.
- Add presentation support only if the geometry-based implementation requires it; do not change the public render-prop API.
- Preserve `clickOutsideDismisses={false}` and explicit close behaviour.

**Dependencies:**

- Diagnose Click Boundary.

#### Commits:

| ID                            | Repository / Checkout / Branch                         | Policy   | Hash    | Status      |
| ----------------------------- | ------------------------------------------------------ | -------- | ------- | ----------- |
| `fix-outside-click-detection` | No Comply / `$PROJECT` / `temp/click-outside-boundary` | `NOPUSH` | db8d437 | `COMMITTED` |

##### Commit: fix-outside-click-detection

**Repository:** No Comply

**Message:**

fix(modal-dialog): Distinguish backdrop clicks from dialog surface clicks.

### Iteration: Add Boundary Regression Tests

**Id:** `add-boundary-regression-tests`

**Status:** `DONE`

**Purpose:** Cover the gap left by the current content-child-only test.

**Description:** Add tests for empty-surface clicks, content clicks, backdrop clicks, and the opt-out.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `$PLAN/instructions/add-boundary-regression-tests.md`

**Changes:**

- Extend `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.test.ts` to cover an empty-surface click inside the mocked dialog bounds, a backdrop click outside those bounds, and a child-content click.
- Keep or update the existing backdrop-click assertion to provide explicit client coordinates and a deterministic `getBoundingClientRect()` fixture.
- Verify `clickOutsideDismisses={false}` still blocks all outside dismissal.

**Dependencies:**

- Fix Outside Click Detection.

#### Commits:

| ID                              | Repository / Checkout / Branch                         | Policy   | Hash    | Status      |
| ------------------------------- | ------------------------------------------------------ | -------- | ------- | ----------- |
| `add-boundary-regression-tests` | No Comply / `$PROJECT` / `temp/click-outside-boundary` | `NOPUSH` | f2c6280 | `COMMITTED` |

##### Commit: add-boundary-regression-tests

**Repository:** No Comply

**Message:**

fix(modal-dialog): Cover empty-surface click boundary.

### Iteration: Verify Click Boundary in Playground

**Id:** `verify-click-boundary`

**Status:** `DONE`

**Purpose:** Prove the fix visually with short dialog content.

**Description:** Add browser evidence and final verification.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `$PLAN/instructions/verify-click-boundary.md`

**Changes:**

- Add a `$DEMO` example with short content leaving visible empty dialog surface.
- Capture browser evidence: empty-surface click keeps the dialog open; backdrop click closes it (default); opt-out blocks both.
- Run `npm run ci` in all scoped packages.

**Dependencies:**

- Add Boundary Regression Tests.

#### Commits:

| ID                      | Repository / Checkout / Branch                         | Policy   | Hash    | Status      |
| ----------------------- | ------------------------------------------------------ | -------- | ------- | ----------- |
| `verify-click-boundary` | No Comply / `$PROJECT` / `temp/click-outside-boundary` | `NOPUSH` | 6495966 | `COMMITTED` |

##### Commit: verify-click-boundary

**Repository:** No Comply

**Message:**

fix(modal-dialog): Verify outside-click boundary in playground.

---

## Work

### Next

Delegate the READY instruction files when delegation is authorized.

### Blockers

- None.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from the package being changed.

### Operating Instructions: Verifying Completion

Run `npm run ci` in all scoped packages and verify the playground route in the browser.

---

## Coordination

### Not In Scope

- **Escape dismissal semantics** — tracked in `escape-dismisses-keyboard-guard`.
- **`sticky` behaviour** — unchanged.

### Evidence

- Clicks on empty dialog surface do not dismiss the dialog.
- Backdrop clicks dismiss by default and are blocked by `clickOutsideDismisses={false}`.
- Child-content clicks never dismiss.

### Findings

- `handleClick` uses `ev.target === targetEl` as the boundary, which conflates native backdrop clicks with clicks on the dialog's own empty surface.
- Existing tests only dispatch a click on a child element, so the gap was not caught.

### Decisions

- **Geometry boundary** — clicks are outside only when they fall beyond the dialog's bounding rectangle; the diagnostic iteration verifies this against browser events.
- **Public prop API unchanged.**

### Knowledge to Update

- `$STANDARD_UI/README.md` — define "outside click" precisely after implementation.

### Follow Ups

- None.

### Feedback

- None.
