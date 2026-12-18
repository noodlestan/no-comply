# Instructions: `regression-and-verification`

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `regression-and-verification`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/regression-and-verification__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points (done `regression-and-verification`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable         | Resolved Path                                     | Purpose                               |
| ---------------- | ------------------------------------------------- | ------------------------------------- |
| `$WORKSPACE`     | Current working directory                         | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                  | Repository root for all code changes. |
| `$PLAN`          | `$PROJECT/_backlog/3-now/modal-dialog-native-api` | Plan, instructions, and reports.      |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                    | Context regression tests.             |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables`                 | Controller regression tests.          |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                       | Component regression tests.           |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                  | Final playground verification.        |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Lock in the native lifecycle with regression tests and prove every acceptance criterion in the playground before the plan is integrated.

## Mandatory Reading

- Reports from all prior iterations in `./instructions/`.
- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$MODAL_CONTEXT/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — Commit message conventions.

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from the package being changed.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each of `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`; rebuild `$DEMO` and verify the playground route manually.

---

## Changes

- Step 1 / 6 — Add lifecycle regression tests
- Step 2 / 6 — Finalise playground examples
- Step 3 / 6 — Verify all interaction scenarios
- Step 4 / 6 — Verify stacked dialogs and `sticky`
- Step 5 / 6 — Run full CI in all four packages
- Step 6 / 6 — Commit `modal-dialog-regression`

## Steps

### Step `{1 / 6}` — Add lifecycle regression tests

Add focused tests where each package already has a test setup; if a package has no test files, do not introduce a new framework — record that in the report. Cover: ref/connect timing (`showModal()` not called from ref), open → close → reopen, `cancel`/Escape, `sticky` Escape resistance, and `onOpenChange` state sync.

### Step `{2 / 6}` — Finalise playground examples

In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, keep the `Basic usage`, `All sizes`, `sticky`, `focusable`, and nested-`<form>` examples. Confirm `tsx-view-target` remains on `ModalDialog` and render props use `children={…}` handler attributes. Confirm `ModalDialogDemo` remains the stateful container in `STATIC_SCOPE`.

### Step `{3 / 6}` — Verify all interaction scenarios

Rebuild `$DEMO`, open `/features/components/ModalDialog#main`, and verify: no connection error on first open; mouse, Space, and Enter each open the dialog once; Confirm, Cancel, and ESC close it; reopen works without `Close (immediate)`; harness state updates. Capture screenshots for the report.

### Step `{4 / 6}` — Verify stacked dialogs and `sticky`

Open two dialogs in sequence and verify the top layer stacking and Escape behaviour. Verify a sticky dialog ignores Escape but can be closed by its explicit action. Capture evidence in the report.

### Step `{5 / 6}` — Run full CI in all four packages

Execute `npm run ci` from `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`. Resolve any failure before committing.

### Step `{6 / 6}` — Commit `modal-dialog-regression`

---

#### Commit: `modal-dialog-regression`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
test(modal-dialog): Cover native open, close, cancel, and reopen lifecycle.
```

---

## Final Verification

**Instructions:**

- Verify every Evidence item in the plan is satisfied with a screenshot or test result.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
