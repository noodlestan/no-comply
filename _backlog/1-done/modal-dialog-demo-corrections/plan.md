# Plan: Correct ModalDialog Demo Examples

**ID:** `modal-dialog-demo-corrections`

**Status:** `DONE`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Make the playground a set of fewer, concrete use cases with accurate native-dialog prose and visible focus-trap behaviour.

**Description:** One demo-only iteration: remove the regression-only click-boundary example, put visual props first, keep one modal instance per example, clarify sticky's first-Escape behaviour and native focus containment, and rebuild the focus-trap example with two inputs and two side-by-side buttons.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable     | Resolved Path                                            | Purpose                     |
| ------------ | -------------------------------------------------------- | --------------------------- |
| `$WORKSPACE` | Current working directory                                | Workspace root directory.   |
| `$DOMAINS`   | `$WORKSPACE/.agents/domains`                             | Agent context files.        |
| `$PROJECT`   | `$WORKSPACE/checkouts/no-comply`                         | Repository root.            |
| `$PLAN`      | `$PROJECT/_backlog/1-done/modal-dialog-demo-corrections` | Plan and instruction files. |
| `$DEMO`      | `$PROJECT/apps/standard-ui-demo`                         | Demo examples.              |

## Summary

Correct the ModalDialog playground examples so each demonstrates a feature rather than a regression test, and so focus/sticky descriptions match native `<dialog>` behaviour. No library code or defaults change.

## Scope

### (Scope) Application: Standard UI Demo

**Record:** `$DEMO/_records/package.art`

**Role:** — Playground examples changed.

**Changes:**

- Remove the "Click boundary (short content)" example from the registry.
- Change the Sticky example description to state that the first Escape press is ignored and that native semantics can allow a later press to close.
- Reduce "Native focus (trapFocus off)" to one item and describe native containment plus focus restoration; do not claim a custom trap is active.
- Verify in the browser that Tab remains inside a default dialog and focus returns to the trigger on close.

**Dependencies:**

- None.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT/apps/standard-ui-demo` on the current corrective branch, with `/features/components/ModalDialog#main` and `/features/components/ModalDialog/playground` as verification surfaces.

## Context

### Upstream Work

- Plan: `click-outside-boundary` – `$PROJECT/_backlog/1-done/click-outside-boundary/plan.md` — added the click-boundary example now being removed from the demo.
- Plan: `escape-dismisses-keyboard-guard` – `$PROJECT/_backlog/1-done/escape-dismisses-keyboard-guard/plan.md` — established the sticky/Escape distinction.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`
- Commits – `$DOMAINS/commits/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Items:

| Iteration / Instructions                                                   | Status |
| -------------------------------------------------------------------------- | ------ |
| Iteration: Correct Demo Examples `./instructions/correct-demo-examples.md` | `DONE` |

### Iteration: Correct Demo Examples

**Id:** `correct-demo-examples`

**Status:** `DONE`

**Purpose:** Make the playground examples demonstrate features, not regressions, and describe native focus accurately.

**Description:** Demo-only edits in the shared example registry, plus browser verification of default focus containment.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, remove the "Click boundary (short content)" example entirely — it is a regression fixture, not a feature demo.
- Reorder the remaining examples so visual props come first: "All sizes" first, then the other concrete use cases.
- Keep at most one `ModalDialog` instance per example; explain variants in prose rather than rendering two instances side by side. "All sizes" may keep its size comparisons.
- Change the "Sticky" description to state that the first Escape press is ignored and that native `cancel` semantics can allow a later press to close; Confirm and Cancel remain the explicit dismissals.
- Reduce "Native focus (trapFocus off)" to one dialog instance and expand its description: native containment keeps Tab inside the page/dialog (browser chrome is outside its control), focus returns to the trigger on close, `trapFocus` is off, and `focusable` is inert without `trapFocus`.
- Rebuild the "Opt-in focus trap" example as one concrete form-like dialog instance containing **two input boxes and two side-by-side buttons**, so Tab movement between controls is visible. Remove the second trap/focusable instance and describe the `focusable` variant in prose instead.
- Expand descriptions across the remaining examples so each states its purpose, the relevant prop values, and the expected interaction in concrete terms.
- Keep `tsx-view-target` on `ModalDialog` and `children={…}` render props in every remaining example.
- Rebuild `$DEMO` and verify in the browser that Tab stays within the page and cycles through the trap example's four controls, and that focus returns to the trigger after close; capture evidence in the report.
- Run `npm run ci` from `$DEMO`.

**Instructions:** `./instructions/correct-demo-examples.md`

**Dependencies:**

- None.

#### Commits:

| ID                      | Repository / Checkout / Branch                    | Policy   | Hash    | Status      |
| ----------------------- | ------------------------------------------------- | -------- | ------- | ----------- |
| `correct-demo-examples` | No Comply / `$PROJECT` / `temp/dialog-corrective` | `NOPUSH` | a5eb265 | `COMMITTED` |

##### Commit: correct-demo-examples

**Repository:** No Comply

**Message:**

fix(modal-dialog-demo): Correct focus and sticky examples.

---

## Work

### Next

Plan the iteration to `READY` and write instructions; delegate only after confirmation.

### Blockers

- None.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from `$DEMO`.

### Operating Instructions: Verifying Completion

Rebuild `$DEMO` and verify the playground examples in the browser.

---

## Coordination

### Not In Scope

- **Changing `trapFocus` default** — no library default changes; native containment needs browser proof first.
- **Close-on-focus-loss** — conflicts with native modal semantics; separate design decision.
- **Library code changes** — demo-only iteration.

### Evidence

- No "Click boundary" example remains in the playground.
- Sticky description states that the first Escape press is ignored.
- Native-focus example has one item and verifies Tab containment plus focus restoration.

### Findings

- `createModalDialog.ts:23` composes `createFocusTrap` only when `trapFocus` is true.
- `createModalContext.ts` has no `focusout` listener, so focus-loss auto-dismiss does not exist.
- Native `showModal()` inertness keeps Tab inside the page/dialog but cannot control focus moving to browser chrome (for example DevTools); that is outside the page's reach.
- The opt-in trap demo needs multiple controls to make Tab movement observable; a single button cannot demonstrate it.

### Decisions

- **Demo-only scope** for this iteration.
- **`sticky` unchanged**; only its demo description is corrected.
- **No default change** to `trapFocus`.

### Knowledge to Update

- None.

### Follow Ups

- If browser testing proves Tab escapes a default dialog, create a separate plan to make the custom trap the default.
- **`focusable` remains on the three "All sizes" instances** — inert without `trapFocus`; deferred from review as a cosmetic inconsistency.

### Feedback

- None.
