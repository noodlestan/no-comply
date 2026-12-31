# Plan: Add FieldFeedback Component

**ID:** `field-feedback`

**Status:** `READY`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Provide a tiny Form-group component that renders field feedback in a fixed semantic error colour, replacing the deprecated inline `hsla(var(--data-error-fg-color), 1)` style in demo fields.

**Description:** Add `FieldFeedback` to the Form group of `@no-comply/standard-ui`, modelled on `FieldLabel` and coloured through theme palette machinery (`bad` palette, `fg-saturated` level); document and exercise it in the demo sandbox, then adopt it in the signup fields. Three `READY` iterations, each with a self-contained instructions file and one commit blueprint.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                 | Purpose                                |
| ---------------------- | --------------------------------------------- | -------------------------------------- |
| `$WORKSPACE`           | Current working directory                     | Workspace root directory.              |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                  | Agent context files.                   |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`              | Repository root.                       |
| `$PLAN`                | `$PROJECT/_backlog/3-now/plan-field-feedback` | Plan, specification, and instructions. |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                   | Home of the new `FieldFeedback`.       |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`              | Playground page and signup fields.     |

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

| Iteration / Instructions                                                                                  | Status |
| --------------------------------------------------------------------------------------------------------- | ------ |
| Iteration: Add FieldFeedback Component `./instructions/add-field-feedback-component.md`                   | `DONE` |
| Iteration: Document FieldFeedback Playground `./instructions/document-field-feedback-playground.md`       | `DONE` |
| Iteration: Adopt FieldFeedback in Signup Fields `./instructions/adopt-field-feedback-in-signup-fields.md` | `DONE` |

### Iteration: Add FieldFeedback Component

**Id:** `add-field-feedback-component`

**Status:** `DONE`

**Purpose:** Deliver the `FieldFeedback` component in Standard UI so field feedback renders in the fixed semantic error colour without inline styles.

**Description:** Add the six-file `FieldFeedback` component under `form/components/` modelled on `FieldLabel` (factory with no headless/mixin composition, empty own props), colour composed in its SCSS module from the `bad` palette at `fg-saturated`, and export it from the Form group barrel.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Create `$PACKAGE_STANDARD_UI/src/form/components/FieldFeedback/` with `constants.ts`, `types.ts`, `createFieldFeedback.ts`, `FieldFeedback.tsx`, `FieldFeedback.module.scss`, and `index.ts`.
- Compose colour in SCSS only: `set-palette(__field-feedback-fg, bad)`, `set-level(__field-feedback-fg, fg-saturated)`, `apply-color(color, __field-feedback-fg)` in layer `lib.standard-ui.field-feedback`.
- Add `export * from './FieldFeedback';` to `$PACKAGE_STANDARD_UI/src/form/components/index.ts`.

**Instructions:** `./instructions/add-field-feedback-component.md`

**Dependencies:**

- None.

#### Commits:

| ID                             | Repository / Checkout / Branch  | Policy   | Hash      | Status      |
| ------------------------------ | ------------------------------- | -------- | --------- | ----------- |
| `add-field-feedback-component` | No Comply / `$PROJECT` / `main` | `NOPUSH` | `3beeb5f` | `COMMITTED` |

##### Commit: add-field-feedback-component

**Repository:** No Comply

**Message:**

```
build(standard-ui): Add FieldFeedback component.

- Add `FieldFeedback` under `form/components/` in the semantic `bad` colour.
- Export it from the Form group barrel.
```

---

### Iteration: Document FieldFeedback Playground

**Id:** `document-field-feedback-playground`

**Status:** `DONE`

**Purpose:** Make `FieldFeedback` documented and visually testable in the demo sandbox, mirroring how `FieldLabel` reaches `/features/components/FieldLabel` and how `Badge` was registered for the sandbox.

