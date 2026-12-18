# Plan: Evolve Signup Screen State of the Art

**ID:** `evolve-signup-screen-state`

**Status:** `WORKING`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Evolve the signup demo into a coherent, accessible form flow with reliable feedback, a demonstrative signed-in state, and a confirmed quit path.

**Description:** Three iterations cover form semantics and validation, signed-in and quit-dialog state, and the referral Select interaction. Each iteration has one NOPUSH commit blueprint, a self-contained instruction file, and a browser-preview verification gate; the work spans the demo app, Standard UI, and Solid Composables.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

This section lists the path variables used throughout the plan and its downstream work. File references use these variables rather than bare filesystem paths.

| Variable               | Resolved Path                                             | Purpose                                        |
| ---------------------- | --------------------------------------------------------- | ---------------------------------------------- |
| `$WORKSPACE`           | Workspace root provided by the session                    | Workspace context and planning conventions.    |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                              | Workflow, structure, and template references.  |
| `$PROJECT`             | Project checkout provided by the session                  | No Comply repository and shared code packages. |
| `$PLAN`                | `$PROJECT/_backlog/3-now/plan-evolve-signup-screen-state` | This plan's artefact directory.                |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                          | Signup screen and browser-preview application. |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                               | Standard UI form and Select components.        |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                         | Headless form controller.                      |

## Summary

Improve the signup demo's form semantics, validation feedback, and local signed-in/quit flow across the demo app and the two shared form layers it consumes. The work is based on the signup-screen request supplied with this plan and has no separate persisted upstream work item.

## Scope

Changes span the signup demo and the shared form layers it consumes. Keep validation feedback meaningful while deliberately allowing this demo's submit action to succeed independently of field values. Do not add authentication, persistence, or navigation outside the demo page.

### (Scope) Project: No Comply

**Record:** `$PROJECT/_records/project.art`

**Role:** — Owns the demo application and shared UI/form packages involved in the requested flow.

**Partial:**

- `name` — No Comply
- `path` — `$PROJECT`

**Changes:**

- Coordinate the signup changes across the demo app and the two shared packages.

### (Scope) Package: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Hosts the Signup page and form demonstration.

**Partial:**

- `owner` — Project: No Comply
- `path` — `$APP_DEMO`

**Changes:**

- Remove or give a real close role to the generic `close` control.
- Render the signup form and its validation feedback.
- Add page-local signed-in state and confirmed quit flow.
- Replace the referral input with a labelled Select.

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — Provides the Form, Field, FieldLabel, TextInput, Select, CloseButton, and ModalDialog conventions used by the demo.

**Partial:**

- `owner` — Project: No Comply
- `path` — `$PACKAGE_STANDARD_UI`

**Changes:**

- Correct shared form field input bindings or Select interactions only where needed to support the requested real validation and keyboard/pointer behavior.

### (Scope) Package: Solid Composables

**Record:** `$PACKAGE_COMPOSABLES/_records/package.art`

**Role:** — Owns the headless `createForm` submit behavior used by the standard form layer.

**Partial:**

- `owner` — Project: No Comply
- `path` — `$PACKAGE_COMPOSABLES`

**Changes:**

- Prevent native form submission/reload in the headless submit path while preserving the form's validation and submit callbacks.

## Execution Context

Work is executed from `$WORKSPACE` in the No Comply checkout at `$PROJECT`. All commit blueprints target the `temp/signup-screen` branch; commits are NOPUSH and must not be pushed by delegated workers.

## Upstream Work

- None — the work is based on the signup-screen request supplied with this plan request and has no separate persisted upstream work item.

## Required Skills

- `write-plan` — `$WORKSPACE/.agents/skills/write-plan/SKILL.md`

## Domains

- Work — `$DOMAINS/work/index.md`
- Plans — `$DOMAINS/plans/index.md`
- Operations — `$DOMAINS/operations/index.md`

## Resource Kinds in Scope

- Project — `$PROJECT/_records/project.art`
- Package — `$APP_DEMO/_records/package.art`, `$PACKAGE_STANDARD_UI/_records/package.art`, `$PACKAGE_COMPOSABLES/_records/package.art`

## Workflows

- Planning Work — `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work — `$DOMAINS/work/workflows/executing-work/workflow.art`

## Knowledge

- Guide: No Comply — `$PROJECT/_guide.md`
- Guide: Standard UI Demo — `$APP_DEMO/_guide.md`
- Guide: Standard UI — `$PACKAGE_STANDARD_UI/_guide.md`
- Guide: Solid Composables — `$PACKAGE_COMPOSABLES/_guide.md`
- Convention: Writing Commit Message — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`
- Pattern: Existing Quit App Dialog — `$APP_DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx`
- Signup page context — `$APP_DEMO/src/app/screens/AppHomeScreen/pages/SignupPage/SignupPage.tsx`
- Signup form context — `$APP_DEMO/src/app/screens/AppHomeScreen/forms/SignupForm/SignupForm.tsx`
- Shared Select — `$PACKAGE_STANDARD_UI/src/input/components/Select/Select.tsx`
- Headless form controller — `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts`

