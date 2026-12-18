# Instructions: verify-repeated-escape

**Plan:** `escape-dismisses-keyboard-guard`

**Iteration Id:** `verify-repeated-escape`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render the report to `$PLAN/instructions/verify-repeated-escape__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:`, include the feedback sections in the report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face and up to 3 bullet points (done `verify-repeated-escape`, created artefacts, thumbs up). The full trail belongs in the report.

## Path Variables

| Variable         | Path                                                      | Purpose                               |
| ---------------- | --------------------------------------------------------- | ------------------------------------- |
| `$WORKSPACE`     | Workspace root                                            | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                          | Repository root.                      |
| `$PLAN`          | `$PROJECT/_backlog/3-now/escape-dismisses-keyboard-guard` | Plan, instructions, and report files. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                            | Modal context implementation/tests.   |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables`                         | Headless dialog controller.           |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                               | Public ModalDialog package.           |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                          | Playground verification application.  |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `verify-repeated-escape`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Demonstrate that repeated Escape key presses cannot dismiss an `escapeDismisses={false}` dialog, while explicit close still works and `sticky` retains its existing behaviour.

## Mandatory Reading

- ::READ `$PROJECT/_guide.md` — repository workflow and package conventions.
- ::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — commit-message rules.
- ::READ `$WORKSPACE/.agents/skills/render-template/SKILL.md` — render the mandatory report.
- ::READ `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` — report structure.
- ::READ `$DEMO/_guide.md` — demo setup and browser-verification instructions.
- ::READ `$MODAL_CONTEXT/_guide.md` — package verification instructions.
- ::READ `$COMPOSABLES/_guide.md` — package verification instructions.
- ::READ `$STANDARD_UI/_guide.md` — package verification instructions.
- ::READ `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — existing Escape examples.

Follow any further mandatory-reading directives in these files. If a required file cannot be read, stop and REPORT A BLOCKER.

## Operating Instructions

### Setting Up

Run `npm ci` from `$PROJECT` if dependencies are not installed.

### Verifying Step

Run `npm run ci` from `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`.

### Verifying Completion

Run `npm run ci` in all four scoped packages and verify the ModalDialog playground in a browser.

### Writing Commit Message

Use the provided commit message exactly. Do not push.

## Changes

Update the Escape opt-out playground example, capture repeated-key evidence, and run final package verification.

- Step 1 / 2 — Update and browser-test the example.
- Step 2 / 2 — Commit `verify-repeated-escape`.

## Steps

### Step 1 / 2 — Update and verify the playground example

In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, update the `Escape dismissal opt-out` example and description to invite repeated Escape presses. Keep an explicit close action. Make clear that `escapeDismisses={false}` blocks the Escape key, rather than only one native close request.

Run `npm run ci` from `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`. In a browser, press Escape at least twice and verify the dialog stays open; then use the explicit close action and verify it closes. Also verify the `sticky` example remains unchanged. Record the browser route and evidence. If repeated Escape closes the dialog or explicit close fails, REPORT A BLOCKER.

### Step 2 / 2 — Commit the playground verification

---

#### Commit: `verify-repeated-escape`

**Policy:** NOPUSH — create the commit and proceed, but do not push it.

**Message:**

fix(modal-dialog): Verify repeated Escape opt-out in playground.

## Final Verification

**Instructions:**

- Verify two or more Escape presses leave the opted-out dialog open and explicit close still works.
- Verify the existing `sticky` behaviour is unchanged.
- Run `npm run ci` in `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`.
- Verify the commit follows the NOPUSH policy; do not push.
- Report according to the "How to Report Back to the Delegator" instructions.
