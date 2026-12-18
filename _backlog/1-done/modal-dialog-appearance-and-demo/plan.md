# Plan: Fix ModalDialog Appearance and Demo

**ID:** `modal-dialog-appearance-and-demo`

**Status:** `DONE`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Give `ModalDialog` correct native-dialog presentation and a clean playground harness after the lifecycle migration.

**Description:** Center the dialog, style its `::backdrop`, wire an accessible name to the dialog region, correct size CSS, remove dead closing-transition CSS, and retire the obsolete `Close (immediate)` demo control.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable       | Resolved Path                                               | Purpose                               |
| -------------- | ----------------------------------------------------------- | ------------------------------------- |
| `$WORKSPACE`   | Current working directory                                   | Workspace root directory.             |
| `$DOMAINS`     | `$WORKSPACE/.agents/domains`                                | Agent context files.                  |
| `$PROJECT`     | `$WORKSPACE/checkouts/no-comply`                            | Repository root for all code changes. |
| `$PLAN`        | `$PROJECT/_backlog/1-done/modal-dialog-appearance-and-demo` | Plan, instructions, and reports.      |
| `$COMPOSABLES` | `$PROJECT/libs/solid-composables`                           | Dialog mixin styles.                  |
| `$STANDARD_UI` | `$PROJECT/libs/standard-ui`                                 | Dialog component and styles.          |
| `$DEMO`        | `$PROJECT/apps/standard-ui-demo`                            | Playground harness and examples.      |

## Summary

Restore the visual contract of the native `<dialog>` and clean up demo artefacts left by the old close workaround. Appearance features use `build` commits; corrections use `fix` commits.

## Scope

Work spans `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO` in `$PROJECT`, with preview at `/features/components/ModalDialog#main` after every iteration.

### (Scope) Package: Solid Composables

**Record:** `$COMPOSABLES/_records/package.art`

**Role:** — Shared dialog mixin styles changed.

**Changes:**

- Remove the dead `[data-modal-dialog-is-closing]` transition rule.

**Dependencies:**

- None.

### (Scope) Package: Standard UI

**Record:** `$STANDARD_UI/_records/package.art`

**Role:** — Dialog presentation and accessible name changed.

**Changes:**

- Center the native dialog with `margin: auto` and `inset: 0`.
- Style `::backdrop`.
- Generate one label id and pass it to the `Surface` root as `aria-labelledby` and to `$label` as `id`, eliminating `AriaRegionAPI` warnings.
- Correct `max-height` values from `vw` to `vh`.

**Dependencies:**

- None for centering/backdrop; label wiring depends on the native lifecycle already delivered.

### (Scope) Application: Standard UI Demo

**Record:** `$DEMO/_records/package.art`

**Role:** — Harness cleanup and preview surface.

**Changes:**

- Remove `Close (immediate)` from `ModalDialogDemo` and update example descriptions/evidence that reference it.
- Migrate `QuitAppDialog` and `AppHomeScreen` off legacy call patterns: `onDiscard`, ineffective `focusable`, and `<Show>` gating without native `onClose`.
- Verify visual and accessibility outcomes in the browser after each iteration.

**Dependencies:**

- Public component changes in `$STANDARD_UI`.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in the `$PROJECT` checkout across the three scoped packages, with `/features/components/ModalDialog#main` as the preview surface.

## Context

### Upstream Work

- Plan: `modal-dialog-native-api` – `$PROJECT/_backlog/1-done/modal-dialog-native-api/plan.md` — delivered the native lifecycle and explicitly deferred appearance and labels.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.
- `render-template` – `$WORKSPACE/.agents/skills/render-template/SKILL.md` — rendering instruction files.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`
- Commits – `$DOMAINS/commits/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Items:

| Iteration / Instructions                 | Status  |
| ---------------------------------------- | ------- |
| Iteration: Build Dialog Centering        | `DONE`  |
| Iteration: Build Dialog Backdrop         | `DONE`  |
| Iteration: Fix Aria Region Label         | `READY` |
| Iteration: Fix Dialog Sizes and Dead CSS | `DONE`  |
| Iteration: Fix Demo Harness              | `DONE`  |

