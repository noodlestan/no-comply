# Milestone: Signup Demo Completion

**ID:** `signup-demo-completion`

**Status:** `PLANNING`

**Template:** `$DOMAINS/milestones/templates/milestone.tart`

**Has Context File:** `FALSE`

**Skill:** `write-milestone`

**Purpose:** Finish the signup demo experience: complete the remaining review fixes, move validation ownership into the field units, and repair the broken referral Select.

**Description:** Groups three plans under one coherent outcome — a signup demo that is correct, honest, and maintainable. Plan `field-feedback` (DONE) and Plan `pressable-keyboard-activation` (DONE) already delivered the feedback-colour and keyboard-activation parts of this outcome; the remaining work is the signup review remainder, field-validation encapsulation, and the Select repair-or-replace decision.

## Mandatory Reading

::READ `$DOMAINS/milestones/structures/milestone.art` (Structure) — Defines the milestone structure and nested types.

---

## Path Variables

| Variable               | Resolved Path                                              | Purpose                              |
| ---------------------- | ---------------------------------------------------------- | ------------------------------------ |
| `$WORKSPACE`           | Current working directory                                  | Workspace root directory.            |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                               | Agent context files.                 |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                           | Repository root.                     |
| `$MILESTONE`           | `$PROJECT/_roadmap/3-now/milestone-signup-demo-completion` | Milestone record.                    |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                           | Signup demo surface.                 |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                                | `Field`/`Select` components.         |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                          | Headless `Field`/`Form` controllers. |

## Summary

The signup demo is mostly delivered (validation gating, Signup/Home split, red `FieldFeedback`, keyboard submit) but not finished: the submit button still needs its sizing pass, remaining user feedback parts are outstanding, validation rules are duplicated between fields and form, and the referral `Select` renders broken. This milestone finishes it as one coherent piece of work.

## Scope

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Signup screen, fields, and form.

**Changes:**

- Finish the review remainder (submit size, remaining feedback parts).
- Migrate fields/form to field-owned validation (no duplicated checks).
- Verify referral Select after its repair/replacement.

**Dependencies:**

- None.

### (Scope) Packages: Standard UI + Solid Composables

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`, `$PACKAGE_COMPOSABLES/_records/package.art`

**Role:** — `Field`/`Form` validation plumbing and `Select` only if designs prove demo-side ownership insufficient.

**Changes:**

- TBD by the encapsulation design and Select diagnosis; no library API change is pre-decided.

**Dependencies:**

- None.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified in `$APP_DEMO` (signup screen `/app/`, browser) and scoped package CI.

## Context

### Upstream Work

- User priorities, 2027-01-01: meta.json reliability first (separate milestone), then form/field validation encapsulation, then finishing the signup demo.
- Plan: `signup-screen-review` (`READY`, `_backlog/3-now/`) — iterations 1–2 delivered; remainder + extracted proto-iteration tracked here.
- Session offloads/feedback: `$PROJECT/_backlog/3-now/plan-signup-screen-review/session-offload-2026-12-18.md` and the 2026-12-31 review session recorded in that plan.

### Required Skills

- `write-milestone` – `$WORKSPACE/.agents/skills/write-milestone/SKILL.md` — coordinating this milestone.
- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — refining downstream plans.

### Domains

- Milestones – `$DOMAINS/milestones/index.md`
- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Phases

| Index | Name                           | Status     |
| ----- | ------------------------------ | ---------- |
| 1     | Finish signup review remainder | `READY`    |
| 2     | Encapsulate field validation   | `PLANNING` |
| 3     | Fix Select                     | `PLANNING` |

### Phase: 1 — Finish signup review remainder

**Goal:** Close out the original review: submit-button size and any remaining user feedback parts.

**Description:** Delivered by Plan `signup-screen-review` (iterations 1–2 DONE; feedback colour and keyboard activation already delivered by Plans `field-feedback` and `pressable-keyboard-activation`).

**Status:** `READY`

**Dependencies:**

- None.

### Phase: 2 — Encapsulate field validation

**Goal:** Each field unit owns its rules, feedback, and validity; the form keeps only form-level logic.

**Description:** Delivered by Plan `field-validation-encapsulation` (extracted from the signup proto-iteration, 2027-01-01). Design first, then migrate demo fields/form; library API changes only if proven necessary.

**Status:** `PLANNING`

**Dependencies:**

- None.

### Phase: 3 — Fix Select

**Goal:** The referral Select renders consistently with sibling inputs, or is replaced per the diagnosis decision.

**Description:** Delivered by Plan `fix-select` (diagnose defects → repair or replace, informed by the ListInputBox discovery).

**Status:** `PLANNING`

**Dependencies:**

- None.

---

## Items:

| Phase | Resource / Record                                                                                             | Status  |
| ----- | ------------------------------------------------------------------------------------------------------------- | ------- |
| 1     | Plan: `signup-screen-review` `$PROJECT/_backlog/3-now/plan-signup-screen-review/plan.md`                      | `READY` |
| -     |                                                                                                               |         |
| 2     | Plan: `field-validation-encapsulation` `$PROJECT/_backlog/6-plan/plan-field-validation-encapsulation/plan.md` | `DRAFT` |
| -     |                                                                                                               |         |
| 3     | Plan: `fix-select` `$PROJECT/_backlog/6-plan/plan-fix-select/plan.md`                                         | `DRAFT` |

---

## Work

### Next

Execute the signup remainder, then refine `field-validation-encapsulation` and `fix-select` from draft to delegatable.

### Blockers

- **Dev-server reliability** blocked by `meta.json` crashes during clean/extract cycles — tracked as Milestone `demo-infrastructure-reliability` (priority 1 overall).

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each scoped package; verify the signup screen and Select in the browser.

---

## Coordination

### Not In Scope

- **Publishing/releases** — Plan `release-no-comply-libraries` remains separate (ungrouped) until the user schedules it.
- **Legacy `_backlog/7-backlog/` drafts** — untrusted legacy (user direction 2027-01-01); not a requirements source for this milestone.

### Evidence

- Signup screen: valid submit reaches Home via click/Enter/Space; every invalid case blocks with the same field feedback.
- No validation rule is expressed in both a field unit and `SignupForm`.
- Referral Select renders consistently with sibling inputs (or its replacement does) in the signup form.

### Findings

- Delivered already under this outcome: validation gating + screen split (`c0c105e`), `FieldFeedback` colour (`field-feedback` DONE), keyboard submit (`pressable-keyboard-activation` DONE).
- Remaining duplication: `SignupForm.handleSubmit` repeats field rules (username/password/confirm) that field units already express.
- `Select` still uses deprecated `hsla(var(--data-*))` state tokens and renders broken in the demo.

### Decisions

- **Small milestone, three plans** — signup remainder, encapsulation, and Select are one user-visible outcome (a finished signup demo) but independently verifiable/revertible plans.
- **Encapsulation extracted to its own plan** — the mechanism may touch headless controllers, so it outgrew the signup proto-iteration.

### Knowledge to Update

- None known at creation.

### Follow Ups

- Schedule Plan `release-no-comply-libraries` once the demo is finished (it republishes the signup closures).

### Feedback

- None.
