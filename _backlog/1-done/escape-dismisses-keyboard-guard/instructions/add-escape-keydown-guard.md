# Instructions: add-escape-keydown-guard

**Plan:** `escape-dismisses-keyboard-guard`

**Iteration Id:** `add-escape-keydown-guard`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render the report to `$PLAN/instructions/add-escape-keydown-guard__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:`, include the feedback sections in the report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face and up to 3 bullet points (done `add-escape-keydown-guard`, created artefacts, thumbs up). The full trail belongs in the report.

## Path Variables

| Variable         | Path                                                      | Purpose                               |
| ---------------- | --------------------------------------------------------- | ------------------------------------- |
| `$WORKSPACE`     | Workspace root                                            | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                          | Repository root.                      |
| `$PLAN`          | `$PROJECT/_backlog/3-now/escape-dismisses-keyboard-guard` | Plan, instructions, and report files. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                            | Native cancel handling and tests.     |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables`                         | Headless dialog keyboard guard.       |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `add-escape-keydown-guard`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Make `escapeDismisses={false}` block Escape at the keyboard boundary so repeated key presses never reach native dialog cancellation. Keep `sticky`'s existing native one-request suppression unchanged.

## Mandatory Reading

- ::READ `$PROJECT/_guide.md` — repository workflow and package conventions.
- ::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — commit-message rules.
- ::READ `$WORKSPACE/.agents/skills/render-template/SKILL.md` — render the mandatory report.
- ::READ `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` — report structure.
- ::READ `$MODAL_CONTEXT/_guide.md` — package verification instructions.
- ::READ `$COMPOSABLES/_guide.md` — package verification instructions.
- ::READ `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts` — current `cancel` handling.
- ::READ `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.test.ts` — current native Escape and sticky tests.
- ::READ `$COMPOSABLES/src/modal/controllers/ModalDialog/createModalDialog.ts` — headless dialog root composition.

Follow any further mandatory-reading directives in these files. If a required file cannot be read, stop and REPORT A BLOCKER.

## Operating Instructions

### Setting Up

Run `npm ci` from `$PROJECT` if dependencies are not installed.

### Verifying Step

Run `npm run ci` from `$MODAL_CONTEXT` and `$COMPOSABLES`.

### Verifying Completion

Run `npm run ci` from `$MODAL_CONTEXT` and `$COMPOSABLES`; verify repeated Escape and the unchanged sticky contract.

### Writing Commit Message

Use the provided commit message exactly. Do not push.

## Changes

Move the `escapeDismisses={false}` opt-out to a keyboard guard in the headless dialog controller, preserve sticky cancellation, and add focused regression coverage.

- Step 1 / 2 — Separate native sticky cancellation from the keyboard guard and test repeated Escape.
- Step 2 / 2 — Commit `add-escape-keydown-guard`.

## Steps

### Step 1 / 2 — Add the Escape keyboard guard and regression coverage

In `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`, make `escapeDismissalSuppressed()` depend only on `sticky()`. Preserve `preventDefault()` for sticky native `cancel` events and keep `onCancel` from firing for those suppressed requests.

In `$COMPOSABLES/src/modal/controllers/ModalDialog/createModalDialog.ts`, compose a conditional `onKeyDown` handler onto the dialog `$root` when `escapeDismisses === false`. For `Escape`, call `preventDefault()` and `stopImmediatePropagation()` so native `cancel` is not produced. Do not intercept other keys, add a focus trap, or change Enter/Space handling. Preserve explicit `close()`.

Add focused tests using the existing package test conventions. Exercise at least two Escape keydown events with the opt-out and verify each is prevented, native cancel/onCancel is not reached, the dialog remains open, and explicit close still works. Retain the context tests proving sticky still suppresses its native cancel request. Run `npm run ci` from `$MODAL_CONTEXT` and `$COMPOSABLES`.

### Step 2 / 2 — Commit the guard and tests

---

#### Commit: `add-escape-keydown-guard`

**Policy:** NOPUSH — create the commit and proceed, but do not push it.

**Message:**

fix(modal-dialog): Block Escape key when escapeDismisses is false.

## Final Verification

**Instructions:**

- Verify repeated Escape keydown events are prevented before native `cancel` and do not close the dialog.
- Verify `sticky` still suppresses native cancellation and explicit close still works.
- Verify no focus trap or unrelated key handling was added.
- Run `npm run ci` in `$MODAL_CONTEXT` and `$COMPOSABLES`.
- Verify the commit follows the NOPUSH policy; do not push.
- Report according to the "How to Report Back to the Delegator" instructions.