### Iteration: Build Dialog Centering

**Id:** `build-dialog-centering`

**Status:** `DONE`

**Purpose:** Center the native dialog in the viewport.

**Description:** Add explicit centring styles to the `ModalDialog` class so top-layer presentation does not depend on author layout.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- In `$STANDARD_UI/src/dialog/components/ModalDialog/ModalDialog.module.scss`, set `margin: auto` and `inset: 0` on `.ModalDialog`.
- Verify in the playground that each size renders centred.

**Instructions:** `./instructions/build-dialog-centering.md`

**Dependencies:**

- None.

#### Commits:

| ID                       | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| ------------------------ | ------------------------------------------------------- | -------- | ------- | ----------- |
| `build-dialog-centering` | No Comply / `$PROJECT` / `temp/modal-dialog-appearance` | `NOPUSH` | 54a17ed | `COMMITTED` |

##### Commit: build-dialog-centering

**Repository:** No Comply

**Message:**

build(modal-dialog): Center native dialog in the viewport.

### Iteration: Build Dialog Backdrop

**Id:** `build-dialog-backdrop`

**Status:** `DONE`

**Purpose:** Give the modal dialog a visible backdrop.

**Description:** Style the native `::backdrop` pseudo-element owned by the top layer.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Add a `::backdrop` rule to `$STANDARD_UI/src/dialog/components/ModalDialog/ModalDialog.module.scss`.
- Verify the backdrop appears and dims the page in the playground.

**Instructions:** `./instructions/build-dialog-backdrop.md`

**Dependencies:**

- Build Dialog Centering.

#### Commits:

| ID                      | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| ----------------------- | ------------------------------------------------------- | -------- | ------- | ----------- |
| `build-dialog-backdrop` | No Comply / `$PROJECT` / `temp/modal-dialog-appearance` | `NOPUSH` | d8ce7aa | `COMMITTED` |

##### Commit: build-dialog-backdrop

**Repository:** No Comply

**Message:**

build(modal-dialog): Style the native dialog backdrop.

### Iteration: Fix Aria Region Label

**Id:** `fix-aria-region-label`

**Status:** `DONE`

**Purpose:** Remove `AriaRegionAPI` warnings by giving the dialog region an accessible name.

**Description:** Share one generated label id between the `Surface` root and the `$label` element.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Generate a single id in `$STANDARD_UI/src/dialog/components/ModalDialog/createModalDialog.ts`.
- Pass it as `aria-labelledby` on `_surface` and as `id` on `$label`.
- Verify no `AriaRegionAPI: when role is set, label or aria-labelledby are required` warning appears in the playground.

**Instructions:** `./instructions/fix-aria-region-label.md`

**Dependencies:**

- Build Dialog Backdrop.

#### Commits:

| ID                      | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| ----------------------- | ------------------------------------------------------- | -------- | ------- | ----------- |
| `fix-aria-region-label` | No Comply / `$PROJECT` / `temp/modal-dialog-appearance` | `NOPUSH` | 104a705 | `COMMITTED` |

##### Commit: fix-aria-region-label

**Repository:** No Comply

**Message:**

fix(modal-dialog): Label the dialog region for screen readers.

### Iteration: Fix Dialog Sizes and Dead CSS

**Id:** `fix-dialog-sizes-and-dead-css`

**Status:** `DONE`

**Purpose:** Correct vertical size limits and remove a dead transition contract.

**Description:** Replace `vw` with `vh` in `max-height` rules and delete the unused closing-transition selector.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Change `max-height: 50vw/75vw/90vw` to `50vh/75vh/90vh` in `$STANDARD_UI/src/dialog/components/ModalDialog/ModalDialog.module.scss`.
- Delete `[data-modal-dialog-is-closing] { transition: all 1ms; }` from `$COMPOSABLES/src/modal/mixins/ModalDialog/ModalDialogMixin.module.scss`.
- Verify all three sizes in the playground.

**Instructions:** `./instructions/fix-dialog-sizes-and-dead-css.md`

**Dependencies:**

- Fix Aria Region Label.

#### Commits:

