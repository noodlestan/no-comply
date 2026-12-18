# Plan: Migrate ModalDialog to Native Dialog API

**ID:** `modal-dialog-native-api`

**Status:** `DONE`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Make the native HTML `<dialog>` element the single source of truth for `ModalDialog` open state, focus, dismissal, and lifecycle in Standard UI.

**Description:** Instrument and reproduce the remaining demo failures, move close state onto native `close`/`cancel` events, remove div-era Escape and focus-trap workarounds, define `sticky` and `focusable` against the native lifecycle, decide the `Portal` contract, and add regression coverage across `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable         | Resolved Path                                      | Purpose                                         |
| ---------------- | -------------------------------------------------- | ----------------------------------------------- |
| `$WORKSPACE`     | Current working directory                          | Workspace root directory.                       |
| `$DOMAINS`       | `$WORKSPACE/.agents/domains`                       | Agent context files.                            |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                   | Repository root for all code changes.           |
| `$PLAN`          | `$PROJECT/_backlog/1-done/modal-dialog-native-api` | Plan, instructions, and reports.                |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                     | Modal lifecycle and context.                    |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables`                  | Headless dialog, portal, pressable, focus trap. |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                        | `ModalDialog` component and styles.             |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                   | Playground examples and manual harness.         |

## Summary

Replace the animation-event-based `close()` promise and custom Escape/focus handling with native `<dialog>` events so that `ModalDialog` opens, closes, and reopens reliably. Define `sticky` and `focusable` against the native lifecycle, delete the redundant modal stack service outright, and keep every iteration previewable in the playground before moving on.

## Scope

Work spans four packages in `$PROJECT`. `$MODAL_CONTEXT` owns modal lifecycle; `$COMPOSABLES` owns the headless controller, `ModalPortal`, pressable activation, and focus trap; `$STANDARD_UI` owns the component surface; `$DEMO` provides the reproducible playground.

### (Scope) Package: Solid Contexts

**Record:** `$MODAL_CONTEXT/_records/package.art`

**Role:** — Native close/cancel lifecycle and modal-context dependency changes required.

**Partial:**

- `path` — `$MODAL_CONTEXT`
- `canonicalName` — `@no-comply/solid-contexts`

**Changes:**

- Replace the `animationend` promise in `createModalContext` with the native `close` event.
- Add `open()` and native `cancel`/`close` hooks; keep the `open` signal and `onOpenChange` in sync.
- Delete `modals/services/Modals` and `modals/providers/Modals` outright; remove their exports from `$MODAL_CONTEXT/src/modals/index.ts`.
- Remove `useModals()`, `index()`, and `isActive()` from `createModalContext` and `ModalContext`; a dialog must not require a provider.
- Remove the `pointer-events` stacking gate; implement `sticky` as Escape resistance via `cancel` `preventDefault()`.

**Operations:**

- Verify with `npm run ci` from `$MODAL_CONTEXT`.

**Dependencies:**

- None.

### (Scope) Package: Solid Composables

**Record:** `$COMPOSABLES/_records/package.art`

**Role:** — Headless dialog and interaction controllers changed.

**Partial:**

- `path` — `$COMPOSABLES`
- `canonicalName` — `@no-comply/solid-composables`

**Changes:**

- Remove custom Escape `handleKeyDown` and `keyup`/`keypress` `stopImmediatePropagation` from `createModalDialog`.
- Make `createFocusTrap` opt-in; keep `focusable` meaningful only inside that opt-in; add a fallback focus target when the trigger unmounted.
- Remove the `data-modal-dialog-is-active` producer now that browser top layer handles stacking.
- Evaluate duplicate `onPress` on Enter in `createPressable`.
- Decide whether `ModalPortal` becomes opt-in to preserve nested-`<form>` and ancestor-CSS isolation.

**Operations:**

- Verify with `npm run ci` from `$COMPOSABLES`.

**Dependencies:**

