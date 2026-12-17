# Instructions: align-escape-dismissal-docs

**Plan:** `escape-dismisses-keyboard-guard`

**Iteration Id:** `align-escape-dismissal-docs`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render the report to `$PLAN/instructions/align-escape-dismissal-docs__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:`, include the feedback sections in the report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face and up to 3 bullet points (done `align-escape-dismissal-docs`, created artefacts, thumbs up). The full trail belongs in the report.

## Path Variables

| Variable         | Path                                                      | Purpose                               |
| ---------------- | --------------------------------------------------------- | ------------------------------------- |
| `$WORKSPACE`     | Workspace root                                            | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                          | Repository root.                      |
| `$PLAN`          | `$PROJECT/_backlog/3-now/escape-dismisses-keyboard-guard` | Plan, instructions, and report files. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                            | Context option documentation/tests.   |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                               | Public documentation and types.       |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `align-escape-dismissal-docs`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Document the distinct contracts: `sticky` suppresses a native close request, while `escapeDismisses={false}` blocks the Escape key before the native cancel event.

## Mandatory Reading

- ::READ `$PROJECT/_guide.md` — repository workflow and package conventions.
- ::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — commit-message rules.
- ::READ `$WORKSPACE/.agents/skills/render-template/SKILL.md` — render the mandatory report.
- ::READ `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` — report structure.
- ::READ `$MODAL_CONTEXT/_guide.md` — package verification instructions.
- ::READ `$STANDARD_UI/_guide.md` — package verification instructions.
- ::READ `$MODAL_CONTEXT/src/modals/contexts/Modal/types.ts` — context option and callback docs.
- ::READ `$STANDARD_UI/src/dialog/components/ModalDialog/types.ts` — public prop documentation.
- ::READ `$STANDARD_UI/README.md` — current dismissal-prop documentation.

Follow any further mandatory-reading directives in these files. If a required file cannot be read, stop and REPORT A BLOCKER.

## Operating Instructions

### Setting Up

Run `npm ci` from `$PROJECT` if dependencies are not installed.

### Verifying Step

Run `npm run ci` from `$MODAL_CONTEXT` and `$STANDARD_UI`.

### Verifying Completion

Run `npm run ci` from `$MODAL_CONTEXT` and `$STANDARD_UI`; confirm public text and tests agree on both Escape paths.

### Writing Commit Message

Use the provided commit message exactly. Do not push.

## Changes

Update public documentation and tests so they describe and preserve the different Escape-dismissal semantics.

- Step 1 / 2 — Correct README and type documentation, then align combined-prop tests.
- Step 2 / 2 — Commit `align-escape-dismissal-docs`.

## Steps

### Step 1 / 2 — Align docs and combined-prop tests

Update `$STANDARD_UI/README.md`, `$STANDARD_UI/src/dialog/components/ModalDialog/types.ts`, and `$MODAL_CONTEXT/src/modals/contexts/Modal/types.ts`:

- `sticky` continues to suppress the current native `cancel` request and does not change.
- `escapeDismisses={false}` blocks the Escape key at keydown, so no native `cancel` or `onCancel` callback is produced for that key.
- `onCancel` remains tied to unsuppressed native cancellation; explicit `close()` remains available for both opt-outs.
- Do not describe the two options as equivalent or say that repeated Escape can close an opted-out dialog.

Update relevant tests in `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.test.ts` for `sticky`, `escapeDismisses`, both flags together, and `onCancel`. Keep assertions consistent with the keydown guard introduced by the preceding iteration. Run `npm run ci` from `$MODAL_CONTEXT` and `$STANDARD_UI`.

### Step 2 / 2 — Commit the documentation and tests

---

#### Commit: `align-escape-dismissal-docs`

**Policy:** NOPUSH — create the commit and proceed, but do not push it.

**Message:**

fix(modal-dialog): Distinguish sticky from escapeDismisses semantics.

## Final Verification

**Instructions:**

- Verify the README and both type files distinguish native one-request suppression from keyboard-level blocking.
- Verify `onCancel` documentation and tests match the event behaviour.
- Run `npm run ci` in `$MODAL_CONTEXT` and `$STANDARD_UI`.
- Verify the commit follows the NOPUSH policy; do not push.
- Report according to the "How to Report Back to the Delegator" instructions.
