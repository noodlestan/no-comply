# Plan: Review Signup Screen Behaviour

**ID:** `signup-screen-review`

**Status:** `READY`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Turn the user's hands-on signup review into correct form validation, honest demo messaging, and a screen-level layout that separates Signup from Home.

**Description:** Iterations 1–2 (validation/feedback fixes and the Signup/Home screen split) are delivered. The feedback-colour remainder of iteration 3 was delivered by Plan `field-feedback` (`FieldFeedback`); its submit-size remainder is still open. A proto-iteration captures the intent that field units encapsulate their own validation rules instead of the form repeating them.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                       | Purpose                       |
| ---------------------- | --------------------------------------------------- | ----------------------------- |
| `$WORKSPACE`           | Current working directory                           | Workspace root directory.     |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                        | Agent context files.          |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                    | Repository root.              |
| `$PLAN`                | `$PROJECT/_backlog/3-now/plan-signup-screen-review` | Plan and instructions.        |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                    | Signup demo and layout.       |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                         | Form, Field, Callout, Button. |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                   | Headless Form/Field behavior. |

## Summary

The user reviewed the signup demo and reported: the form submits while invalid, the username accepts any value, confirm-password is unvalidated, the error banner is malformed and colourless, the close button is pointless, the submit button is full width, and the signed-in view still shows the "Signup" heading. This plan corrects those behaviours and restructures the area into two screens. Delivered so far: iterations 1–2 landed in commit `c0c105e`, and Plan `field-feedback` (`DONE`) replaced the inline feedback colour with the `FieldFeedback` component. Still open: the submit-button size remainder and the field-validation-encapsulation direction captured in the proto-iteration below.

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
- Encapsulate each field's validation rules and feedback in its field unit (proto-iteration; solution to be designed when refined).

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
- Plan: `field-feedback` – `$PROJECT/_backlog/1-done/plan-field-feedback/plan.md` — `DONE`; delivered `FieldFeedback`, resolving this plan's feedback-colour scope.
- User review feedback, 2026-12-31 session: fields should encapsulate their own validation rules (see proto-iteration `encapsulate-field-validation-rules`).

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

| Iteration / Instructions                         | Status                    |
| ------------------------------------------------ | ------------------------- |
| Iteration: Fix Signup Validation and Feedback    | `DONE`                    |
| Iteration: Split Signup and Home Screens         | `DONE`                    |
| Iteration: Fix Feedback Colour and Submit Size   | `READY`                   |
| Iteration: Fix Submit Button Keyboard Activation | `DRAFT`                   |
| Iteration: Encapsulate Field Validation Rules    | `DRAFT` (proto-iteration) |

### Iteration: Fix Signup Validation and Feedback

**Id:** `fix-signup-validation-and-feedback`

**Status:** `DONE`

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

| ID                                   | Repository / Checkout / Branch  | Policy     | Hash      | Status      |
| ------------------------------------ | ------------------------------- | ---------- | --------- | ----------- |
| `fix-signup-validation-and-feedback` | No Comply / `$PROJECT` / `main` | `NOCOMMIT` | `c0c105e` | `COMMITTED` |

##### Commit: fix-signup-validation-and-feedback

**Repository:** No Comply

**Message:**

fix(page-signup): Validate fields and present semantic feedback.

### Iteration: Split Signup and Home Screens

**Id:** `split-signup-and-home-screens`

**Status:** `DONE`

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

| ID                              | Repository / Checkout / Branch  | Policy     | Hash      | Status      |
| ------------------------------- | ------------------------------- | ---------- | --------- | ----------- |
| `split-signup-and-home-screens` | No Comply / `$PROJECT` / `main` | `NOCOMMIT` | `c0c105e` | `COMMITTED` |

##### Commit: split-signup-and-home-screens

**Repository:** No Comply

**Message:**

refactor(page-signup): Promote signup and home to separate screens.

### Iteration: Fix Feedback Colour and Submit Size

**Id:** `fix-feedback-colour-and-submit-size`

**Status:** `READY`

**Purpose:** Make invalid feedback visibly red and the submit action appropriately sized.