- Native close lifecycle in `$MODAL_CONTEXT`.

### (Scope) Package: Standard UI

**Record:** `$STANDARD_UI/_records/package.art`

**Role:** — `ModalDialog` surface and style adjustments.

**Partial:**

- `path` — `$STANDARD_UI`
- `canonicalName` — `@no-comply/standard-ui`

**Changes:**

- Keep `component: 'dialog'` authoritative through `Surface` prop composition.
- Adopt `open`/`onOpenChange`, `sticky`, and the revised portal contract.
- Add playground examples for `sticky`, `focusable`, and nested-`<form>` usage.

**Operations:**

- Verify with `npm run ci` from `$STANDARD_UI`.

**Dependencies:**

- Revised controller in `$COMPOSABLES`.

### (Scope) Application: Standard UI Demo

**Record:** `$DEMO/_records/package.art`

**Role:** — Reproduction harness, per-iteration previews, and verification surface.

**Partial:**

- `path` — `$DEMO`
- `canonicalName` — `@no-comply/standard-ui-demo`

**Changes:**

- Keep `ModalDialogDemo` as a stateful container; keep `tsx-view-target` on `ModalDialog` in the playground examples.
- Remove `createModalsService`/`ModalsProvider` from `$DEMO/src/providers/AppServices/AppServicesProvider.tsx`.
- Drive the harness `show` signal from native close events so reopen works without `Close (immediate)`.
- Add a per-iteration preview example or a dedicated route section; verify it in the browser after each iteration.
- Re-run mouse, Space, Enter, Confirm, Cancel, and ESC scenarios.

**Operations:**

- Build with `npm run build` and verify at `/features/components/ModalDialog#main`.
- Verify with `npm run ci` from `$DEMO`.

**Dependencies:**

- Revised component API in `$STANDARD_UI`.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in the `$PROJECT` checkout, across `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`. The playground route `/features/components/ModalDialog#main` is the manual verification surface after every iteration.

## Context

### Upstream Work

- None — the request originates in the current session, from the committed playground demo and the client-reported `showModal` connection error.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.
- `render-template` – `$WORKSPACE/.agents/skills/render-template/SKILL.md` — rendering plan and instruction files.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`
- Commits – `$DOMAINS/commits/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$MODAL_CONTEXT/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Items:

| Iteration / Instructions                                                                             | Status |
| ---------------------------------------------------------------------------------------------------- | ------ |
| Iteration: Instrument Native Dialog Lifecycle `./instructions/instrument-native-dialog-lifecycle.md` | `DONE` |
| Iteration: Native Close Lifecycle `./instructions/native-close-lifecycle.md`                         | `DONE` |
| Iteration: Native Event Controller `./instructions/native-event-controller.md`                       | `DONE` |
| Iteration: Portal Contract `./instructions/portal-contract.md`                                       | `DONE` |
| Iteration: Regression and Verification `./instructions/regression-and-verification.md`               | `DONE` |

### Iteration: Instrument Native Dialog Lifecycle

**Id:** `instrument-native-dialog-lifecycle`

**Status:** `DONE`

**Purpose:** Pin the event order for the four reported demo failures before changing semantics.

**Description:** Diagnostic iteration. Add temporary instrumentation around `onMount → showModal()`, `close()`, and native `close`/`cancel`; reproduce mouse, Space, Enter, Confirm, Cancel, and ESC; expose the captured log in the playground so the finding is visible.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Log `showModal()` invocation and connection state from `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`.
- Log `close()` entry, `close`/`cancel` events, and promise resolution.
- Reproduce and record the Enter vs Space vs mouse activation difference at the playground route.
- Confirm the hypothesis that `createPressable` calls `onPress` on `keydown` while a native `<button>` also fires `click` on Enter.
- Add a temporary "Lifecycle events" example in `$DEMO` so the log is previewable in the browser.
- Remove temporary instrumentation after capture; keep the findings in the report.