---

## Items:

This section lists the downstream work items produced by the plan. There are no external work-item dependencies.

| Iteration / Instructions                                                                         | Status |
| ------------------------------------------------------------------------------------------------ | ------ |
| Iteration: Validate Signup Form `./instructions/validate-signup-form.md`                         | `DONE` |
| Iteration: Add Signed-In and Quit Flow `./instructions/add-signup-success-quit-flow.md`          | `DONE` |
| Iteration: Replace Referral Input with Select `./instructions/replace-signup-referral-select.md` | `DONE` |

### Iteration: Validate Signup Form

**Id:** `validate-signup-form`

**Status:** `DONE`

**Purpose:** Make signup controls purposeful, prevent native submission, and show field feedback from actual validation state.

**Description:** Remove or correctly replace the roleless generic close control; wire Form submission cancellation and Field validation through the standard Form, Field, FieldLabel, and TextInput conventions; replace hardcoded feedback with the field's real error state while keeping demo submission independent of field values.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/validate-signup-form.md`

**Changes:**

- Remove the generic `Button` labelled `close` if it has no action; otherwise replace it with `CloseButton` and retain it only when its action is clear.
- Use standard-ui `Form`, `Field`, `FieldLabel`, and `TextInput` composition for the signup fields.
- Ensure `createForm` prevents the native submit event's default action before invoking submit handling, so submitting does not reload the page.
- Wire the field's required/validator inputs into the actual field validation path; replace unused `required` flags and the hardcoded `"error message"` with feedback derived from the field's validation state.
- Keep the demo form's custom validation observable without making it an authentication gate. The later page submit handler must be able to report demo success regardless of field values; use the form's custom-validation path (including disabling native constraint blocking where required) so invalid feedback and the demo success behavior can both be exercised.
- Browser-preview gate: submit empty and populated values; verify relevant field feedback reflects actual validity, the page does not reload, and the close control is absent unless it has a clear action.

**Dependencies:**

- None.

#### Commits:

| ID                     | Repository / Checkout / Branch                | Policy   | Hash      | Status      |
| ---------------------- | --------------------------------------------- | -------- | --------- | ----------- |
| `validate-signup-form` | No Comply / `$PROJECT` / `temp/signup-screen` | `NOPUSH` | `690473c` | `COMMITTED` |

##### Commit: validate-signup-form

**Repository:** No Comply

**Message:**

fix(signup-form): Wire validation and prevent native submission.

- Use field validation state for feedback.
- Keep demo submission independent of field values.

### Iteration: Add Signed-In and Quit Flow

**Id:** `add-signup-success-quit-flow`

**Status:** `DONE`

**Purpose:** Demonstrate a successful signup state and an explicit, confirmed way to quit without introducing authentication or persistence.

**Description:** Replace the Signup page's logging-only completion behavior with a page-local signal that renders signed-in content after any handled submit, plus a quit action whose confirmation uses the established native ModalDialog lifecycle.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/add-signup-success-quit-flow.md`

**Changes:**

- Add a simple in-memory signal in the signup page controller; on every handled submit, set the signal to the successful/signed-in state regardless of field values.
- Render a signed-in state when the signal is set; do not add authentication services, localStorage, or session persistence.
- Add a quit button that opens a standard-ui `ModalDialog` asking for confirmation.
- Follow the established dialog pattern: render conditionally so the modal unmounts after close, update state from `onClose`, render dialog content through `children={({ dialog }) => ...}`, and use the `tsx-view-target` conventions.
- On cancel, keep the signed-in state; on confirmation, close the dialog and reset the page-local signal to return to the signup form.
- Reuse the interaction/lifecycle demonstrated by `$APP_DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx`.
- Browser-preview gate: submit both empty and populated forms and verify each renders the signed-in state; open the quit dialog, cancel and confirm in separate runs, and verify close/unmount and return behavior are correct.

**Dependencies:**

- None.

#### Commits:

| ID                        | Repository / Checkout / Branch                | Policy   | Hash      | Status      |
| ------------------------- | --------------------------------------------- | -------- | --------- | ----------- |
| `add-signup-success-quit` | No Comply / `$PROJECT` / `temp/signup-screen` | `NOPUSH` | `502885b` | `COMMITTED` |

##### Commit: add-signup-success-quit

**Repository:** No Comply

**Message:**

build(page-signup): Render signed-in state with confirmed quit.

- Add page-local successful-submit state.
- Confirm quitting through the established ModalDialog lifecycle.

### Iteration: Replace Referral Input with Select

**Id:** `replace-signup-referral-select`

**Status:** `DONE`

**Purpose:** Make referral selection consistent with standard-ui and usable by keyboard and pointer.

