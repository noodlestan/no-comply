# Instructions: `validate-signup-form`

**Plan:** `evolve-signup-screen-state`

**Iteration Id:** `validate-signup-form`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with `$DOMAINS/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/validate-signup-form__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `validate-signup-form`, created artefacts, thumbs up). The full trail lives in the report file; never repeat it in chat.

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
3. **User interaction is minimal.** Only a light confirmation is expected: a happy face and up to 3 bullet points — done `validate-signup-form`, created artefacts, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Make signup controls purposeful, prevent native submission, and show field feedback from actual validation state while keeping the demo submit outcome independent of field validity.

## Mandatory Reading

- Guide: No Comply — `$PROJECT/_guide.md`
- Guide: Standard UI Demo — `$APP_DEMO/_guide.md`
- Guide: Standard UI — `$PACKAGE_STANDARD_UI/_guide.md`
- Guide: Solid Composables — `$PACKAGE_COMPOSABLES/_guide.md`
- Convention: Writing Commit Message — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`
- Pattern: Existing Quit App Dialog — `$APP_DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx`
- Signup page — `$APP_DEMO/src/app/screens/AppHomeScreen/pages/SignupPage/SignupPage.tsx`
- Signup form — `$APP_DEMO/src/app/screens/AppHomeScreen/forms/SignupForm/SignupForm.tsx`
- Signup field wrappers — `$APP_DEMO/src/app/screens/AppHomeScreen/fields/CreateUsernameField.tsx`, `$APP_DEMO/src/app/screens/AppHomeScreen/fields/CreatePasswordField.tsx`, `$APP_DEMO/src/app/screens/AppHomeScreen/fields/ConfirmPasswordField.tsx`
- Headless form controller — `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts`
- Standard Field composition — `$PACKAGE_STANDARD_UI/src/form/components/Field/Field.tsx`
- Shared Select — `$PACKAGE_STANDARD_UI/src/input/components/Select/Select.tsx`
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

Make the signup form semantics and validation honest while preserving a demo submit outcome that succeeds regardless of field values:

- Step 1 / 5 — Replace the roleless close control
- Step 2 / 5 — Wire shared form and field validation
- Step 3 / 5 — Prevent native form submission/reload
- Step 4 / 5 — Wire real field feedback and demo success
- Step 5 / 5 — Commit `validate-signup-form`

## Steps

### Step `1 / 5` — Replace the roleless close control

Inspect `$APP_DEMO/src/app/screens/AppHomeScreen/forms/SignupForm/SignupForm.tsx`. Remove the generic `Button` labelled `close` if it has no real action. When cancellation is intentionally kept, replace it with the standard-ui `CloseButton` and wire it to the existing cancel handler so its role and label are clear. Do not leave a label-only `close` control.

### Step `2 / 5` — Wire shared form and field validation

Keep the signup fields composed from standard-ui `Form`, `Field`, `FieldLabel`, and `TextInput`. In `$APP_DEMO/src/app/screens/AppHomeScreen/fields/CreateUsernameField.tsx`, `CreatePasswordField.tsx`, and `ConfirmPasswordField.tsx`, make each field's `required`/validator inputs participate in the validation path instead of remaining unused flags. Preserve the existing value handlers and field labels; update the label of the confirmation field only if needed to distinguish it from the password field.

### Step `3 / 5` — Prevent native form submission/reload

Update `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts` so the built `$root` submit handler calls `preventDefault()` on the native submit event before invoking `locals.onSubmit?.(state.api)`. Keep the existing computed form props, context, and callbacks intact. Change only the submit path needed to stop page reloads.

### Step `4 / 5` — Wire real field feedback and demo success

Replace the hardcoded `"error message"` in the signup field wrappers with feedback derived from each field's actual validation state. Keep the demo's custom-validation path observable (including disabling native constraint blocking where required) so invalid inputs display feedback, while the page submit handler can still report demo success regardless of field values. Do not add authentication, persistence, or a validation gate that blocks the demo success outcome.

#### Commit: `validate-signup-form`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
fix(signup-form): Wire validation and prevent native submission.

- Use field validation state for feedback.
- Keep demo submission independent of field values.
```

---

## Final Verification

**Instructions:**

- Verify the commit was created according to the NOPUSH policy and was not pushed.
- Verify the browser preview shows field feedback driven by real validation state for empty and populated submissions.
- Verify submitting the signup form does not reload the page.
- Verify the roleless `close` control is absent or replaced with a clearly labelled, actionable `CloseButton`.
- Verify demo success still occurs independently of field validity.
- Execute the **Verifying Step** and **Verifying Completion** instructions in the Operating Instructions section.
- Report according to the "How to Report Back to the Delegator" instructions.