**Description:** Register `FieldFeedback` in the demo render scope (`STATIC_SCOPE`) and add an explicit sandbox example entry for it, so `/features/components/FieldFeedback#main` and its playground render the component instead of the placeholder example or a not-found page.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Import `FieldFeedback` from `@no-comply/standard-ui` and add it to `STATIC_SCOPE` (form section) in `$APP_DEMO/src/app/controllers/RenderExample/constants.ts`.
- Add a `FieldFeedback` examples entry (basic usage, fixed error colour rationale) to the docs data in `$APP_DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`.
- Regenerate extracted entity metadata locally (`npm run extract` in `$PACKAGE_STANDARD_UI`) so the component page resolves `FieldFeedback`; `dist/` output is not committed.

**Instructions:** `./instructions/document-field-feedback-playground.md`

**Dependencies:**

- Iteration: Add FieldFeedback Component must be completed first.

#### Commits:

| ID                                   | Repository / Checkout / Branch  | Policy   | Hash      | Status      |
| ------------------------------------ | ------------------------------- | -------- | --------- | ----------- |
| `document-field-feedback-playground` | No Comply / `$PROJECT` / `main` | `NOPUSH` | `642c65c` | `COMMITTED` |

##### Commit: document-field-feedback-playground

**Repository:** No Comply

**Message:**

```
build(standard-ui-demo): Add FieldFeedback to render scope and component examples.

- Add a `FieldFeedback` sandbox example in the semantic error colour.
```

---

### Iteration: Adopt FieldFeedback in Signup Fields

**Id:** `adopt-field-feedback-in-signup-fields`

**Status:** `DONE`

**Purpose:** Remove the deprecated inline `hsla(var(--data-error-fg-color), 1)` feedback style from the signup fields by adopting `FieldFeedback`.

**Description:** In `CreatePasswordField.tsx`, `CreateUsernameField.tsx`, and `ConfirmPasswordField.tsx`, import `FieldFeedback` and replace the inline-styled feedback `<div>` with `<FieldFeedback {...field.$feedback}>`, keeping the `Show` wrappers, `field.$feedback` spread, feedback messages, and all validation logic unchanged.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Add `FieldFeedback` to the `@no-comply/standard-ui` import in each of the three field files under `$APP_DEMO/src/app/screens/AppHomeScreen/fields/`.
- Replace each `<div {...field.$feedback} style={{ color: 'hsla(var(--data-error-fg-color), 1)' }}>{feedbackMessage()}</div>` with `<FieldFeedback {...field.$feedback}>{feedbackMessage()}</FieldFeedback>`.
- Keep every `<Show when={field.hasFeedback()}>` wrapper and all other field markup and logic unchanged.

**Instructions:** `./instructions/adopt-field-feedback-in-signup-fields.md`

**Dependencies:**

- Iteration: Add FieldFeedback Component must be completed first.
- Iteration: Document FieldFeedback Playground must be completed first.

#### Commits:

| ID                                      | Repository / Checkout / Branch  | Policy   | Hash      | Status      |
| --------------------------------------- | ------------------------------- | -------- | --------- | ----------- |
| `adopt-field-feedback-in-signup-fields` | No Comply / `$PROJECT` / `main` | `NOPUSH` | `53dbcff` | `COMMITTED` |

##### Commit: adopt-field-feedback-in-signup-fields

**Repository:** No Comply

**Message:**

```
refactor(standard-ui-demo): Adopt FieldFeedback in signup fields.

- Replace inline error-colour `<div>` feedback with `FieldFeedback`.
```

---

## Work

### Next

Delegate iteration `add-field-feedback-component` to an `agent-worker`; then delegate `document-field-feedback-playground` and `adopt-field-feedback-in-signup-fields`.

### Blockers

- None.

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

- `FieldFeedback` renders feedback in the semantic `bad` colour on its playground page and on the signup screen, evidenced by browser screenshots (or an explicit statement in the iteration report when screenshot tooling is unavailable).
- No `hsla(var(--data-error-fg-color)` remains in the demo fields.
- `npm run ci` passes in all scoped packages.

