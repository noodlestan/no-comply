# Plan: Guard Escape Key When escapeDismisses Is False

**ID:** `escape-dismisses-keyboard-guard`

**Status:** `DONE`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Make `escapeDismisses={false}` fully disable Escape dismissal while leaving `sticky` with its intentionally native one-request behaviour.

**Description:** Replace the shared `cancel`-event suppression for `escapeDismisses` with a keyboard guard in the headless dialog controller, realign docs/tests for the two distinct behaviours, and verify repeated Escape in the playground.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable         | Path                                                       | Purpose                          |
| ---------------- | ---------------------------------------------------------- | -------------------------------- |
| `$WORKSPACE`     | Workspace root                                             | Workspace root directory.        |
| `$DOMAINS`       | `$WORKSPACE/.agents/domains`                               | Agent context files.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                           | Repository root.                 |
| `$PLAN`          | `$PROJECT/_backlog/1-done/escape-dismisses-keyboard-guard` | Plan, instructions, and reports. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                             | Modal cancel handling.           |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables`                          | Headless dialog keydown guard.   |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                                | Public prop docs.                |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                           | Playground verification.         |

## Summary

`escapeDismisses={false}` currently shares the `cancel.preventDefault()` path with `sticky`, which only suppresses one platform close request; a second Escape is non-cancelable and closes the dialog. This plan gives `escapeDismisses` its own keyboard-level guard so repeated Escape never reaches the native `cancel` path, while `sticky` stays exactly as decided.

## Scope

### (Scope) Package: Solid Contexts

**Record:** `$MODAL_CONTEXT/_records/package.art`

**Role:** — Cancel handling simplified back to native-only for non-sticky dialogs.

**Changes:**

- Remove `escapeDismisses` from `escapeDismissalSuppressed()`; only `sticky()` continues to call `preventDefault()` on `cancel`.
- Keep `onCancel` firing for real dismissals only.

**Dependencies:**

- None.

### (Scope) Package: Solid Composables

**Record:** `$COMPOSABLES/_records/package.art`

**Role:** — New keyboard guard owned by the headless controller.

**Changes:**

- Add an `onKeyDown` handler to the dialog `$root` when `escapeDismisses === false`: for `Escape`, call `preventDefault()` and `stopImmediatePropagation()` so no native `cancel` is generated.
- Do not add a focus trap or alter Enter/Space handling.

**Dependencies:**

- Context cancel simplification.

### (Scope) Package: Standard UI

**Record:** `$STANDARD_UI/_records/package.art`

**Role:** — Public docs corrected.

**Changes:**

- Distinguish `sticky` (suppresses one platform request) from `escapeDismisses={false}` (blocks the Escape key entirely).
- Update `types.ts` JSDoc and `README.md`.

**Dependencies:**

- Headless guard.

### (Scope) Application: Standard UI Demo

**Record:** `$DEMO/_records/package.art`

**Role:** — Browser verification.

**Changes:**

- Add or update a playground example with `escapeDismisses={false}` and verify repeated Escape never closes the dialog.

**Dependencies:**

- Public docs and guard.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in the `$PROJECT` checkout across the four scoped packages, with the playground route as the verification surface.

## Context

### Upstream Work

- Plan: `modal-dialog-dismissal-props` – `$PROJECT/_backlog/1-done/modal-dialog-dismissal-props/plan.md` — introduced `escapeDismisses` and its current `cancel`-based implementation.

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

| Iteration / Instructions                                                                          | Status |
| ------------------------------------------------------------------------------------------------- | ------ |
| Iteration: Add Escape Keydown Guard `$PLAN/instructions/add-escape-keydown-guard.md`              | `DONE` |
| Iteration: Align Dismissal Semantics and Docs `$PLAN/instructions/align-escape-dismissal-docs.md` | `DONE` |
| Iteration: Verify Repeated Escape in Playground `$PLAN/instructions/verify-repeated-escape.md`    | `DONE` |

### Iteration: Add Escape Keydown Guard

**Id:** `add-escape-keydown-guard`

**Status:** `DONE`

**Purpose:** Block Escape at the keyboard boundary when `escapeDismisses={false}`.

**Description:** Move the opt-out out of the native `cancel` path and into the headless dialog's `keydown` handler.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `$PLAN/instructions/add-escape-keydown-guard.md`

**Changes:**

- In `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`, make `escapeDismissalSuppressed()` depend only on `sticky()`; remove `escapeDismisses` from that function.
- In `$COMPOSABLES/src/modal/controllers/ModalDialog/createModalDialog.ts`, add a conditional `onKeyDown` on `$root` when `escapeDismisses === false`; for `Escape`, call `preventDefault()` and `stopImmediatePropagation()`.
- Keep `sticky` behaviour unchanged.
- Add unit tests for repeated Escape with the opt-out.

**Dependencies:**

- None.

#### Commits:

| ID                         | Repository / Checkout / Branch                         | Policy   | Hash    | Status      |
| -------------------------- | ------------------------------------------------------ | -------- | ------- | ----------- |
| `add-escape-keydown-guard` | No Comply / `$PROJECT` / `temp/escape-dismisses-guard` | `NOPUSH` | 18ef665 | `COMMITTED` |

##### Commit: add-escape-keydown-guard

**Repository:** No Comply

**Message:**

fix(modal-dialog): Block Escape key when escapeDismisses is false.

### Iteration: Align Dismissal Semantics and Docs

**Id:** `align-escape-dismissal-docs`

**Status:** `DONE`

**Purpose:** Document the two distinct Escape behaviours accurately.

**Description:** Correct JSDoc and README so `sticky` and `escapeDismisses={false}` are not described as equivalent.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `$PLAN/instructions/align-escape-dismissal-docs.md`

**Changes:**

- Update `$STANDARD_UI/README.md` and both `types.ts` files: `sticky` suppresses one native close request; `escapeDismisses={false}` prevents the key event entirely.
- Clarify `onCancel` fires only for unsuppressed native dismissal with `sticky`, and never for `escapeDismisses={false}`.
- Update tests for combined props.

**Dependencies:**

- Add Escape Keydown Guard.

#### Commits:

| ID                            | Repository / Checkout / Branch                         | Policy   | Hash    | Status      |
| ----------------------------- | ------------------------------------------------------ | -------- | ------- | ----------- |
| `align-escape-dismissal-docs` | No Comply / `$PROJECT` / `temp/escape-dismisses-guard` | `NOPUSH` | a78f674 | `COMMITTED` |

##### Commit: align-escape-dismissal-docs

**Repository:** No Comply

**Message:**

fix(modal-dialog): Distinguish sticky from escapeDismisses semantics.

### Iteration: Verify Repeated Escape in Playground

**Id:** `verify-repeated-escape`

**Status:** `DONE`

**Purpose:** Prove repeated Escape cannot dismiss an Escape-opted-out dialog.

**Description:** Add browser evidence and final verification.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `$PLAN/instructions/verify-repeated-escape.md`

**Changes:**

- Update the `$DEMO` `escapeDismisses={false}` example to invite repeated Escape testing.
- Capture browser evidence that two or more Escape presses leave the dialog open and explicit close still works.
- Run `npm run ci` in all scoped packages.

**Dependencies:**

- Align Dismissal Semantics and Docs.

#### Commits:

| ID                       | Repository / Checkout / Branch                         | Policy   | Hash    | Status      |
| ------------------------ | ------------------------------------------------------ | -------- | ------- | ----------- |
| `verify-repeated-escape` | No Comply / `$PROJECT` / `temp/escape-dismisses-guard` | `NOPUSH` | 4e73fdd | `COMMITTED` |

##### Commit: verify-repeated-escape

**Repository:** No Comply

**Message:**

fix(modal-dialog): Verify repeated Escape opt-out in playground.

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

- **Sticky behaviour** — deliberately unchanged.
- **Outside-click boundary** — tracked in `click-outside-boundary`.

### Evidence

- Two or more Escape presses leave an `escapeDismisses={false}` dialog open.
- `sticky` still shows the native one-request behaviour.
- Explicit close works in both cases.

### Findings

- `escapeDismisses` currently shares `cancel.preventDefault()` with `sticky`, so it cannot survive a repeated Escape.
- Native `cancel` remains cancelable only while user activation allows it.

### Decisions

- **Keyboard-level guard** for `escapeDismisses={false}`.
- **`sticky` unchanged** by explicit user decision.

### Knowledge to Update

- `$STANDARD_UI/README.md`, `types.ts` in `$STANDARD_UI` and `$MODAL_CONTEXT`.

### Follow Ups

- Outside-click boundary is tracked in `click-outside-boundary`.

### Feedback

- None.
