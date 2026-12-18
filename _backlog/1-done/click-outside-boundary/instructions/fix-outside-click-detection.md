# Instructions: fix-outside-click-detection

**Plan:** `click-outside-boundary`

**Iteration Id:** `fix-outside-click-detection`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render the report to `$PLAN/instructions/fix-outside-click-detection__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:`, include the feedback sections in the report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face and up to 3 bullet points (done `fix-outside-click-detection`, created artefacts, thumbs up). The full trail belongs in the report.

## Path Variables

| Variable         | Path                                             | Purpose                               |
| ---------------- | ------------------------------------------------ | ------------------------------------- |
| `$WORKSPACE`     | Workspace root                                   | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                 | Repository root.                      |
| `$PLAN`          | `$PROJECT/_backlog/3-now/click-outside-boundary` | Plan, instructions, and report files. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                   | Modal click-boundary implementation.  |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                      | Public ModalDialog documentation.     |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `fix-outside-click-detection`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Make `clickOutsideDismisses` dismiss only true backdrop clicks. Clicks on the dialog's empty surface and its content must not close it, and the opt-out must continue to block backdrop dismissal.

## Mandatory Reading

- ::READ `$PROJECT/_guide.md` — repository workflow and package conventions.
- ::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — commit-message rules.
- ::READ `$WORKSPACE/.agents/skills/render-template/SKILL.md` — render the mandatory report.
- ::READ `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` — report structure.
- ::READ `$MODAL_CONTEXT/_guide.md` — package verification instructions.
- ::READ `$STANDARD_UI/_guide.md` — package verification instructions.
- ::READ `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts` — existing click handling.
- ::READ `$STANDARD_UI/README.md` — current public dismissal-prop documentation.

Follow any further mandatory-reading directives in these files. If a required file cannot be read, stop and REPORT A BLOCKER.

## Operating Instructions

### Setting Up

Run `npm ci` from `$PROJECT` if dependencies are not installed.

### Verifying Step

Run `npm run ci` from each changed package directory: `$MODAL_CONTEXT` and `$STANDARD_UI`.

### Verifying Completion

Run `npm run ci` from `$MODAL_CONTEXT` and `$STANDARD_UI`; confirm the README definition matches the implemented boundary.

### Writing Commit Message

Use the provided commit message exactly. Do not push.

## Changes

Replace the target-only click test with a geometry-based boundary and document the public meaning of outside click.

- Step 1 / 2 — Implement the bounding-rectangle boundary and update the public documentation.
- Step 2 / 2 — Commit `fix-outside-click-detection`.

## Steps

### Step 1 / 2 — Implement the boundary and document it

In `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`, keep the existing `clickOutsideDismisses !== false` opt-out. When the click target is the dialog element, compare `clientX` and `clientY` with `targetEl.getBoundingClientRect()`. Close only when the point is outside the rectangle; a click anywhere inside the dialog rectangle, including empty surface, must not close it. Preserve explicit `close()` behaviour and listener cleanup.

Use the diagnostic evidence if available, but this instruction is complete without a separate report: the required policy is to distinguish the backdrop geometrically. Do not add a wrapper or change the public render-prop API. If the browser evidence shows the rectangle is insufficient, REPORT A BLOCKER rather than substituting a different public boundary.

In `$STANDARD_UI/README.md`, define outside click as a click on the backdrop outside the dialog's bounding rectangle. State that clicks on dialog surface/content do not dismiss and that `clickOutsideDismisses={false}` disables backdrop dismissal.

Run `npm run ci` from `$MODAL_CONTEXT` and `$STANDARD_UI`.

### Step 2 / 2 — Commit the implementation

---

#### Commit: `fix-outside-click-detection`

**Policy:** NOPUSH — create the commit and proceed, but do not push it.

**Message:**

fix(modal-dialog): Distinguish backdrop clicks from dialog surface clicks.

## Final Verification

**Instructions:**

- Verify clicks inside the dialog rectangle do not call `close()`, and backdrop clicks outside it do.
- Verify `clickOutsideDismisses={false}` still blocks backdrop dismissal and explicit close still works.
- Verify the README definition matches the implemented boundary.
- Verify the commit follows the NOPUSH policy; do not push.
- Run `npm run ci` in each changed package and report the results.
- Report according to the "How to Report Back to the Delegator" instructions.
