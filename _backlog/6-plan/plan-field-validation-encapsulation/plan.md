# Plan: Encapsulate Field Validation Rules

**ID:** `field-validation-encapsulation`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Move validation-rule ownership into the field units that display them, so each field encapsulates its rules, feedback messages, and validity state end-to-end instead of the form repeating them at submit time.

**Description:** Provisional draft extracted from the proto-iteration in Plan `signup-screen-review`. Today the demo fields express their rules only to display feedback (username length, password strength, confirm equality), while `SignupForm.handleSubmit` repeats the same checks before submitting. The direction: a rule whose feedback binds to one field lives in that field unit — including single-target cross-field rules like "Passwords do not match." on the confirm field, even though it must read a sibling field's value. The only form-owned exception is cross-field (plural) logic whose feedback shows at form level. The mechanism is undecided; this plan owns designing and implementing it.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                                  | Purpose                              |
| ---------------------- | -------------------------------------------------------------- | ------------------------------------ |
| `$WORKSPACE`           | Current working directory                                      | Workspace root directory.            |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                                   | Agent context files.                 |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                               | Repository root.                     |
| `$PLAN`                | `$PROJECT/_backlog/6-plan/plan-field-validation-encapsulation` | Plan and instructions.               |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                               | Signup fields and form.              |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                                    | `Field`/`Form` components.           |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                              | Headless `Field`/`Form` controllers. |

## Summary

The signup form is the current duplication site: `CreateUsernameField`/`CreatePasswordField`/`ConfirmPasswordField` each compute feedback messages from their rules, `ConfirmPasswordField` additionally syncs native validity via `setCustomValidity`, and then `SignupForm.handleSubmit` re-checks username length ≥ 3, password length/digit/symbol, and confirm equality before `mockSubmit`. One rule set, two owners, guaranteed drift. This plan gives each field unit sole ownership of its rules and feedback; the form keeps the submit gate (`form.isInvalid()`) plus genuinely form-level rules only.

## Context

### Upstream Work

- Plan: `signup-screen-review` – `$PROJECT/_backlog/3-now/plan-signup-screen-review/plan.md` — proto-iteration `encapsulate-field-validation-rules` extracted here (2027-01-01); user direction recorded there.
- User review feedback, 2026-12-31 session: fields should encapsulate their own validation rules; the real exception is only form-level cross-field (plural) logic with form-level feedback.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Completion)
- Guide – `$PACKAGE_COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)
- Headless field/form controllers – `$PACKAGE_COMPOSABLES/src/form/controllers/Field/`, `.../Form/` — current validity/feedback plumbing (`$feedback` is still `{}`).

---

## Scope

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Signup fields/form are the migration surface and proof.

**Changes:**

- Field units own their rules/feedback/validity; `SignupForm.handleSubmit` drops the duplicated field checks, keeping the `form.isInvalid()` gate and form-level error handling.

**Dependencies:**

- None.

### (Scope) Packages: Solid Composables + Standard UI

**Record:** `$PACKAGE_COMPOSABLES/_records/package.art`, `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — Only if the design proves the headless field/form API cannot express sibling-value rules or field-owned feedback today.

**Changes:**

- TBD by design iteration; no API change is pre-decided.

**Dependencies:**

- Design iteration outcome.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified in `$APP_DEMO` (signup screen `/app/`) and any touched package's CI.

---

## Items:

| Iteration / Instructions                                     | Status  |
| ------------------------------------------------------------ | ------- |
| Iteration: Design Field Validation Encapsulation `./plan.md` | `DRAFT` |

### Iteration: Design Field Validation Encapsulation

**Id:** `design-field-validation-encapsulation`

**Status:** `DRAFT`

**Purpose:** Decide how a field unit owns a rule that reads a sibling field's value, and where form-level exceptions live.

**Description:** Provisional draft iteration. The planner defines the audit (every rule/message/validity site across the three fields, `SignupForm`, headless `Field`/`Form`), the candidate mechanisms (sibling-value props/accessors — `ConfirmPasswordField` already receives `password` this way — vs field/form context registration vs native validity APIs), and the migration iteration that follows.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Audit duplication sites with file/line evidence; classify each rule field-bound vs form-level by the feedback-binding test.
- Decide the sibling-value mechanism and the feedback/validity ownership contract; record rejected alternatives.
- Define the migration iteration (fields + form, plus library changes only if proven necessary) with a browser gate: every current invalid case (empty, short username, weak password, mismatched passwords) still blocks submit with the same field feedback.

**Dependencies:**

- None.

**Commits:**

To be defined when refined.

---

## Work

### Next

Refine the design iteration (audit protocol + mechanism decision criteria).

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each scoped package; verify the signup screen in the browser (all invalid cases blocked with same feedback; valid submits).

---

## Coordination

### Not In Scope

- **Feedback colours/presentation** — delivered by `FieldFeedback` (Plan `field-feedback`, DONE).
- **Feedback variant vocabulary** — tracked separately (parking lot UNKNOWN).
- **A general validation framework** — the goal is ownership of the existing demo rules in the right units, not a new validator library, unless the design proves a small shared helper is the honest answer.

### Evidence

- No field rule is expressed in both a field unit and `SignupForm`.
- All current invalid cases still block submit with identical field feedback; valid form submits.
- Form-level code retains only the submit gate and genuinely form-level (plural cross-field) logic, if any remains.

### Findings

- Duplication site: `SignupForm.handleSubmit` re-checks username ≥ 3, password length/digit/symbol, confirm equality — all already expressed in the three field units for feedback.
- Precedent in situ: `ConfirmPasswordField` already receives the sibling `password` value as a prop and syncs native validity (`setCustomValidity`) from it — single-target cross-field feedback _can_ live in the field; the mechanism just isn't generalized/owned yet.
- Headless plumbing is thin: `field.$feedback` is `{}` in solid-composables `createField`; feedback visibility derives from touched/invalid state, so ownership today is demo-side convention, not controller contract.

### Decisions

- **Ownership follows feedback binding** — rule + message + validity for one field live in that field unit, even when the rule reads a sibling value; only form-level feedback (plural cross-field) may live in the form. (User direction, 2026-12-31.)
- **Extracted from `signup-screen-review`** — the proto-iteration became this plan so the mechanism work isn't trapped inside a demo-review plan; the signup plan keeps a pointer.

### Knowledge to Update

- None known; the design decision belongs in this plan, and any resulting field/form contract in the headless controllers' docs if APIs change.

### Follow Ups

- Invalid-form message after submit with focus-first-invalid link (signup offload) — fits the form-level exception if pursued; decide during design.

### Feedback

- None.