### Findings

- `Badge` composes colour via `ContentPaletteMixin` + `ComposeColorsMixin`: palette and level CSS variables applied through `apply-color`, never inline styles.
- `--data-error-fg-color` is a deprecated HSL tuple (`theme/styles/patterns/data.css`); semantic error is selected as the `bad` palette (`surfaces.scss`, `[data-message='danger']`).
- No headless feedback controller exists; `field.$feedback` is an empty object in `solid-composables` `createField`, so `FieldFeedback` is purely presentational like `FieldLabel` minus the headless compose.
- `FieldLabel` is the shape model: tiny factory + `size` class list + SCSS module in the Form group.
- Spec colour composition verified against live theme: `def-color-palette(bad, --p-red)` and `def-color-level(fg-saturated, 300)` exist under `[data-theme-standard]` in `theme/styles/foundations/color.scss`; `set-palette(name, bad)` / `set-level(name, fg-saturated)` / `apply-color(color, name)` match `theme/mixins/color.scss` signatures and existing uses (`forms.scss` `input-invalid`, `BadgeMixin` fg level).
- A no-compose factory precedent exists (`ContentPaletteMixin`, `AlignContentHeightMixin`): destructure only `[locals, expose]` from `createExposable`; empty props precedent is `MenuMixinProps = object` with `definePropKeys<...>()([])`.
- Playground registration is data-driven, not a per-component route: generic `/:component` and `/:component/playground` routes in `FeaturesRoutes.tsx` resolve the component from extracted `dist/meta.json` (`MetaProvider`), the sidebar groups it by extracted `group` (`form`), and sandbox examples render through `STATIC_SCOPE` in `RenderExample/constants.ts`. `FieldLabel` has no explicit docs-data entry (placeholder fallback); `Badge` shows the explicit-entry precedent, including its registration commit touching only `RenderExample/constants.ts` and `fetchComponentDocsData.tsx`.
- The pre-commit hook (lefthook) runs clean → extract → `peer:check` → root `ci`; `extract` regenerates `dist/meta.json` (git-ignored), which the demo component page needs before it can resolve `FieldFeedback` locally.
- Neither `$PACKAGE_STANDARD_UI/src` nor `$APP_DEMO/src` contains unit test files, so verification is `npm run ci` plus the browser sandbox/signup checks, as with `Badge`.

### Decisions

- **Name `FieldFeedback`** — mirrors `FieldLabel` and the `$feedback` slot; `FieldError` rejected as too narrow, `FormFeedback` rejected as colliding with `Form`.
- **Fixed error colour, no `color` prop in v1** — the component always prints in the semantic error colour.
- **No `size` prop in v1** — typography inherited, preserving current field appearance.
- **Renders a `<div>`** — drop-in replacement for the current feedback div.
- **Three iterations, one commit each** — component, sandbox registration, and field adoption are independently verifiable and independently revertible; the sandbox iteration mirrors the `Badge` registration commit (`build(standard-ui-demo): Add Badge to render scope and component examples.`).
- **Execute fully before remaining `signup-screen-review` feedback** — user confirmed `field-feedback` runs now in planned order; the adoption iteration's `REPORT A BLOCKER` guard protects against upstream field-markup drift.
- **Explicit sandbox example for `FieldFeedback`** — unlike `FieldLabel`'s placeholder fallback. A named example stating the fixed error colour makes the component's purpose testable at `/features/components/FieldFeedback#main`.

### Knowledge to Update

- Playground sandbox page for `FieldFeedback` under `/features/components/FieldFeedback#main`.

### Follow Ups

- **Feedback variant vocabulary** — decide `passive | info | success | warning | error` against `Callout`/`ToastMessage` variants.
- **Deprecated `--data-*` HSL tuples** — migrate remaining `hsla(var(--data-…))` usages (`Select`, `RangeInput`).

### Feedback

- None.