**Description:** The feedback-colour part is delivered by Plan `field-feedback` (`FieldFeedback` renders feedback in the semantic `bad` colour; no inline `hsla(...)` remains in the fields). The remaining scope is enlarging the submit button.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- ~~Diagnose the inline semantic colour~~ — delivered by Plan `field-feedback`: `FieldFeedback` composes the semantic `bad` colour, and the fields contain no `hsla(var(--data-error-fg-color), 1)` remaining.
- Increase the submit button size (`size="large"` or the documented size prop) inside its flex row.
- Browser-preview gate: mismatched password and weak password show red feedback (re-verify after any field changes); submit button is visibly larger.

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

### Iteration: Fix Submit Button Keyboard Activation

**Id:** `fix-submit-button-keyboard-activation`

**Status:** `DRAFT`

Superseded/extracted to Plan `pressable-keyboard-activation` (`$PROJECT/_backlog/1-done/plan-pressable-keyboard-activation/plan.md`).

**Purpose:** Pressing Enter or Space on the focused submit button must submit the form, as clicking it and pressing Enter in a field already do.

**Description:** Reported 2026-12-31: Enter/Space on the submit button itself does not submit the form, while Enter inside a text field and mouse click on the button both do. Suspected mechanism (to confirm during investigation): `Button` composes `createPressable` from `@no-comply/solid-composables`, whose `onKeyDown` handler suppresses the native Enter/Space click (`preventDefault` + `stopImmediatePropagation`) and only invokes `locals.onPress` — but the submit button wires submission through the native `type="submit"` click (`form.$submitButton` supplies only `type`/`disabled`, no `onPress`), so keyboard activation is swallowed. The attribute layer `createAriaPressable` (`@no-comply/solid-accessibility`) sets `component`/`role`/`type`/`tabIndex` only and synthesises no keyboard behaviour.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes (investigation first, solution to be designed):**

- Reproduce in the browser: focus the submit button, press Enter and Space separately; compare with mouse click and with Enter inside a text field.
- Compare behaviour with and without the pressable layer: a native `<button type="submit">` baseline, the current `Button` (pressable composed), and the attributes-only `createAriaPressable` layer from `@no-comply/solid-accessibility`.
- Identify the owning layer for the fix (candidates: keyboard synthesis in `solid-composables` `createPressable`, `Button` in `@no-comply/standard-ui`, or `$submitButton` in the form controller) — do not presuppose it.
- Behaviour contract to preserve: native button semantics (Enter activates on keydown click, Space on keyup click), no activation when disabled, and no double-fire for existing `onPress` consumers (e.g. the Quit buttons) when the fix lands.
- Browser-preview gate: keyboard-only valid submit reaches the home screen; keyboard submit while invalid does not; `onPress` buttons still fire exactly once per activation.

**Dependencies:**

- Split Signup and Home Screens.

**Commits:**

To be defined when this iteration is refined.

### Iteration: Encapsulate Field Validation Rules (proto)

**Id:** `encapsulate-field-validation-rules`

**Status:** `DRAFT`

> Extracted 2027-01-01 to Plan `field-validation-encapsulation` (`$PROJECT/_backlog/6-plan/plan-field-validation-encapsulation/plan.md`, milestone `signup-demo-completion`) — this proto-iteration is superseded by that plan.

**Purpose:** Capture the intent that each field unit encapsulates its own validation rules and feedback, instead of the form repeating field rules at submit time. No solution is decided yet.

**Description:** Proto-iteration recording user direction from the 2026-12-31 review session. Today `CreatePasswordField` (and sibling fields) express their rules only to display validation feedback, while `SignupForm.handleSubmit` repeats part of the same rules (username minimum length, password strength, confirm-password equality) before calling `mockSubmit`. The direction: a field unit should own its rule, its feedback message, and its validity state end-to-end. Still to design when this proto-iteration is refined: the mechanism by which a field reads a sibling field's current value.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes (intent, to be refined into a solution):**

- Audit the duplication: field-level rules/feedback in `CreateUsernameField`, `CreatePasswordField`, `ConfirmPasswordField` vs the repeated checks in `SignupForm.handleSubmit`.
- Design rule ownership: a rule whose feedback is bound to one field lives in that field unit — including a single-target cross-field rule such as "Passwords do not match." shown on the confirm-password field, even though the field must know the password field's current value (a sibling-value prop/accessor pattern; `ConfirmPasswordField` already receives `password` this way).
- Keep the exception narrow: only when the form itself implements cross-field (plural) logic and the feedback is shown at form level — not bound to one field — does the rule and its feedback live in the form.
- Remove the field rules duplicated in `SignupForm.handleSubmit` once field validity (plus `form.isInvalid()`) covers the submit gate; the form keeps only form-level rules and submit/error handling.
- Browser-preview gate on refinement: every current invalid case (empty, short username, weak password, mismatched passwords) still blocks submit and shows the same field feedback.