**Description:** Replace `ListInputBox` with a labelled standard-ui Select, bind the selected value to the form, and verify interaction and state updates in the browser preview.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/replace-signup-referral-select.md`

**Changes:**

- Replace the signup referral `ListInputBox` with the standard-ui `Select` component.
- Provide an accessible visible label using the standard `Field` and `FieldLabel` conventions and connect it to the Select.
- Bind the selected option to the signup form value using the existing Select/form API; do not add a parallel uncontrolled value.
- Verify pointer selection and keyboard navigation/selection both update the selected value and visible selection.
- Browser-preview gate: choose every referral option with pointer input and with keyboard navigation/confirmation; verify the selected option remains visible and the form receives the same value.

**Dependencies:**

- None.

#### Commits:

| ID                               | Repository / Checkout / Branch                | Policy   | Hash      | Status      |
| -------------------------------- | --------------------------------------------- | -------- | --------- | ----------- |
| `replace-signup-referral-select` | No Comply / `$PROJECT` / `temp/signup-screen` | `NOPUSH` | `676bc9c` | `COMMITTED` |

##### Commit: replace-signup-referral-select

**Repository:** No Comply

**Message:**

build(signup-form): Replace referral input with standard Select.

- Label the referral field and bind its selected value.
- Verify pointer and keyboard selection in the browser preview.

## Work

### Next

Delegate the three `READY` iterations in order and integrate each worker report before advancing to the next iteration.

---

## Operating Instructions

### Operating Instructions: Setting Up

**Instructions:**

Run from `$WORKSPACE/`:

```bash
npm ci # to install dependencies.
```

### Operating Instructions: Writing Commit Message

**Instructions:**

Follow the commit message conventions in `$WORKSPACE/knowledge/conventions/writing-commit-message.art`. Each blueprint uses `$WORK` type `fix` or `build` with scope `signup-form` or `page-signup`, and must keep the message under 120 characters with bullet lines under 100 characters.

### Operating Instructions: Verifying Step

**Instructions:**

When changes are made to `$PROJECT`, run from `$PROJECT/`:

```bash
npm run ci # lint, build and test
```

### Operating Instructions: Verifying Completion

**Instructions:**

When changes are made to `$PROJECT`, run from `$PROJECT/`:

```bash
npm run ci # lint, build and test
```

---

## Coordination

### Not In Scope

- **Authentication or persistence** — signup success is an in-memory demo state only.
- **Validation as auth gate** — field feedback must be real, but submit outcome remains independent of field values.
- **Unrelated plans or milestones** — untouched by this plan.
- **Pushing or deployment** — all commits are NOPUSH.

### Evidence

- **Real feedback without reload** — browser preview shows field validity feedback and no native page reload on submit.
- **Unconditional demo success** — both empty and populated submissions render signed-in state.
- **Confirmed quit** — quit uses native ModalDialog; cancel retains signed-in state, confirm returns to signup form.
- **Accessible referral Select** — labelled Standard UI Select supports pointer and keyboard selection with bound value.

### Findings

- **Existing dialog pattern** — `$APP_DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx` provides the ModalDialog lifecycle to reuse.
- **Current form gaps** — signup currently uses `ListInputBox`, hardcoded `"error message"` feedback, and a roleless `close` button.
- **Current submit gap** — `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts` does not currently cancel native submit.

### Decisions

- **Three sequential READY iterations** — validation first, then signed-in/quit flow, then referral Select.
- **NOPUSH commits** — every iteration commits locally without pushing.
- **Browser-preview gates retained** — each iteration requires explicit preview verification.

### Knowledge to Update

- None.

### Follow Ups

- Signup field feedback uses fixed per-field copy; derive messages from the field's `validationMessage` before adding constraints beyond `required`.
- `CloseButtonAPI['_iconButton']` does not declare `type` even though the implementation now sets `type: 'button'`; align the public API type.
- `mockSubmit` calls `reject()` unconditionally after a possible `resolve()`, so roughly half of signup submits show an error; make the demo submit deterministic before relying on the signed-in browser-preview gate.
- The `tsx-view-target` wording in the signed-in/quit instructions is ambiguous: the marker belongs to the Components-screen playground and the cited `QuitAppDialog` pattern does not use it.
- The referral `Field`/`Select` omits the `size="medium"` used by sibling signup fields; `Select` defaults to `size: 's'` and renders smaller.
- The referral Select forwards only `field.$input.id`; the `{...field.$input}` convention (`ref`, `onInput`, `required`) is not wired and `Select` ignores those props. Revisit if referral becomes required.
- The pre-existing `stopImmediatePropagation()` handlers on `Select` keydown/keyup remain; justify or remove them in the shared component.
- The referral placeholder is a child `<option value="">` instead of the Select's own `placeholder` prop, duplicating the component API.

### Feedback

- None.

---
