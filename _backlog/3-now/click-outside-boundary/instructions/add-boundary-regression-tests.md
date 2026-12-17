# Instructions: add-boundary-regression-tests

**Plan:** `click-outside-boundary`

**Iteration Id:** `add-boundary-regression-tests`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render the report to `$PLAN/instructions/add-boundary-regression-tests__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:`, include the feedback sections in the report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face and up to 3 bullet points (done `add-boundary-regression-tests`, created artefacts, thumbs up). The full trail belongs in the report.

## Path Variables

| Variable         | Path                                             | Purpose                               |
| ---------------- | ------------------------------------------------ | ------------------------------------- |
| `$WORKSPACE`     | Workspace root                                   | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                 | Repository root.                      |
| `$PLAN`          | `$PROJECT/_backlog/3-now/click-outside-boundary` | Plan, instructions, and report files. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                   | Modal tests and click handling.       |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `add-boundary-regression-tests`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Add deterministic regression coverage proving that empty dialog surface and content clicks do not dismiss, backdrop clicks dismiss by default, and the opt-out blocks backdrop dismissal.

## Mandatory Reading

- ::READ `$PROJECT/_guide.md` — repository workflow and unit-test conventions.
- ::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — commit-message rules.
- ::READ `$WORKSPACE/.agents/skills/render-template/SKILL.md` — render the mandatory report.
- ::READ `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` — report structure.
- ::READ `$MODAL_CONTEXT/_guide.md` — package verification instructions.
- ::READ `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts` — implementation under test.
- ::READ `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.test.ts` — existing fixture and event tests.

Follow any further mandatory-reading directives in these files. If a required file cannot be read, stop and REPORT A BLOCKER.

## Operating Instructions

### Setting Up

Run `npm ci` from `$PROJECT` if dependencies are not installed.

### Verifying Step

Run `npm run ci` from `$MODAL_CONTEXT`.

### Verifying Completion

Run `npm run ci` from `$MODAL_CONTEXT` and confirm the geometry tests cover empty surface, backdrop, child, and opt-out behaviour.

### Writing Commit Message

Use the provided commit message exactly. Do not push.

## Changes

Extend the existing modal context tests with geometry-specific click cases.

- Step 1 / 2 — Add deterministic event-coordinate and dialog-rectangle coverage.
- Step 2 / 2 — Commit `add-boundary-regression-tests`.

## Steps

### Step 1 / 2 — Add geometry regression tests

Extend `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.test.ts`. Make the dialog fixture's `getBoundingClientRect()` deterministic and allow `dispatchClick` to set `clientX`/`clientY`. Cover all of these cases:

- A click whose target is the dialog and whose coordinates are inside its rectangle (the empty-surface case) does not close it.
- A click whose target is the dialog and whose coordinates are outside its rectangle (the backdrop case) closes by default.
- A click targeted at a child element does not close it.
- With `clickOutsideDismisses: false`, an outside/backdrop click does not close, while explicit `context.close()` still does.

Keep the tests independent of jsdom's default zero-sized geometry. Retain the existing lifecycle and listener-cleanup assertions. Run `npm run ci` from `$MODAL_CONTEXT`.

### Step 2 / 2 — Commit the regression tests

---

#### Commit: `add-boundary-regression-tests`

**Policy:** NOPUSH — create the commit and proceed, but do not push it.

**Message:**

fix(modal-dialog): Cover empty-surface click boundary.

## Final Verification

**Instructions:**

- Verify the tests distinguish inside-rectangle empty-surface clicks from outside-rectangle backdrop clicks.
- Verify child clicks and `clickOutsideDismisses={false}` remain non-dismissing and explicit close still works.
- Verify `npm run ci` passes from `$MODAL_CONTEXT`.
- Verify the commit follows the NOPUSH policy; do not push.
- Report according to the "How to Report Back to the Delegator" instructions.
