# Instructions: verify-click-boundary

**Plan:** `click-outside-boundary`

**Iteration Id:** `verify-click-boundary`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render the report to `$PLAN/instructions/verify-click-boundary__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:`, include the feedback sections in the report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face and up to 3 bullet points (done `verify-click-boundary`, created artefacts, thumbs up). The full trail belongs in the report.

## Path Variables

| Variable         | Path                                             | Purpose                               |
| ---------------- | ------------------------------------------------ | ------------------------------------- |
| `$WORKSPACE`     | Workspace root                                   | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                 | Repository root.                      |
| `$PLAN`          | `$PROJECT/_backlog/3-now/click-outside-boundary` | Plan, instructions, and report files. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                   | Click-boundary implementation/tests.  |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                      | Public ModalDialog package.           |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                 | Playground verification application.  |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `verify-click-boundary`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Show in the browser that empty dialog surface clicks do not dismiss, default backdrop clicks do, and the `clickOutsideDismisses={false}` opt-out blocks backdrop dismissal without disabling explicit close.

## Mandatory Reading

- ::READ `$PROJECT/_guide.md` — repository workflow and package conventions.
- ::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — commit-message rules.
- ::READ `$WORKSPACE/.agents/skills/render-template/SKILL.md` — render the mandatory report.
- ::READ `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` — report structure.
- ::READ `$DEMO/_guide.md` — demo setup and browser-verification instructions.
- ::READ `$MODAL_CONTEXT/_guide.md` — package verification instructions.
- ::READ `$STANDARD_UI/_guide.md` — package verification instructions.
- ::READ `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — existing ModalDialog playground examples.

Follow any further mandatory-reading directives in these files. If a required file cannot be read, stop and REPORT A BLOCKER.

## Operating Instructions

### Setting Up

Run `npm ci` from `$PROJECT` if dependencies are not installed.

### Verifying Step

Run `npm run ci` from `$MODAL_CONTEXT`, `$STANDARD_UI`, and `$DEMO`.

### Verifying Completion

Run `npm run ci` in all three scoped packages and verify the ModalDialog playground in a browser.

### Writing Commit Message

Use the provided commit message exactly. Do not push.

## Changes

Add a short-content playground example, capture the three dismissal outcomes, and verify all scoped packages.

- Step 1 / 2 — Add or update the ModalDialog playground example and verify its browser behaviour.
- Step 2 / 2 — Commit `verify-click-boundary`.

## Steps

### Step 1 / 2 — Add and verify the playground example

In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, add or update a ModalDialog example with short content that leaves visible empty dialog surface. Show both default `clickOutsideDismisses` behaviour and the `clickOutsideDismisses={false}` opt-out, with an explicit close action.

Run the relevant `npm run ci` checks from `$MODAL_CONTEXT`, `$STANDARD_UI`, and `$DEMO`. Open the ModalDialog playground in a browser and record evidence that:

- Clicking the empty dialog surface leaves the dialog open.
- Clicking the backdrop closes the default dialog.
- With `clickOutsideDismisses={false}`, a backdrop click leaves the dialog open.
- The explicit close action still works in both cases.

If the example cannot make the empty surface visible or the browser outcome differs from the intended boundary, REPORT A BLOCKER with the route and observed result.

### Step 2 / 2 — Commit the verification example

---

#### Commit: `verify-click-boundary`

**Policy:** NOPUSH — create the commit and proceed, but do not push it.

**Message:**

fix(modal-dialog): Verify outside-click boundary in playground.

## Final Verification

**Instructions:**

- Verify browser evidence covers empty surface, default backdrop, opt-out backdrop, and explicit close.
- Verify `npm run ci` passes in `$MODAL_CONTEXT`, `$STANDARD_UI`, and `$DEMO`.
- Verify the commit follows the NOPUSH policy; do not push.
- Report according to the "How to Report Back to the Delegator" instructions.
