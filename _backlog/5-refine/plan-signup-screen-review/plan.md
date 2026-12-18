# Plan: Review Signup Screen Behaviour

**ID:** `signup-screen-review`

**Status:** `READY`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Turn the user's hands-on signup review into correct form validation, honest demo messaging, and a screen-level layout that separates Signup from Home.

**Description:** Two draft iterations: one fixes validation, feedback presentation, and controls in the signup form; the other promotes the form and signed-in content into separate demo-app screens with their own headings and shared layout.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                          | Purpose                       |
| ---------------------- | ------------------------------------------------------ | ----------------------------- |
| `$WORKSPACE`           | Current working directory                              | Workspace root directory.     |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                           | Agent context files.          |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                       | Repository root.              |
| `$PLAN`                | `$PROJECT/_backlog/5-refine/plan-signup-screen-review` | Plan and instructions.        |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                       | Signup demo and layout.       |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                            | Form, Field, Callout, Button. |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                      | Headless Form/Field behavior. |

## Summary

The user reviewed the signup demo and reported: the form submits while invalid, the username accepts any value, confirm-password is unvalidated, the error banner is malformed and colourless, the close button is pointless, the submit button is full width, and the signed-in view still shows the "Signup" heading. This plan corrects those behaviours and restructures the area into two screens.

## Scope

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Signup and home screens changed.

**Changes:**

- Add an info banner: the form is bogus and nothing leaves the browser.
- Remove the signup close button.
- Block submit while the form is invalid.
- Validate username, password, and confirm-password (including match).
- Present feedback with semantic colours.
- Give the submit button a sensible width with a flex-row wrapper.
- Promote signup form and signed-in content into separate screens with headings "Signup" and "Home" and shared layout.
- Rename "You are signed in." to "Welcome".

**Dependencies:**

- None.

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — Form feedback and button primitives used by the fixes.

**Changes:**

- Adjust `Callout`/feedback presentation or `Button` sizing only if the demo cannot express the requested result with current props.

**Dependencies:**

- Demo iteration findings.

### (Scope) Package: Solid Composables

**Record:** `$PACKAGE_COMPOSABLES/_records/package.art`

**Role:** — Headless form validation path.

**Changes:**

- Extend field/form validation only if required to express required, minimum length, and equality rules through the existing API.

**Dependencies:**