**Instructions:** `./instructions/instrument-native-dialog-lifecycle.md`

**Dependencies:**

- None.

### Iteration: Native Close Lifecycle

**Id:** `native-close-lifecycle`

**Status:** `DONE`

**Purpose:** Make native `close`/`cancel` events authoritative for modal open state.

**Description:** Replace the `animationend` promise with the `close` event, expose state-sync hooks in `$MODAL_CONTEXT`, delete the modal stack service and provider outright, and give `sticky` a native meaning.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Resolve `close()` from the native `close` event instead of `animationend`/`animationcancel`.
- Add `open()` and `onClose`/`onCancel` hooks; keep `open` and `onOpenChange` in sync with browser state.
- Delete `$MODAL_CONTEXT/src/modals/services/Modals/` and `$MODAL_CONTEXT/src/modals/providers/Modals/`; update `$MODAL_CONTEXT/src/modals/index.ts` and `$MODAL_CONTEXT/src/index.ts` exports.
- Remove `useModals()`, `index()`, and `isActive()` from `createModalContext` and `ModalContext`.
- Remove `createModalsService`/`ModalsProvider` from `$DEMO/src/providers/AppServices/AppServicesProvider.tsx`.
- Update `$PROJECT/reference/packages.md` to drop the modal-stack description.
- Implement `sticky` as Escape resistance via `preventDefault()` on the `cancel` event.
- Remove the `data-modal-dialog-is-closing` transition contract that has no producer.
- Drive the `$DEMO` harness `show` signal from `close` so reopen works without `Close (immediate)`; add a playground example for `sticky` and `onOpenChange`.

**Instructions:** `./instructions/native-close-lifecycle.md`

**Dependencies:**

- Instrument Native Dialog Lifecycle.

#### Commits:

| ID                    | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| --------------------- | ------------------------------------------------------- | -------- | ------- | ----------- |
| `native-close-events` | No Comply / `$PROJECT` / `temp/modal-dialog-native-api` | `NOPUSH` | fb7c91b | `COMMITTED` |

##### Commit: native-close-events

**Repository:** No Comply

**Message:**

fix(modal-dialog): Drive modal close state from native dialog events.

- Resolve `close()` from `close`, not `animationend`.
- Add `open()` and `onClose`/`onCancel` state sync.
- Delete the modal stack service and provider and implement `sticky` Escape resistance.

### Iteration: Native Event Controller

**Id:** `native-event-controller`

**Status:** `DONE`

**Purpose:** Remove custom keyboard and focus management superseded by `showModal()`.

**Description:** Simplify the headless controller in `$COMPOSABLES`, address Enter activation, make the focus trap opt-in, and remove the div-era stacking attribute.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Remove `handleKeyDown` Escape and `keyup`/`keypress` `stopImmediatePropagation` from `createModalDialog`; rely on native `cancel`/`close`.
- Remove the `data-modal-dialog-is-active` producer; native top layer handles stacking.
- Make `createFocusTrap` opt-in; keep `focusable` meaningful only inside that opt-in; add a fallback focus target when the trigger unmounted.
- Fix duplicate `onPress` on Enter in `createPressable` so keyboard activation matches mouse and Space.
- Keep `ref` as a pure element store; `showModal()` remains in `onMount`.
- Add playground examples for `focusable` on and off, and verify Escape/Enter behaviour in `$DEMO`.

**Instructions:** `./instructions/native-event-controller.md`

**Dependencies:**

- Native Close Lifecycle.

#### Commits:

| ID                         | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| -------------------------- | ------------------------------------------------------- | -------- | ------- | ----------- |
| `native-dialog-controller` | No Comply / `$PROJECT` / `temp/modal-dialog-native-api` | `NOPUSH` | 15a836e | `COMMITTED` |

##### Commit: native-dialog-controller

**Repository:** No Comply

**Message:**

