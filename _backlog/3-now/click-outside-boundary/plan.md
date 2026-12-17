# Plan: Fix ModalDialog Outside-Click Boundary

**ID:** `click-outside-boundary`

**Status:** `PLANNING`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Stop treating clicks on the dialog's empty surface as outside clicks while preserving true backdrop dismissal.

**Description:** Diagnose the current `ev.target === dialog` boundary, choose a content-aware boundary, implement it behind the existing `clickOutsideDismisses` prop, add regression coverage, and verify in the playground.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable         | Resolved Path                                    | Purpose                                |
| ---------------- | ------------------------------------------------ | -------------------------------------- |
| `$WORKSPACE`     | Current working directory                        | Workspace root directory.              |
| `$DOMAINS`       | `$WORKSPACE/.agents/domains`                     | Agent context files.                   |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                 | Repository root.                       |
| `$PLAN`          | `$PROJECT/_backlog/3-now/click-outside-boundary` | Plan, instructions, and reports.       |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                   | Click dismissal logic.                 |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                      | Dialog content styling and props docs. |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                 | Playground verification.               |

## Summary

`clickOutsideDismisses` currently treats any click whose target is the `<dialog>` element as outside. Native backdrop clicks do that, but so do clicks on empty dialog space below the content. This plan replaces that proxy with a boundary that distinguishes the backdrop from the dialog's own surface.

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

**Role:** — Optional content wrapper or geometry hook.

**Changes:**

- If the chosen boundary needs a DOM marker or content styling, add it without changing the public render-prop API.
- Document the exact definition of "outside click".

**Dependencies:**

- Context boundary decision.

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

- Plan: `modal-dialog-dismissal-props` – `$PROJECT/_backlog/3-now/modal-dialog-dismissal-props/plan.md` — introduced `clickOutsideDismisses` with the current target-based check.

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

| Iteration / Instructions                       | Status  |
| ---------------------------------------------- | ------- |
| Iteration: Diagnose Click Boundary             | `DRAFT` |
| Iteration: Fix Outside Click Detection         | `DRAFT` |
| Iteration: Add Boundary Regression Tests       | `DRAFT` |
| Iteration: Verify Click Boundary in Playground | `DRAFT` |

### Iteration: Diagnose Click Boundary

**Id:** `diagnose-click-boundary`

**Status:** `DRAFT`

**Purpose:** Confirm which element receives clicks on the empty dialog surface versus the backdrop.

**Description:** Diagnostic-only iteration: instrument click target and geometry, then decide the boundary strategy.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Add temporary logging of `ev.target`, `ev.currentTarget`, and client coordinates for clicks on backdrop, empty dialog surface, and dialog content.
- Confirm the reported behaviour with a short-content example.
- Choose between a content wrapper/geometry check and making content fill the dialog surface with overflow handling; record the rationale in the report.
- Remove temporary instrumentation.

**Dependencies:**

- None.

### Iteration: Fix Outside Click Detection

**Id:** `fix-outside-click-detection`

**Status:** `DRAFT`

**Purpose:** Implement the chosen boundary so only true backdrop clicks dismiss.

**Description:** Replace the current target proxy with the selected strategy.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Implement the boundary in `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`.
- If a DOM marker or content styling is needed, add it in `$STANDARD_UI` without changing the render-prop API.
- Preserve `clickOutsideDismisses={false}` and explicit close behaviour.

**Dependencies:**

- Diagnose Click Boundary.

#### Commits:

| ID                            | Repository / Checkout / Branch                         | Policy   | Hash  | Status     |
| ----------------------------- | ------------------------------------------------------ | -------- | ----- | ---------- |
| `fix-outside-click-detection` | No Comply / `$PROJECT` / `temp/click-outside-boundary` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: fix-outside-click-detection

**Repository:** No Comply

**Message:**

fix(modal-dialog): Distinguish backdrop clicks from dialog surface clicks.

### Iteration: Add Boundary Regression Tests

**Id:** `add-boundary-regression-tests`

**Status:** `DRAFT`

**Purpose:** Cover the gap left by the current content-child-only test.

**Description:** Add tests for empty-surface clicks, content clicks, backdrop clicks, and the opt-out.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Extend `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.test.ts` with a click dispatched directly on the dialog element's empty area that must not close.
- Keep the existing backdrop-click and child-content assertions.
- Verify `clickOutsideDismisses={false}` still blocks all outside dismissal.

**Dependencies:**

- Fix Outside Click Detection.

#### Commits:

| ID                              | Repository / Checkout / Branch                         | Policy   | Hash  | Status     |
| ------------------------------- | ------------------------------------------------------ | -------- | ----- | ---------- |
| `add-boundary-regression-tests` | No Comply / `$PROJECT` / `temp/click-outside-boundary` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: add-boundary-regression-tests

**Repository:** No Comply

**Message:**

fix(modal-dialog): Cover empty-surface click boundary.

### Iteration: Verify Click Boundary in Playground

**Id:** `verify-click-boundary`

**Status:** `DRAFT`

**Purpose:** Prove the fix visually with short dialog content.

**Description:** Add browser evidence and final verification.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Add a `$DEMO` example with short content leaving visible empty dialog surface.
- Capture browser evidence: empty-surface click keeps the dialog open; backdrop click closes it (default); opt-out blocks both.
- Run `npm run ci` in all scoped packages.

**Dependencies:**

- Add Boundary Regression Tests.

#### Commits:

| ID                      | Repository / Checkout / Branch                         | Policy   | Hash  | Status     |
| ----------------------- | ------------------------------------------------------ | -------- | ----- | ---------- |
| `verify-click-boundary` | No Comply / `$PROJECT` / `temp/click-outside-boundary` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: verify-click-boundary

**Repository:** No Comply

**Message:**

fix(modal-dialog): Verify outside-click boundary in playground.

---

## Work

### Next

Plan the iterations to `READY` and write instructions; delegate only after the current appearance worker and planned review cycles finish.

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

- **No solution committed yet** — the diagnostic iteration chooses between a content-aware boundary and making content fill the surface with overflow handling.
- **Public prop API unchanged.**

### Knowledge to Update

- `$STANDARD_UI/README.md` — define "outside click" precisely after implementation.

### Follow Ups

- None.

### Feedback

- None.