- Demo iteration findings.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT/apps/standard-ui-demo` (plus the shared packages only if the demo cannot express the required behaviour), verified in the browser at `/app/`.

## Context

### Upstream Work

- Plan: `evolve-signup-screen-state` – `$PROJECT/_backlog/1-done/plan-evolve-signup-screen-state/plan.md` — delivered the current signup flow being reviewed.
- User review feedback in the current session.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`
- Commits – `$DOMAINS/commits/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Items:

| Iteration / Instructions                       | Status  |
| ---------------------------------------------- | ------- |
| Iteration: Fix Signup Validation and Feedback  | `READY` |
| Iteration: Split Signup and Home Screens       | `READY` |
| Iteration: Fix Feedback Colour and Submit Size | `READY` |

### Iteration: Fix Signup Validation and Feedback

**Id:** `fix-signup-validation-and-feedback`

**Status:** `READY`

**Purpose:** Make the form honest about being a demo and impossible to submit while invalid.

**Description:** Info banner, no close button, real validation for username/password/confirm-password, semantic-coloured feedback, and a properly sized submit button.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Add an info banner above the form with exactly: "This form is bogus. Nothing leaves the browser."
- Remove the `CloseButton` labelled "Cancel" from the signup form.
- Do not render the signed-in state when the form is invalid; block `handleSubmit` on `form.isInvalid()`.
- Validate username: required, minimum 3 characters. Feedback: "Username is required." and "Username must be at least 3 characters.".
- Validate password: required, minimum 8 characters including a number and a symbol (as the hint states). Feedback: "Password is required." and "Password must be at least 8 characters and include a number and a symbol.".
- Validate confirm-password: required and equal to password. Feedback: "Please confirm your password." and "Passwords do not match.".
- Replace the submit-error `Callout` with "Could not submit the form. Please try again." using a semantic `negative` intent; never render the `Lorem ipsum` summary.
- Style field feedback with semantic colours (invalid/negative) instead of default text colour.
- Wrap the submit button in a `Flex direction="row"` so it is not full width.
- Make `mockSubmit` deterministic (always resolve) so the demo is predictable; keep the error presentation for real errors.
- Browser-preview gate: submit empty, "asd" username, mismatched passwords, and a valid form; verify each outcome and the banner.

**Dependencies:**

- None.

#### Commits:

| ID                                   | Repository / Checkout / Branch  | Policy     | Hash  | Status     |
| ------------------------------------ | ------------------------------- | ---------- | ----- | ---------- |
| `fix-signup-validation-and-feedback` | No Comply / `$PROJECT` / `main` | `NOCOMMIT` | (TBD) | `AUTHORED` |

##### Commit: fix-signup-validation-and-feedback

**Repository:** No Comply

**Message:**

fix(page-signup): Validate fields and present semantic feedback.

### Iteration: Split Signup and Home Screens

**Id:** `split-signup-and-home-screens`

**Status:** `READY`

**Purpose:** Treat the form and the signed-in view as distinct app screens instead of pages nested under one "Signup" heading.

**Description:** Promote the current signup contents one DOM layer up into `SignupScreen` and `HomeScreen`, each owning its heading and sharing a screen layout.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Restructure `AppHomeScreen` so it renders one of two screens: a signup screen with heading "Signup", or a home screen with heading "Home".
- Move the form into the signup screen and the signed-in content into the home screen, one DOM level up from today.
- Extract the shared screen layout (flex column with gap, header style) so both screens use it.
- Rename the signed-in message "You are signed in." to "Welcome".
- Replace the plain "Signup completed successfully." paragraph with a `ToastMessage variant="info"` carrying exactly: "Signup completed successfully.".
- Remove the always-visible `QUIT` button rendered at the bottom of both screens in `$APP_DEMO/src/app/screens/AppHomeScreen/AppHomeScreen.tsx`; render a `Quit` button only on the home screen, inside a `Flex direction="row"`.
- Keep the quit dialog on the home screen and preserve the info banner from the previous iteration where appropriate.
- Confirmed copy: the form screen heading stays "Signup"; the signed-in screen heading is "Home" and its message is "Welcome".
- Browser-preview gate: verify both screens, headings, layout, welcome text, and the info toast.

**Dependencies:**

- Fix Signup Validation and Feedback.

#### Commits:

| ID                              | Repository / Checkout / Branch  | Policy     | Hash  | Status     |
| ------------------------------- | ------------------------------- | ---------- | ----- | ---------- |
| `split-signup-and-home-screens` | No Comply / `$PROJECT` / `main` | `NOCOMMIT` | (TBD) | `AUTHORED` |

##### Commit: split-signup-and-home-screens

**Repository:** No Comply

**Message:**

refactor(page-signup): Promote signup and home to separate screens.

### Iteration: Fix Feedback Colour and Submit Size

**Id:** `fix-feedback-colour-and-submit-size`

**Status:** `READY`

**Purpose:** Make invalid feedback visibly red and the submit action appropriately sized.

**Description:** Diagnose why the inline semantic colour does not resolve, prefer an existing semantic mechanism, and enlarge the submit button.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- In the browser, inspect the computed values of `--data-error-fg-color`, `--color-bad-hue-sat`, `--color-fg-light-6`, and `--color-bad`; record which are undefined.
- Replace the hand-rolled `hsla(var(--data-error-fg-color), 1)` inline style with a mechanism that actually resolves (for example a documented theme token, a feedback class in Standard UI, or the Callout/ToastMessage semantic variant). If no token resolves, add the missing token definition in the theme rather than hardcoding a colour in the demo.
- Ensure the feedback text renders in the semantic negative/error colour in both light and dark modes.
- Increase the submit button size (`size="large"` or the documented size prop) inside its flex row.
- Browser-preview gate: mismatched password and weak password show red feedback; submit button is visibly larger.

**Dependencies:**

- Split Signup and Home Screens.

#### Commits:

| ID                                    | Repository / Checkout / Branch  | Policy     | Hash  | Status     |
| ------------------------------------- | ------------------------------- | ---------- | ----- | ---------- |
| `fix-feedback-colour-and-submit-size` | No Comply / `$PROJECT` / `main` | `NOCOMMIT` | (TBD) | `AUTHORED` |

##### Commit: fix-feedback-colour-and-submit-size

**Repository:** No Comply

**Message:**

fix(page-signup): Render feedback in semantic colour and enlarge submit.

---

## Work

### Next

Delegate `fix-signup-validation-and-feedback` to an `agent-worker` with `NOCOMMIT` policy; then delegate `split-signup-and-home-screens`.

### Blockers

- None.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from `$APP_DEMO`.

### Operating Instructions: Verifying Completion

Rebuild `$APP_DEMO` and verify `/app/` in the browser.

---

## Coordination

### Not In Scope

- **Select visual/interaction fixes** — tracked separately in the planned `fix-select` plan.
- **Authentication or persistence** — the banner states the form is bogus.

### Evidence

- Info banner visible on the signup screen.
- No close button remains.
- Invalid submissions (empty, short username, mismatched passwords) never render the home screen.
- Feedback messages use semantic colours and readable formatting.
- Submit button is not full width.
- Signup and Home render as separate screens with their own headings and shared layout.
- Home shows "Welcome".

### Findings

- The current form renders signed-in state regardless of validity; the user observed "asd" accepted and a malformed black-and-white error banner.
- Confirm-password has no equality validation.
- The signed-in view stays under the "Signup" heading.

### Decisions

- **Demo remains non-authenticating** — the banner makes that explicit.
- **Validation gates the demo success state** (this supersedes the earlier unconditional-success decision) because the user explicitly asked that invalid forms not submit.
- **Screen-level structure** replaces the page-nested layout.
- **NOCOMMIT policy** — workers stage their changes and stop at the commit step so the user can continue editing before committing.

### Knowledge to Update

- None.

### Follow Ups

- `fix-select` plan for Select size, provider, padding, and focus style inconsistencies.

### Feedback

- None.