refactor(modal-dialog): Delegate Escape and focus handling to showModal.

- Remove custom Escape and key propagation handling.
- Make focus trap opt-in with a focus fallback.
- Align Enter activation with mouse and Space.

### Iteration: Portal Contract

**Id:** `portal-contract`

**Status:** `DONE`

**Purpose:** Decide whether `ModalPortal` remains mandatory given native top-layer rendering.

**Description:** Evaluate opt-in portalling to preserve nested-`<form>` association and ancestor CSS isolation, which top layer alone does not solve.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Add an opt-in `portal` prop to `ModalDialog`; default selected after testing.
- Render `ModalContextProvider` without `Portal` when the prop is off.
- Add a `$DEMO` example that renders `ModalDialog` inside a `<form>` and verifies the outer form is not submitted.
- Document the resulting contract in `$STANDARD_UI`.

**Instructions:** `./instructions/portal-contract.md`

**Dependencies:**

- Native Event Controller.

#### Commits:

| ID                | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| ----------------- | ------------------------------------------------------- | -------- | ------- | ----------- |
| `optional-portal` | No Comply / `$PROJECT` / `temp/modal-dialog-native-api` | `NOPUSH` | 1bc49fd | `COMMITTED` |

##### Commit: optional-portal

**Repository:** No Comply

**Message:**

refactor(modal-dialog): Make portalling opt-in for form and CSS isolation.

### Iteration: Regression and Verification

**Id:** `regression-and-verification`

**Status:** `DONE`

**Purpose:** Lock in the native lifecycle with regression coverage and end-to-end verification.

**Description:** Add focused tests, keep the playground evidence current, and run full CI.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Add tests for ref/connect timing, open → close → reopen, `cancel`/Escape, `sticky` Escape resistance, and state sync.
- Keep `tsx-view-target` on `ModalDialog` and `children={…}` handler props in the playground examples.
- Rebuild `$DEMO` and verify mouse, Space, Enter, Confirm, Cancel, ESC, stacked modals, and reopen.
- Run `npm run ci` from each of `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`.

**Instructions:** `./instructions/regression-and-verification.md`

**Dependencies:**

- Portal Contract.

#### Commits:

| ID                        | Repository / Checkout / Branch                          | Policy   | Hash    | Status      |
| ------------------------- | ------------------------------------------------------- | -------- | ------- | ----------- |
| `modal-dialog-regression` | No Comply / `$PROJECT` / `temp/modal-dialog-native-api` | `NOPUSH` | 4e797d9 | `COMMITTED` |

##### Commit: modal-dialog-regression

**Repository:** No Comply

**Message:**

test(modal-dialog): Cover native open, close, cancel, and reopen lifecycle.

---

## Work

### Next

Delegate `native-close-lifecycle`, using the confirmed Enter-duplication finding and the captured native event order as its baseline.

### Blockers

- None.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from the package being changed.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each of `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`; rebuild `$DEMO` and verify the playground route manually after every iteration.

---

## Coordination

### Not In Scope

- **AriaRegion label warnings** — excluded by explicit request.
- **Dialog centering and `::backdrop` styling** — excluded by explicit request; visual work deferred.
- **AnchoredPopover docs-page pattern** — legacy and being retired; demos stay in the generic metadata-driven registry.

### Evidence

- **Lifecycle log is previewable** after the diagnostic iteration, at the playground route.
- **`sticky` and `focusable` examples are previewable** after the controller iteration.
- **Nested-`<form>` example is previewable** after the portal iteration.
- **No `HTMLDialogElement.showModal: Dialog element is not connected`** on first open.
- **Mouse, Space, and Enter all open the dialog** with identical visible behaviour.
- **Confirm, Cancel, and ESC each close the dialog** and allow an immediate reopen without pressing `Close (immediate)`.
- **Harness state reflects open and closed** rather than remaining `opening`.
- **No `useModals`, `ModalsProvider`, or `createModalsService` references remain** in `$PROJECT`.
- **Playground props table targets `ModalDialog`**, with `tsx-view-target` on the component instance.
- **`npm run ci` passes** in all four scoped packages.

