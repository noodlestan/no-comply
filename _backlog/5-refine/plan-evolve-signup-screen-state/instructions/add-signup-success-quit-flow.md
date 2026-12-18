# Instructions: `add-signup-success-quit-flow`

**Plan:** `evolve-signup-screen-state`

**Iteration Id:** `add-signup-success-quit-flow`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$DOMAINS/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/add-signup-success-quit-flow__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `add-signup-success-quit-flow`, created artefacts, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

All file references in this instructions file use these variables — never bare filesystem paths.

| Variable               | Resolved Path                                                | Purpose                                        |
| ---------------------- | ------------------------------------------------------------ | ---------------------------------------------- |
| `$WORKSPACE`           | Workspace root provided by the session                       | Workspace context and planning conventions.    |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                                 | Workflow, structure, and template references.  |
| `$PROJECT`             | Project checkout provided by the session                     | No Comply repository and shared code packages. |
| `$PLAN`                | `$PROJECT/_backlog/5-refine/plan-evolve-signup-screen-state` | This plan's artefact directory.                |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                             | Signup screen and browser-preview application. |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                                  | Standard UI form and Select components.        |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                            | Headless form controller.                      |

## Working Agreements

The plan workflow runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** Only a light confirmation is expected: a happy face and up to 3 bullet points — done `add-signup-success-quit-flow`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Replace logging-only completion with an in-memory signed-in state and a confirmed quit path using the established native ModalDialog lifecycle, without authentication or persistence.

## Mandatory Reading

- Guide: No Comply — `$PROJECT/_guide.md`
- Guide: Standard UI Demo — `$APP_DEMO/_guide.md`
- Guide: Standard UI — `$PACKAGE_STANDARD_UI/_guide.md`
- Guide: Solid Composables — `$PACKAGE_COMPOSABLES/_guide.md`
- Convention: Writing Commit Message — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`
- Pattern: Existing Quit App Dialog — `$APP_DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx`
- Signup page — `$APP_DEMO/src/app/screens/AppHomeScreen/pages/SignupPage/SignupPage.tsx`
- Signup form — `$APP_DEMO/src/app/screens/AppHomeScreen/forms/SignupForm/SignupForm.tsx`
- Shared Select — `$PACKAGE_STANDARD_UI/src/input/components/Select/Select.tsx`
- Headless form controller — `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts`
- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$WORKSPACE/`:

```bash
npm ci # to install dependencies.
```

### Operating Instructions: Writing Commit Message

Follow `$WORKSPACE/knowledge/conventions/writing-commit-message.art`. Keep the message under 120 characters and bullet lines under 100 characters.

### Operating Instructions: Verifying Step

When changes are made to `$PROJECT`, run from `$PROJECT/`:

```bash
npm run ci # lint, build and test
```

### Operating Instructions: Verifying Completion

When changes are made to `$PROJECT`, run from `$PROJECT/`:

```bash
npm run ci # lint, build and test
```

---

## Changes

Add a demonstrative signed-in state and a confirmed quit flow while keeping everything local to the demo page:

- Step 1 / 5 — Add page-local signed-in state
- Step 2 / 5 — Render signed-in content
- Step 3 / 5 — Add confirmed quit through ModalDialog
- Step 4 / 5 — Verify browser-preview completion and quit paths
- Step 5 / 5 — Commit `add-signup-success-quit`

## Steps

### Step `1 / 5` — Add page-local signed-in state

In `$APP_DEMO/src/app/screens/AppHomeScreen/pages/SignupPage/SignupPage.tsx`, replace the logging-only `handleFormComplete` behavior with a page-local signal. Every handled submit sets the signal to the successful/signed-in state regardless of field values. Do not add auth services, localStorage, session storage, or navigation.

### Step `2 / 5` — Render signed-in content

Render a simple signed-in state when the signal is true. Keep it inside the existing `BasePage` structure and make the current state obvious in the browser preview. Retain the ability to reset to the signup form without a page reload.

### Step `3 / 5` — Add confirmed quit through ModalDialog

Add a quit button that opens a standard-ui `ModalDialog` asking for confirmation. Follow `$APP_DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx`: render conditionally so the modal unmounts after close, update state from `onClose`, render dialog content through `children={({ dialog }) => ...}`, and use the `tsx-view-target` conventions. On cancel, keep the signed-in state. On confirmation, close the dialog and reset the page-local signal to return to the signup form.

### Step `4 / 5` — Verify browser-preview completion and quit paths

In the browser preview, submit both empty and populated forms and verify each renders the signed-in state. Open the quit dialog, then run cancel and confirm in separate runs; verify the dialog closes/unmounts and the signed-in state is retained on cancel or reset on confirm.

#### Commit: `add-signup-success-quit`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
build(page-signup): Render signed-in state with confirmed quit.

- Add page-local successful-submit state.
- Confirm quitting through the established ModalDialog lifecycle.
```

---

## Final Verification

**Instructions:**

- Verify the commit was created according to the NOPUSH policy and was not pushed.
- Verify submit always renders signed-in state for both empty and populated forms.
- Verify quit confirmation uses the native `ModalDialog` lifecycle and unmounts after close.
- Verify cancel retains signed-in state and confirm returns to the signup form.
- Verify no authentication, persistence, or navigation was introduced.
- Execute the **Verifying Step** and **Verifying Completion** instructions in the Operating Instructions section.
- Report according to the "How to Report Back to the Delegator" instructions.
