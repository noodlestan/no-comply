# Plan: Evolve Signup Screen State of the Art

**ID:** `evolve-signup-screen-state`

**Status:** `PLANNING`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Evolve the signup demo into a coherent, accessible form flow with reliable feedback, a demonstrative signed-in state, and a confirmed quit path.

**Description:** Three draft iterations cover form semantics and validation, signed-in and quit-dialog state, and the referral Select interaction. Each iteration includes a commit blueprint and a browser-preview verification gate.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

This section lists the path variables used throughout the plan and its downstream work. File references use these variables rather than bare filesystem paths.

| Variable               | Resolved Path                                              | Purpose                                        |
| ---------------------- | ---------------------------------------------------------- | ---------------------------------------------- |
| `$WORKSPACE`           | Workspace root provided by the session                     | Workspace context and planning conventions.    |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                               | Workflow, structure, and template references.  |
| `$PROJECT`             | Project checkout provided by the session                   | No Comply repository and shared code packages. |
| `$PLAN`                | `$PROJECT/_backlog/6-plan/plan-evolve-signup-screen-state` | This plan's artefact directory.                |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                           | Signup screen and browser-preview application. |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                                | Standard UI form and Select components.        |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                          | Headless form controller.                      |

## Summary

Improve the signup demo's form semantics, validation feedback, and local signed-in/quit flow. Scope includes the demo app, Standard UI, and Solid Composables; the work is based on the signup-screen task supplied with this plan request and has no separate persisted upstream work item.

## Scope

Changes span the signup demo and the shared form layers it consumes. Keep validation feedback meaningful while deliberately allowing this demo's submit action to succeed independently of field values.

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

---

## Items

This section lists the iterations produced by the plan. There are no external work-item dependencies.

| Iteration / Instructions                      | Status  |
| --------------------------------------------- | ------- |
| Iteration: Validate Signup Form               | `DRAFT` |
| Iteration: Add Signed-In and Quit Flow        | `DRAFT` |
| Iteration: Replace Referral Input with Select | `DRAFT` |

### Iteration: Validate Signup Form

**Id:** `validate-signup-form`

**Status:** `DRAFT`

**Purpose:** Make signup controls purposeful, prevent native submission, and show field feedback from actual validation state.

**Description:** Remove or correctly replace the roleless generic close control; wire Form submission cancellation and Field validation through the standard Form, Field, FieldLabel, and TextInput conventions; replace hardcoded feedback with the field's real error state.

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

| ID                     | Repository / Checkout / Branch                | Policy   | Hash  | Status     |
| ---------------------- | --------------------------------------------- | -------- | ----- | ---------- |
| `validate-signup-form` | No Comply / `$PROJECT` / `temp/signup-screen` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: validate-signup-form

**Repository:** No Comply

**Message:**

fix(signup-form): Wire validation and prevent native submission.

- Use field validation state for feedback.
- Keep demo submission independent of field values.

### Iteration: Add Signed-In and Quit Flow

**Id:** `add-signup-success-quit-flow`

**Status:** `DRAFT`

**Purpose:** Demonstrate a successful signup state and an explicit, confirmed way to quit without introducing authentication or persistence.

**Description:** Replace the Signup page's logging-only completion behavior with a page-local signal that renders signed-in content after any handled submit, plus a quit action whose confirmation uses the established native ModalDialog lifecycle.

**Changes:**

- Add a simple in-memory signal in the signup page controller; on every handled submit, set the signal to the successful/signed-in state regardless of field values.
- Render a signed-in state when the signal is set; do not add authentication services, localStorage, or session persistence.
- Add a quit button that opens a standard-ui `ModalDialog` asking for confirmation.
- Follow the established dialog pattern: render conditionally so the modal unmounts after close, update state from `onClose`, render dialog content through `children={({ dialog }) => ...}`, and use the `tsx-view-target` conventions.
- On cancel, keep the signed-in state; on confirmation, close the dialog and reset the page-local signal to return to the signup form.
- Reuse the interaction/lifecycle demonstrated by `$APP_DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx`.
- Browser-preview gate: submit both empty and populated forms and verify each renders the signed-in state; open the quit dialog, cancel and confirm in separate runs, and verify close/unmount and return behavior are correct.

#### Commits:

| ID                        | Repository / Checkout / Branch                | Policy   | Hash  | Status     |
| ------------------------- | --------------------------------------------- | -------- | ----- | ---------- |
| `add-signup-success-quit` | No Comply / `$PROJECT` / `temp/signup-screen` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: add-signup-success-quit

**Repository:** No Comply

**Message:**

build(page-signup): Render signed-in state with confirmed quit.

- Add page-local successful-submit state.
- Confirm quitting through the established ModalDialog lifecycle.

### Iteration: Replace Referral Input with Select

**Id:** `replace-signup-referral-select`

**Status:** `DRAFT`

**Purpose:** Make referral selection consistent with standard-ui and usable by keyboard and pointer.

