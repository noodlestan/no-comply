# Plan: Add FieldFeedback Component

**ID:** `field-feedback`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Provide a tiny Form-group component that renders field feedback in a fixed semantic error colour, replacing the deprecated inline `hsla(var(--data-error-fg-color), 1)` style in demo fields.

**Description:** Add `FieldFeedback` to the Form group of `@no-comply/standard-ui`, modelled on `FieldLabel` and coloured through theme palette machinery (`bad` palette, `fg-saturated` level); document and exercise it in the demo sandbox, then adopt it in the signup fields. Iterations, commit blueprints, and instructions are to be defined by the planner.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                  | Purpose                                |
| ---------------------- | ---------------------------------------------- | -------------------------------------- |
| `$WORKSPACE`           | Current working directory                      | Workspace root directory.              |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                   | Agent context files.                   |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`               | Repository root.                       |
| `$PLAN`                | `$PROJECT/_backlog/6-plan/plan-field-feedback` | Plan, specification, and instructions. |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                    | Home of the new `FieldFeedback`.       |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`               | Playground page and signup fields.     |

## Summary

The signup fields render feedback as `<div {...field.$feedback} style={{ color: 'hsla(var(--data-error-fg-color), 1)' }}>`. That consumes `--data-error-fg-color`, a deprecated HSL tuple, instead of composing colour through palette variables as `Badge` does. This plan adds a dedicated `FieldFeedback` component with the error colour composed correctly, documents it in the demo sandbox, and adopts it in the three signup fields.

## Attachments

- Specification: `./specifications/component-standard-field-feedback.md`

## Context

### Upstream Work

- Plan: `signup-screen-review` – `$PROJECT/_backlog/5-refine/plan-signup-screen-review/plan.md` — consumer; its review found feedback not visibly red.
- Session offload: `session-offload-2026-12-18` – `$PROJECT/_backlog/5-refine/plan-signup-screen-review/session-offload-2026-12-18.md` — open findings for red feedback through a dedicated component with its own SCSS module.
- Plan: `standard-ui-new-badge-component` – `$PROJECT/_backlog/1-done/standard-ui-new-badge-component/plan.md` — model for this plan's structure, specifications, and colour composition.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.
- `write-spec` – `$WORKSPACE/.agents/skills/write-spec/SKILL.md` — component specification.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Specs – `$DOMAINS/specs/index.md`
- Work – `$DOMAINS/work/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$PACKAGE_STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)
- Component spec – `$PROJECT/_backlog/1-done/standard-ui-new-badge-component/specifications/component-standard-badge.md` — specification shape to mirror.
- Colour system – `$PACKAGE_STANDARD_UI/src/theme/mixins/color.scss`, `$PACKAGE_STANDARD_UI/src/theme/styles/surfaces/surfaces.scss` — `bad` palette selection for `danger`.

---

## Scope

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — Home of the new component.

**Changes:**

- Add `form/components/FieldFeedback/` (`FieldFeedback.tsx`, `createFieldFeedback.ts`, `types.ts`, `constants.ts`, `FieldFeedback.module.scss`, `index.ts`) and export it from the Form group.

**Dependencies:**

- None.

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Documents the component and consumes it in the signup fields.

**Changes:**

- Add a playground page for `FieldFeedback` mirroring `FieldLabel`'s, so the component is documented and visually testable in the sandbox.
- Replace the inline-styled `<div {...field.$feedback}>` in `CreatePasswordField.tsx`, `CreateUsernameField.tsx`, and `ConfirmPasswordField.tsx` with `FieldFeedback`.

**Dependencies:**

- `FieldFeedback` delivered in Standard UI.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified in `$PACKAGE_STANDARD_UI`, `$APP_DEMO`, and the browser sandbox (`/features/components/FieldFeedback#main`, signup screen at `/app/`).

---

## Items:

| Iteration / Instructions                           | Status  |
| -------------------------------------------------- | ------- |
| Iteration: Add FieldFeedback Component `./plan.md` | `DRAFT` |

### Iteration: Add FieldFeedback Component

**Id:** `add-field-feedback-component`

**Status:** `DRAFT`

**Purpose:** Deliver, document, and adopt the `FieldFeedback` component.

**Description:** Provisional draft iteration. The planner defines the final iterations, commit blueprints, and instructions for the component, its sandbox page, and adoption in the demo fields.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Add `FieldFeedback` to `form/components/` with colour composed via the `bad` palette at `fg-saturated`.
- Document and exercise the component on a playground page in the demo sandbox.
- Adopt `FieldFeedback` in the three signup fields, removing the inline `hsla(var(--data-error-fg-color), 1)` style.

**Dependencies:**

- None.

**Commits:**

To be defined by the planner.

---

## Work

### Next

Define iterations, commit blueprints, and instructions; finalize the specification.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each scoped package; verify the playground page and signup screen in the browser.

---

## Coordination

### Not In Scope

- **Feedback variants beyond error** — the `passive | info | success | warning | error` vocabulary is an open question from the signup review; v1 always prints in the error colour.
- **Migrating `Select`/`RangeInput` `hsla()` usages** — same deprecated token, separate work.
- **Extending `ContentPaletteVariant` with `bad`** — deferred alternative; v1 fixes the palette in the component SCSS.

### Evidence

- `FieldFeedback` renders feedback in the semantic `bad` colour on its playground page and on the signup screen.
- No `hsla(var(--data-error-fg-color)` remains in the demo fields.
- `npm run ci` passes in all scoped packages.

### Findings

- `Badge` composes colour via `ContentPaletteMixin` + `ComposeColorsMixin`: palette and level CSS variables applied through `apply-color`, never inline styles.
- `--data-error-fg-color` is a deprecated HSL tuple (`theme/styles/patterns/data.css`); semantic error is selected as the `bad` palette (`surfaces.scss`, `[data-message='danger']`).
- No headless feedback controller exists; `field.$feedback` is an empty object in `solid-composables` `createField`, so `FieldFeedback` is purely presentational like `FieldLabel` minus the headless compose.
- `FieldLabel` is the shape model: tiny factory + `size` class list + SCSS module in the Form group.

### Decisions

- **Name `FieldFeedback`** — mirrors `FieldLabel` and the `$feedback` slot; `FieldError` rejected as too narrow, `FormFeedback` rejected as colliding with `Form`.
- **Fixed error colour, no `color` prop in v1** — the component always prints in the semantic error colour.
- **No `size` prop in v1** — typography inherited, preserving current field appearance.
- **Renders a `<div>`** — drop-in replacement for the current feedback div.

### Knowledge to Update

- Playground sandbox page for `FieldFeedback` under `/features/components/FieldFeedback#main`.

### Follow Ups

- **Feedback variant vocabulary** — decide `passive | info | success | warning | error` against `Callout`/`ToastMessage` variants.
- **Deprecated `--data-*` HSL tuples** — migrate remaining `hsla(var(--data-…))` usages (`Select`, `RangeInput`).

### Feedback

- None.
