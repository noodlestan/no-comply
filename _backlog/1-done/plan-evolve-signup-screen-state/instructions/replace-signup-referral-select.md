# Instructions: `replace-signup-referral-select`

**Plan:** `evolve-signup-screen-state`

**Iteration Id:** `replace-signup-referral-select`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$DOMAINS/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/replace-signup-referral-select__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `replace-signup-referral-select`, created artefacts, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

All file references in this instructions file use these variables — never bare filesystem paths.

| Variable               | Resolved Path                                             | Purpose                                        |
| ---------------------- | --------------------------------------------------------- | ---------------------------------------------- |
| `$WORKSPACE`           | Workspace root provided by the session                    | Workspace context and planning conventions.    |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                              | Workflow, structure, and template references.  |
| `$PROJECT`             | Project checkout provided by the session                  | No Comply repository and shared code packages. |
| `$PLAN`                | `$PROJECT/_backlog/3-now/plan-evolve-signup-screen-state` | This plan's artefact directory.                |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                          | Signup screen and browser-preview application. |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                               | Standard UI form and Select components.        |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                         | Headless form controller.                      |

## Working Agreements

The plan workflow runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** Only a light confirmation is expected: a happy face and up to 3 bullet points — done `replace-signup-referral-select`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Replace the referral `ListInputBox` with a labelled standard-ui `Select` that keeps pointer and keyboard selection consistent and bound to the signup form value.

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
- Standard Field composition — `$PACKAGE_STANDARD_UI/src/form/components/Field/Field.tsx`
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

Make referral selection consistent with standard-ui and usable by keyboard and pointer:

- Step 1 / 5 — Replace `ListInputBox` with standard-ui `Select`
- Step 2 / 5 — Add a visible accessible label
- Step 3 / 5 — Bind selected value to signup form state
- Step 4 / 5 — Verify pointer and keyboard selection in browser preview
- Step 5 / 5 — Commit `replace-signup-referral-select`

## Steps

### Step `1 / 5` — Replace `ListInputBox` with standard-ui `Select`

In `$APP_DEMO/src/app/screens/AppHomeScreen/forms/SignupForm/SignupForm.tsx`, replace the referral `ListInputBox` with the standard-ui `Select` component. Keep the existing referral options and selected-value handler. Do not add a parallel uncontrolled selection state.

### Step `2 / 5` — Add a visible accessible label

Wrap the Select with the standard `Field`/`FieldLabel` convention so the visible "Referral source" label is programmatically associated with the Select control. Keep existing Field conventions used by the signup form.

### Step `3 / 5` — Bind selected value to signup form state

Use the standard-ui Select API (`value` with `onValueChange`) to bind the selected option to `signupData().referralSource`. Ensure the selected option remains visible after both pointer and keyboard selection. Preserve the Select's native keyboard behavior without adding stop-propagation handlers that block navigation or selection.

### Step `4 / 5` — Verify pointer and keyboard selection in browser preview

In the browser preview, choose every referral option with pointer input and with keyboard navigation/confirmation. Verify the selected option remains visible and the signup form receives the same value for each option.

#### Commit: `replace-signup-referral-select`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
build(signup-form): Replace referral input with standard Select.

- Label the referral field and bind its selected value.
- Verify pointer and keyboard selection in the browser preview.
```

---

## Final Verification

**Instructions:**

- Verify the commit was created according to the NOPUSH policy and was not pushed.
- Verify the referral control is a labelled standard-ui `Select` using `Field`/`FieldLabel`.
- Verify pointer and keyboard selection both update the selected value and visible selection.
- Verify the selected option is bound to the signup form value and no parallel state was added.
- Verify no auth, persistence, or native reload was introduced.
- Execute the **Verifying Step** and **Verifying Completion** instructions in the Operating Instructions section.
- Report according to the "How to Report Back to the Delegator" instructions.