**Description:** Replace `ListInputBox` with a labelled standard-ui Select, bind the selected value to the form, and verify interaction and state updates in the browser preview.

**Changes:**

- Replace the signup referral `ListInputBox` with the standard-ui `Select` component.
- Provide an accessible visible label using the standard `Field` and `FieldLabel` conventions and connect it to the Select.
- Bind the selected option to the signup form value using the existing Select/form API; do not add a parallel uncontrolled value.
- Verify pointer selection and keyboard navigation/selection both update the selected value and visible selection.
- Browser-preview gate: choose every referral option with pointer input and with keyboard navigation/confirmation; verify the selected option remains visible and the form receives the same value.

#### Commits:

| ID                               | Repository / Checkout / Branch                | Policy   | Hash  | Status     |
| -------------------------------- | --------------------------------------------- | -------- | ----- | ---------- |
| `replace-signup-referral-select` | No Comply / `$PROJECT` / `temp/signup-screen` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: replace-signup-referral-select

**Repository:** No Comply

**Message:**

build(signup-form): Replace referral input with standard Select.

- Label the referral field and bind its selected value.
- Verify pointer and keyboard selection in the browser preview.

## Work

### Next

Refine the three draft iterations into execution-ready instructions, retaining the browser-preview gates and validating the final instructions before changing iteration statuses.

---

## Operating Instructions

| Operation              | Source                                                                   | Origin | Overrides | Workflow       | Purpose                                                      |
| ---------------------- | ------------------------------------------------------------------------ | ------ | --------- | -------------- | ------------------------------------------------------------ |
| Planning Work Item     | `$DOMAINS/work/workflows/planning-work/planning-work-item/operation.art` |        |           | Planning Work  | Define iterations and delivery approach.                     |
| Writing Commit Message | `$WORKSPACE/knowledge/conventions/writing-commit-message.art`            |        |           | Planning Work  | Keep planned commit messages within project conventions.     |
| Setting Up             | `$APP_DEMO/_guide.md`                                                    |        |           | Executing Work | Install dependencies from the repository root.               |
| Verifying Step         | `$APP_DEMO/_guide.md`                                                    |        |           | Executing Work | Run package-level lint, tests, and build checks after steps. |
| Verifying Step         | `$PACKAGE_STANDARD_UI/_guide.md`                                         |        |           | Executing Work | Run shared UI package checks after relevant changes.         |
| Verifying Step         | `$PACKAGE_COMPOSABLES/_guide.md`                                         |        |           | Executing Work | Run form-controller package checks after relevant changes.   |
| Verifying Completion   | `$PROJECT/_guide.md`                                                     |        |           | Executing Work | Run repository-wide CI after the complete change.            |
| Verifying Completion   | `$APP_DEMO/_guide.md`                                                    |        |           | Executing Work | Run demo package CI after the complete change.               |
| Verifying Completion   | `$PACKAGE_STANDARD_UI/_guide.md`                                         |        |           | Executing Work | Run UI package CI after the complete change.                 |
| Verifying Completion   | `$PACKAGE_COMPOSABLES/_guide.md`                                         |        |           | Executing Work | Run composables package CI after the complete change.        |

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — Commit message conventions.

---

## Coordination

### Not In Scope

- **Authentication** — Do not add a backend, auth service, or real account creation.
- **Persistence** — Do not use localStorage or persist signup/signed-in state.
- **Signup redesign** — Keep this work focused on the listed controls, validation, state, and quit interaction.

### Evidence

- **Form feedback and submit behavior** — In the browser preview, invalid and valid values produce the corresponding field feedback, and submit never reloads the page.
- **Demo success** — Submitting with empty or populated fields renders the signed-in state.
- **Confirmed quit** — Quit opens the standard-ui dialog; cancel preserves the signed-in state, while confirmation resets the page-local state to the signup form and unmounts the dialog.
- **Referral selection** — Pointer and keyboard selection both update and display the form's selected value.
- **Build quality** — Repository and affected package checks pass after implementation.

### Findings

- **Current page behavior** — Signup currently logs cancel/complete and has no auth or persisted state.
- **Current form behavior** — The form uses `ListInputBox`, a generic `close` Button, a native submit path without event cancellation, randomly resolving/rejecting mock submission, hardcoded feedback text, and unused `required` flags.
- **Headless form behavior** — `createForm` does not prevent the native submit default, and Field input bindings do not currently pass required/validator state through.
- **Existing dialog pattern** — The app's quit dialog demonstrates conditional mounting, native dialog close handling, and render-prop access to dialog context.

### Decisions

- **Unconditional demo success** — Validation feedback is real and visible, but it does not gate the requested in-memory success demonstration.
- **Local-only state** — Signup success is page-local and ephemeral; it is not authentication and is not persisted.
- **Explicit control roles** — Every retained control has a clear action; the generic close control is removed unless it performs one.
- **Separate Select verification** — The referral control is validated independently for both keyboard and pointer interaction.

### Knowledge to Update

- None.

### Follow Ups

- None identified.

### Feedback

- None.
