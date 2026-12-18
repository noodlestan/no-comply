# Instructions: diagnose-click-boundary

**Plan:** `click-outside-boundary`

**Iteration Id:** `diagnose-click-boundary`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render the report to `$PLAN/instructions/diagnose-click-boundary__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:`, include the feedback sections in the report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face and up to 3 bullet points (done `diagnose-click-boundary`, created artefacts, thumbs up). The full trail belongs in the report.

## Path Variables

| Variable         | Path                                             | Purpose                               |
| ---------------- | ------------------------------------------------ | ------------------------------------- |
| `$WORKSPACE`     | Workspace root                                   | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                 | Repository root.                      |
| `$PLAN`          | `$PROJECT/_backlog/3-now/click-outside-boundary` | Plan, instructions, and report files. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                   | Modal click-boundary implementation.  |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                 | Browser verification application.     |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `diagnose-click-boundary`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Verify that browser click events on the backdrop, empty dialog surface, and dialog content can be distinguished by comparing click coordinates with the dialog's bounding rectangle. This is diagnostic work only; do not make or commit implementation changes.

## Mandatory Reading

- ::READ `$PROJECT/_guide.md` — repository workflow and package conventions.
- ::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — planning commit-message conventions; this iteration has no commit.
- ::READ `$WORKSPACE/.agents/skills/render-template/SKILL.md` — render the mandatory report.
- ::READ `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` — report structure.
- ::READ `$DEMO/_guide.md` — demo application setup and browser-verification guidance.
- ::READ `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts` — current `handleClick` implementation.

Follow any further mandatory-reading directives in these files. If a required file cannot be read, stop and REPORT A BLOCKER.

## Operating Instructions

### Setting Up

No dependency installation is needed for this diagnostic iteration. If the demo cannot run because dependencies are missing, run `npm ci` from `$PROJECT`.

### Verifying Step

Use the existing ModalDialog playground in `$DEMO`. Do not modify the source to add instrumentation; use browser event inspection or temporary DevTools instrumentation, then remove any DevTools-only instrumentation before reporting.

### Verifying Completion

Complete the browser diagnostic and report its evidence. No package build or commit is required because this iteration makes no tracked changes.

### Writing Commit Message

This iteration has no commit blueprint. Do not stage or commit changes.

## Changes

Confirm the observed browser boundary and report evidence without changing tracked files.

- Step 1 / 3 — Inspect the existing dialog click handler and locate the ModalDialog playground example.
- Step 2 / 3 — Compare event target and client coordinates for backdrop, empty surface, and content clicks against the dialog bounding rectangle.
- Step 3 / 3 — Record the browser evidence and any caveat in the report.

## Steps

### Step 1 / 3 — Inspect the existing click handler and playground

Read `handleClick` in `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts` and locate the existing ModalDialog examples in `$DEMO`. Identify a short-content example that leaves visible empty dialog surface. Do not edit tracked files.

### Step 2 / 3 — Verify the geometric boundary in the browser

Open the ModalDialog playground and capture clicks in three locations: the backdrop, empty dialog surface, and dialog content. For each click, record `event.target`, `clientX`/`clientY`, and the dialog's `getBoundingClientRect()` values. Confirm that backdrop coordinates fall outside the rectangle and empty-surface coordinates fall inside it. Content clicks should target content rather than the dialog root.

Use a temporary DevTools listener only if needed; remove it before finishing. If the browser does not produce the expected distinction, REPORT A BLOCKER with the observed values instead of changing the plan's chosen boundary.

### Step 3 / 3 — Record the diagnostic result

Record the browser, route, click locations, event targets, rectangle, and conclusion in the report. Do not create a commit or modify implementation files.

## Final Verification

**Instructions:**

- Verify no tracked source files were changed and no commit was created.
- Verify the evidence covers backdrop, empty dialog surface, and content clicks, and confirms whether the bounding rectangle distinguishes them.
- Report according to the "How to Report Back to the Delegator" instructions.
