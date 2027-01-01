# Plan: Fix Select

**ID:** `fix-select`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Fix the Standard UI `Select` component's broken visuals and inconsistent sizing/focus behaviour — or decide its replacement — so the signup referral field (and every other consumer) renders a working dropdown.

**Description:** Provisional draft. The native-styled `Select` is visibly broken in the demo (parking lot: "Fix the visual breakage in the dropdown selector"), its size/padding/focus behaviour is inconsistent with sibling inputs, and it still composes state colours through the deprecated `hsla(var(--data-*))` tokens. A discovery task (`ListInputBox`, in `_backlog/8-discovery/`) aims to replace native `<select>` entirely but is unfinished. This plan first diagnoses the defects and decides fix-vs-replace, then implements the chosen path. No plan existed for this before (the 2026-12-18 session offload believed one was planned — it wasn't).

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                              | Purpose                                    |
| ---------------------- | ------------------------------------------ | ------------------------------------------ |
| `$WORKSPACE`           | Current working directory                  | Workspace root directory.                  |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`               | Agent context files.                       |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`           | Repository root.                           |
| `$PLAN`                | `$PROJECT/_backlog/6-plan/plan-fix-select` | Plan and instructions.                     |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                | Home of `Select` (and `ListInputBox` POC). |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`           | Signup referral field consumer.            |

## Summary

`Select` is the last input still rendering through legacy patterns: `Select.module.scss` sizes via `--size-*`/`--data-size-*` tokens unlike sibling inputs, and its `is-invalid`/`is-modified` states use `hsla(var(--data-error-fg-color), …)` / `hsla(var(--data-modified-*), …)` — the deprecated HSL-tuple composition that `FieldFeedback`/`Badge` replaced with palette machinery. Visually it breaks in the demo today. This plan diagnoses first (what exactly is broken, per state/size/browser), then either repairs `Select` to the current input patterns or accelerates the `ListInputBox` replacement — one decision, recorded with evidence.

## Context

### Upstream Work

- Parking lot (`$PROJECT/_backlog/_parking-lot.md`): "Fix the visual breakage in the dropdown selector" (tracked here from 2027-01-01).
- Session offload 2026-12-18 (`signup-screen-review`): "Select still visually broken — believed already planned" with scope sketch "size, provider, padding, focus styles" — no such plan existed in `_backlog/6-plan/` (verified 2027-01-01); this plan is that missing plan.
- Discovery: `task-standard-ui-list-input-box` – `$PROJECT/_backlog/8-discovery/ui/components/task-standard-ui-list-input-box/task.md` — replacement candidate (custom listbox, unfinished).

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
- Guide – `$PACKAGE_STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)
- Colour system – `$PACKAGE_STANDARD_UI/src/theme/mixins/color.scss` — current palette composition (see Plan `field-feedback` findings).

---

## Scope

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — `Select` component and styles; possibly the `ListInputBox` replacement path.

**Changes:**

- TBD by diagnosis: repair `Select` visuals/states to current input patterns, or spec the replacement adoption. No path is pre-decided.

**Dependencies:**

- Diagnosis outcome.

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Signup referral field is the visible consumer/repro.

**Changes:**

- Verify the referral `Select` in the signup form after the fix (or migrate it if replacement is chosen).

**Dependencies:**

- Standard UI outcome.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified in `$PACKAGE_STANDARD_UI`, `$APP_DEMO`, and the browser (Select playground + signup screen).

---

## Items:

| Iteration / Instructions                       | Status  |
| ---------------------------------------------- | ------- |
| Iteration: Diagnose Select Defects `./plan.md` | `DRAFT` |

### Iteration: Diagnose Select Defects

**Id:** `diagnose-select-defects`

**Status:** `DRAFT`

**Purpose:** Produce an evidence-backed defect list and a fix-vs-replace recommendation for `Select`.

**Description:** Provisional draft iteration. The planner defines the inspection matrix (sizes, states incl. invalid/modified/disabled, focus, provider-less usage in `Field`, browser rendering of the native dropdown) against sibling inputs (`TextInput`), plus the deprecated-token inventory. Output is a decision record feeding the implementation iteration.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Per-state/per-size visual diff of `Select` vs sibling inputs in the playground and signup referral field, with screenshots.
- Inventory deprecated `hsla(var(--data-*))` usages in `Select.module.scss`.
- Assess `ListInputBox` discovery maturity as replacement; recommend repair or replace with reasons (the planner defines the decision criteria; a product call may be escalated to the user).

**Dependencies:**

- None.

**Commits:**

To be defined when refined.

---

## Work

### Next

Refine the diagnosis iteration (inspection matrix + decision criteria) before touching styles.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each scoped package; verify Select playground and signup referral field in the browser.

---

## Coordination

### Not In Scope

- **Finishing the `ListInputBox` discovery** — it is a decision input here, not a deliverable; if replacement is chosen it gets its own plan.
- **Legacy `_backlog/7-backlog/` Select drafts** — treated as untrusted legacy (user direction 2027-01-01); this plan derives requirements from live defects, not from those drafts.

### Evidence

- Diagnosis table: every defect with screenshot, state, and owning token/style.
- After implementation: Select renders consistently with sibling inputs in all sizes/states; no deprecated `hsla(var(--data-*))` remains in `Select.module.scss`; signup referral field verified in browser.

### Findings

- No `fix-select` plan existed anywhere in `_backlog/` at draft time despite the Dec-18 offload believing otherwise; the only Select artefacts are the component itself, legacy 7-backlog drafts (untrusted), and the ListInputBox discovery.
- `Select.module.scss` still composes `is-invalid`/`is-modified` colours via deprecated `hsla(var(--data-error-fg-color), …)` HSL tuples — the same deprecated pattern removed from demo fields by Plan `field-feedback`.
- Signup referral field usage is provider-less (`<Select id={field.$input.id} …>` inside `Field`), matching the offload's "provider" concern.

### Decisions

- **Diagnose before prescribing** — fix-vs-replace is decided on defect evidence and ListInputBox maturity, not assumed in this draft.
- **Legacy 7-backlog drafts are not a requirements source** for this plan.

### Knowledge to Update

- None known.

### Follow Ups

- If replacement wins: spin up the ListInputBox delivery plan from the discovery task and migrate consumers.

### Feedback

- None.