| ID                              | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| ------------------------------- | ------------------------------------------------------- | -------- | ------- | ----------- |
| `fix-dialog-sizes-and-dead-css` | No Comply / `$PROJECT` / `temp/modal-dialog-appearance` | `NOPUSH` | 3ac36a3 | `COMMITTED` |

##### Commit: fix-dialog-sizes-and-dead-css

**Repository:** No Comply

**Message:**

fix(modal-dialog): Correct size heights and remove dead transition CSS.

### Iteration: Fix Demo Harness

**Id:** `fix-demo-harness`

**Status:** `DONE`

**Purpose:** Retire the obsolete `Close (immediate)` control and align demo evidence.

**Description:** Remove the workaround button, rely on native `onClose`, and update example descriptions and reports that still reference it.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Remove `Close (immediate)` from `$DEMO/src/app/content/examples/ModalDialogDemo/ModalDialogDemo.tsx`.
- Update playground example descriptions in `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`.
- Update `$DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx` to stop passing the dead `onDiscard` prop, use native `onClose` to drive its `show` signal, and use `trapFocus` when `focusable` is intended.
- Simplify `$DEMO/src/app/screens/AppHomeScreen/AppHomeScreen.tsx` so the QUIT buttons exercise the migrated dialog without manual duplicate state.
- Update the completed plan's evidence wording only where it names `Close (immediate)` as a required step.
- Verify open/close/reopen and all visual fixes in the playground.

**Instructions:** `./instructions/fix-demo-harness.md`

**Dependencies:**

- Fix Dialog Sizes and Dead CSS.

#### Commits:

| ID                 | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| ------------------ | ------------------------------------------------------- | -------- | ------- | ----------- |
| `fix-demo-harness` | No Comply / `$PROJECT` / `temp/modal-dialog-appearance` | `NOPUSH` | 14a5106 | `COMMITTED` |

##### Commit: fix-demo-harness

**Repository:** No Comply

**Message:**

fix(modal-dialog): Remove obsolete immediate-close demo control.

---

## Work

### Next

Plan the iterations to `READY` and write self-contained instructions, starting with `build-dialog-centering`.

### Blockers

- No milestone record exists in `$PROJECT` to update with these plans; the owning work item needs confirmation.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from the package being changed.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each scoped package; rebuild `$DEMO` and verify the playground route after every iteration.

---

## Coordination

### Not In Scope

- **Sticky behaviour** — retained as implemented.
- **New dismissal props** — tracked in `modal-dialog-dismissal-props`.

### Evidence

- **Dialog is visually centred** at all three sizes.
- **Backdrop is visible** when the dialog is open.
- **No AriaRegion warnings** in the playground console.
- **No `Close (immediate)` control** remains in the demo.
- **No `onDiscard` references** remain in `$DEMO`, and QuitApp reopens after ESC.
- **`npm run ci` passes** in all scoped packages.

### Findings

- `createAriaRegion` logs when a role is set without `label` or `aria-labelledby`; `Surface` currently receives neither from `ModalDialog`.
- Size SCSS uses `vw` for `max-height`, which does not express viewport height.
- The `[data-modal-dialog-is-closing]` selector has no producer after the native lifecycle migration.
- `Close (immediate)` no longer serves a purpose because native `onClose` unmounts the harness.
- `QuitAppDialog` still passes `onDiscard`, which has no producer in the current controller; its `focusable` prop is inert without `trapFocus`, and its `<Show>` gate has no `onClose`, so ESC leaves the caller's `show` signal stale and the dialog cannot reopen.

### Decisions

- **Appearance features use `build` commits** — centering and backdrop.
- **Corrections use `fix` commits** — label, sizes, dead CSS, demo harness.
- **Five iterations** keep each visual change independently previewable.
- **`sticky` is unchanged**.

### Knowledge to Update

- None.

### Follow Ups

- **`QuitAppDialog` maps native `onClose` to `onCancel` unconditionally** — Confirm also reports cancel; deferred from review, no re-delegation authorized.
- Dismissal props are tracked in `modal-dialog-dismissal-props`.

### Feedback

- None.