### Findings

- **Native API is already partially in use** — `Surface` renders a real `<dialog>` via `Dynamic`, and `showModal()` was called from a ref callback before connection. That call has been moved to `onMount`.
- **`close()` never resolves** — it awaits `animationend`/`animationcancel`, but no animation exists; the only related CSS is `[data-modal-dialog-is-closing] { transition: all 1ms }` and that attribute is never written.
- **Reopen requires remount** — ESC triggers native close but no `onClose` listener updates the harness `show` signal, so `showModal()` is not called again.
- **Enter activation differs** — `createPressable.ts:31-39` calls `onPress` for both Enter and Space via `onKeyDown`, while a native `<button>` also fires `click` on Enter; it stops propagation but does not prevent default. Confirmed by the diagnostic: Enter opened then immediately closed the dialog; mouse and Space did not.
- **Captured native event order** — mouse/Space/Confirm/Cancel: `before-showModal` → `showModal-success` → `close-entry` → `native-close`; ESC: `before-showModal` → `showModal-success` → `native-cancel` → `native-close` with no `close-entry`; `promise-resolution` never fired, confirming `close()` never resolves. `isConnected` was true at every point.
- **`sticky` is a no-op** — `ModalContextOptions.sticky` is exposed as `sticky()` but has no consumer in any package or demo.
- **`focusable` is a div-era focus workaround** — it includes the dialog container in the tab cycle, sets `tabIndex=0`, and focuses the first element on mount. `showModal()` already handles focus entry and trapping.
- **The modal stack service duplicates browser state** — `ModalsProvider`/`createModalsService` track modal order only to compute `data-modal-dialog-is-active`, which CSS uses for `pointer-events`; native top layer already stacks and makes lower dialogs inert.
- **Deletion blast radius is negligible** — the only consumers are `createModalContext.ts`, the demo `AppServicesProvider.tsx`, and one phrase in `$PROJECT/reference/packages.md`.
- **Render-prop children cannot be JSX children in the playground** — `TSXViewTargetPlaceholder` resolves target `children` to a fragment; `children={…}` handler attributes preserve the callable render prop.
- **Playground source is a hardcoded registry** — `fetchComponentDocsData.tsx` is keyed by component name from `@no-comply/meta`; no per-component docs page is involved.

### Decisions

- **All four libraries are in scope** — `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`.
- **Demo first** — the playground demo was committed before this plan was written.
- **Keep the outer `<Show>`** in the demo harness; native events drive its signal.
- **Native browser state is authoritative** — library signals and callbacks sync from `close`/`cancel`.
- **`sticky` means Escape resistance** — implemented with `preventDefault()` on native `cancel`; no stacking semantics.
- **`focusable` is retained only for the opt-in custom focus trap** — otherwise native `showModal()` owns focus.
- **Modal stack service is deleted outright** — `useModals()`, `ModalsProvider`, `createModalsService`, and `index`/`isActive` modal-context fields are removed with their exports and demo bootstrap; the `pointer-events` gate is removed.
- **Preview gate** — each iteration adds or updates a playground example that can be reviewed in the browser before the next iteration starts.
- **`tsx-view-target` stays on `ModalDialog`** so playground props target the component under test.

### Knowledge to Update

- **`$PROJECT/reference/packages.md`** — remove "modal stack" from the `$MODAL_CONTEXT` scope description.

### Follow Ups

- **AriaRegion label wiring, centering, backdrop, and demo cleanup** — tracked in Plan: `modal-dialog-appearance-and-demo`.
- **Escape and outside-click dismissal props** — tracked in Plan: `modal-dialog-dismissal-props`.
- **Regression tests in other packages** — several scoped packages currently report no test files.

### Feedback

- None.