**Dependencies:**

- Split Signup and Home Screens.
- Plan: `field-feedback` (`DONE`) — feedback rendering is settled; this proto-iteration concerns rule ownership, not colour.

**Commits:**

To be defined when this proto-iteration is refined.

---

## Work

### Next

Resume this plan in `3-now`: investigate and fix `fix-submit-button-keyboard-activation` (Enter/Space on submit does not submit), finish the submit-size remainder of `fix-feedback-colour-and-submit-size`, then refine the `encapsulate-field-validation-rules` proto-iteration into a designed iteration (mechanism still to be decided).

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
- Feedback messages use semantic colours and readable formatting (via `FieldFeedback`; screenshot evidence in Plan `field-feedback`).
- Submit button is not full width.
- Signup and Home render as separate screens with their own headings and shared layout.
- Home shows "Welcome".

### Findings

- The current form renders signed-in state regardless of validity; the user observed "asd" accepted and a malformed black-and-white error banner.
- Confirm-password has no equality validation.
- The signed-in view stays under the "Signup" heading.
- Delivered 2026-12-18 in commit `c0c105e`: iterations 1–2 landed together (validation/feedback fixes in the three fields, separate `SignupScreen`/`HomeScreen` with shared `AppScreenLayout`); the commit also created this plan, so its iteration statuses lagged reality until this update.
- Delivered by Plan `field-feedback` (`DONE`, 2026-12-31): `FieldFeedback` renders field feedback in the semantic `bad` colour, adopted in all three signup fields; the session-offload finding "feedback still not red" is resolved and no `hsla(var(--data-error-fg-color), 1)` remains in the fields.
- Confirm-password equality is now enforced in the field via `setCustomValidity` sync (`ConfirmPasswordField`) — the session-offload finding "confirm password still not validated" is addressed at field level, but `SignupForm.handleSubmit` still repeats the check (see proto-iteration).
- Current duplication: `SignupForm.handleSubmit` re-checks username length ≥ 3, password length/number/symbol, and confirm equality that the field units already express for feedback.
- Reported 2026-12-31: Enter/Space on the focused submit button does not submit the form (mouse click and Enter-in-field do). Suspected mechanism: `createPressable` keyboard synthesis suppresses the native submit click and only calls `onPress`, which the submit button does not wire — see iteration `fix-submit-button-keyboard-activation`.
- No upstream milestone tracks this plan: `_roadmap/` contains no signup milestone, and `evolve-signup-screen-state` is a delivered (`DONE`) upstream plan, not a milestone.

### Decisions

- **Demo remains non-authenticating** — the banner makes that explicit.
- **Validation gates the demo success state** (this supersedes the earlier unconditional-success decision) because the user explicitly asked that invalid forms not submit.
- **Screen-level structure** replaces the page-nested layout.
- **NOCOMMIT policy** — workers stage their changes and stop at the commit step so the user can continue editing before committing.
- **`FieldFeedback` supersedes the colour scope of iteration 3** — the dedicated feedback component (Plan `field-feedback`) replaced the planned inline-style diagnosis/fix; only the submit-size remainder stays in iteration 3.
- **Fields encapsulate their validation rules (intent captured, solution TBD)** — rule + feedback bound to one field live in the field unit, even when the rule reads a sibling field's value (e.g. confirm-password equality); the only form-owned exception is cross-field (plural) logic whose feedback is shown at form level. Mechanism to be designed when the proto-iteration is refined.

### Knowledge to Update

- None.

### Follow Ups

- `fix-select` plan for Select size, provider, padding, and focus style inconsistencies.
- Re-check text-input focus/size consistency on the signup screen (session-offload open finding, not yet investigated).
- Invalid-form message after submit, with a link focusing the first invalid input (session-offload open finding; fits the form-level exception in the proto-iteration if pursued).
- Feedback variant vocabulary (`passive | info | success | warning | error` vs `Callout`/`ToastMessage` `danger`) — also tracked in Plan `field-feedback` follow-ups.

### Feedback

- None.
