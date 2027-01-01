# Plan: Fix Pressable Keyboard Activation

**ID:** `pressable-keyboard-activation`

**Status:** `DONE`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Fix Enter/Space on a focused submit button not submitting the signup form, by adding an opt-out `nativePress` mode to `createPressable` so native click side-effects (submit, navigation, radio selection) survive keyboard activation while `onPress` still fires exactly once.

**Description:** Three `READY` iterations, each with a self-contained instructions file and one commit blueprint (`NOCOMMIT`): add `nativePress` to the Pressable controller in `@no-comply/solid-composables`; wire the three opt-ins (`createForm` `$submitButton`, composables `createLink`, standard-ui `SegmentedButtonItem`); audit and verify every demo/sandbox pressable surface with an Enter/Space/click exactly-once matrix. Zero changes in `@no-comply/solid-accessibility`.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable                 | Resolved Path                                                 | Purpose                                        |
| ------------------------ | ------------------------------------------------------------- | ---------------------------------------------- |
| `$WORKSPACE`             | Current working directory                                     | Workspace root directory.                      |
| `$DOMAINS`               | `$WORKSPACE/.agents/domains`                                  | Agent context files.                           |
| `$PROJECT`               | `$WORKSPACE/checkouts/no-comply`                              | Repository root (`No Comply` / `main`).        |
| `$PLAN`                  | `$PROJECT/_backlog/1-done/plan-pressable-keyboard-activation` | Plan, specification, and instructions.         |
| `$PACKAGE_COMPOSABLES`   | `$PROJECT/libs/solid-composables`                             | `createPressable`, `createForm`, `createLink`. |
| `$PACKAGE_STANDARD_UI`   | `$PROJECT/libs/standard-ui`                                   | `SegmentedButtonItem` opt-in; `Button` chain.  |
| `$PACKAGE_ACCESSIBILITY` | `$PROJECT/libs/solid-accessibility`                           | Zero-change reference (`createAriaPressable`). |
| `$APP_DEMO`              | `$PROJECT/apps/standard-ui-demo`                              | Signup form and sandbox audit surfaces.        |

## Summary

Enter/Space on the focused signup submit button does not submit; mouse click and Enter-in-field do. The chain is `SignupForm` `<Button {...form.$submitButton}>` → standard-ui `createButton` → solid-composables `createPressable` → solid-accessibility `createAriaPressable` (attributes only, exonerated). `createPressable.onKeyDown` synthesises `onPress` on Enter/Space and calls `preventDefault()`, suppressing the native submit click; `$submitButton` supplies only `type: 'submit'` + `disabled` and no `onPress`, so nothing replaces the suppressed submit.

The accepted design (user sign-off, with risks surfaced below rather than hidden) adds an opt-out prop `nativePress?: boolean` (default `false` = today's handled behaviour) to `PressableProps`: in native mode keydown does not `preventDefault`, so the native click and its side-effects happen, `onPress` fires exactly once at keydown, and the click-originated re-fire is suppressed via `ev.detail === 0` in `onClick`. Three call sites opt in: `createForm` `$submitButtonStatic`, composables `createLink`, and standard-ui `SegmentedButtonItem`. Everything else keeps the handled default. See `$PLAN/specifications/controller-composable-pressable-native-press.md`.

## Attachments

- Specification: `./specifications/controller-composable-pressable-native-press.md`

## Context

### Upstream Work

- Plan: `signup-screen-review` – `$PROJECT/_backlog/3-now/plan-signup-screen-review/plan.md` — source of this plan; its DRAFT iteration `fix-submit-button-keyboard-activation` is superseded/extracted here (one-line pointer added there; its status stays `DRAFT`).
- Plan: `field-feedback` – `$PROJECT/_backlog/1-done/plan-field-feedback/plan.md` — model for this plan's structure, specifications shape, and instructions shape.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.
- `write-spec` – `$WORKSPACE/.agents/skills/write-spec/SKILL.md` — modify-entity specification.
- `agent-worker` – executing each iteration's instructions file.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Specs – `$DOMAINS/specs/index.md`
- Work – `$DOMAINS/work/index.md`
- Commits – `$DOMAINS/commits/types/commit-policy.art` (`NOCOMMIT`)

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Verifying Completion)
- Guide – `$PACKAGE_COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$PACKAGE_STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)
- Spec template – `$PROJECT/knowledge/specs/no-comply-mod-entity-spec-template.md` (modify entity)
- Spec – `$PLAN/specifications/controller-composable-pressable-native-press.md` — the signed-off Pressable change, contract and consumer disposition table.
- Live sources (spot-checked 2027-01-01 during planning): `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/{types,constants,createPressable}.ts`, `$PACKAGE_COMPOSABLES/src/form/controllers/Form/{types,createForm}.ts`, `$PACKAGE_COMPOSABLES/src/navigation/controllers/Link/createLink.ts`, `$PACKAGE_STANDARD_UI/src/action/components/Button/createButton.ts`, `$PACKAGE_STANDARD_UI/src/input/components/SegmentedButtonItem/createSegmentedButtonItem.ts`, `$PACKAGE_ACCESSIBILITY/src/controllers/pressable/createAriaPressable.ts`.

---

## Scope

### (Scope) Package: Solid Composables

**Record:** `$PACKAGE_COMPOSABLES/_records/package.art`

**Role:** — Home of `createPressable`; also owns `createForm` and `createLink`.

**Changes:**

- Add `nativePress?: boolean` to `PressableProps` and `'nativePress'` to `PRESSABLE_PROPS`; apply the keydown/click guards in `createPressable`.
- Opt in: `nativePress: true` in `createForm`'s `$submitButtonStatic`; `combineProps({ nativePress: true }, locals)` default in `createLink`.

**Dependencies:**

- None. Downstream prop-key lists (`Button`, standard-ui `Link`/`NavLink`) inherit `nativePress` via `PRESSABLE_PROPS` spreads.

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — `SegmentedButtonItem` carries the third opt-in; `Button` chain unchanged.

**Changes:**

- `SegmentedButtonItem`: pass `nativePress: true` (static base props) to its internal `createPressable` call. `SegmentedButtonItemProps` gains no consumer prop.
- No edit to `createButton.ts` (inherits the prop via `PressableProps`/`BUTTON_PROPS`).

**Dependencies:**

- `nativePress` delivered in Solid Composables (iteration 1).

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Audit/verification surface only (signup form, ModalDialog demos, sandbox pages, navigation).

**Changes:**

- Only if the iteration-3 audit proves a demo call site needs it (e.g. a link consumer relying on `onPress` for the action must opt back to handled mode). Otherwise no demo files change.

**Dependencies:**

- Iterations 1–2.

### (Scope) Package: Solid Accessibility (zero changes)

**Record:** `$PACKAGE_ACCESSIBILITY/_records/package.art`

**Role:** — Exonerated reference. `createAriaPressable` supplies `component`/`role`/`type`/`tabIndex`/`aria-disabled` only and synthesises no keyboard behaviour.

**Changes:**

- None. Any need to edit this package is a stop-and-report blocker for the delegator, not a worker improvisation.

**Dependencies:**

- None.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT` on branch `main`, verified in `$PACKAGE_COMPOSABLES`, `$PACKAGE_STANDARD_UI`, `$APP_DEMO`, and the browser (demo dev server; signup at `/app/`, sandbox at `/features/components/:component`). Packages are consumed from source (`"main": "./src/index.ts"` via workspace symlinks), so a demo restart/reload picks up library changes; `npm run ci` per package (lint incl. prettier/eslint/tsc, build, tests) remains the gate.

---

## Items:

| Iteration / Instructions                                                                    | Status |
| ------------------------------------------------------------------------------------------- | ------ |
| Iteration: Add `nativePress` to Pressable `./instructions/add-native-press-to-pressable.md` | `DONE` |
| Iteration: Wire `nativePress` Opt-Ins `./instructions/wire-native-press-opt-ins.md`         | `DONE` |
| Iteration: Audit Demo Pressable Surfaces `./instructions/audit-demo-pressable-surfaces.md`  | `DONE` |

### Iteration: Add `nativePress` to Pressable

**Id:** `add-native-press-to-pressable`

**Status:** `DONE`

**Purpose:** Deliver the `nativePress` opt-out in `createPressable` so native click side-effects can survive keyboard activation while `onPress` still fires exactly once.

**Description:** Add `nativePress?: boolean` to `PressableProps` (with the consumer contract in JSDoc) and `'nativePress'` to `PRESSABLE_PROPS` in `@no-comply/solid-composables`; in native mode skip `preventDefault()` at keydown and suppress the `detail === 0` click re-fire in `onClick`. Default `false` keeps today's handled behaviour bit-for-bit; no opt-in is wired in this iteration, so the signup bug remains reproducible as the unchanged-default baseline.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- In `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/types.ts`, extend `PressableProps` with `nativePress?: boolean` and its contract JSDoc (exact text in instructions).
- In `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/constants.ts`, add `'nativePress'` to `PRESSABLE_PROPS`.
- In `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/createPressable.ts`, apply the two guards exactly as specified (keydown `preventDefault` only when not native; click `detail === 0` suppression in native mode), preserving disabled handling and `stopImmediatePropagation()`.

**Instructions:** `./instructions/add-native-press-to-pressable.md`

**Dependencies:**

- None.

#### Commits:

| ID                              | Repository / Checkout / Branch  | Policy     | Hash      | Status      |
| ------------------------------- | ------------------------------- | ---------- | --------- | ----------- |
| `add-native-press-to-pressable` | No Comply / `$PROJECT` / `main` | `NOCOMMIT` | `2de3760` | `COMMITTED` |

##### Commit: add-native-press-to-pressable

**Repository:** No Comply

**Message:**

```
fix(solid-composables): Add `nativePress` opt-out to Pressable.

- Let native click side-effects survive keyboard activation in native mode.
- Keep `onPress` exactly-once via the keydown fire and click `detail` guard.
```

---

### Iteration: Wire `nativePress` Opt-Ins

**Id:** `wire-native-press-opt-ins`

**Status:** `DONE`

**Purpose:** Fix the consumer-visible bugs by opting in the three native-channel consumers: form submit buttons, links, and segmented radio items.

**Description:** Add `nativePress: true` to `createForm`'s `$submitButtonStatic` (every submit button fixed automatically, signup included); make composables `createLink` pass `combineProps({ nativePress: true }, locals)` to `createPressable` (native anchor semantics by default, consumer-overridable, inherited by standard-ui `Link`/`NavLink`/`SkipLink`); pass `nativePress: true` as static base props in `SegmentedButtonItem`'s internal pressable props (radio input, no consumer prop added). No edit to `createButton.ts`.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts`: add `nativePress: true` to `$submitButtonStatic`.
- `$PACKAGE_COMPOSABLES/src/navigation/controllers/Link/createLink.ts`: `combineProps({ nativePress: true }, locals)` into `createPressable` (precedent: `ExtendedPressable`).
- `$PACKAGE_STANDARD_UI/src/input/components/SegmentedButtonItem/createSegmentedButtonItem.ts`: static `{ nativePress: true }` base merged via `computedProps` with the existing `disabled` getter.

**Instructions:** `./instructions/wire-native-press-opt-ins.md`

**Dependencies:**

- Iteration: Add `nativePress` to Pressable must be completed first.

#### Commits:

| ID                          | Repository / Checkout / Branch  | Policy     | Hash      | Status      |
| --------------------------- | ------------------------------- | ---------- | --------- | ----------- |
| `wire-native-press-opt-ins` | No Comply / `$PROJECT` / `main` | `NOCOMMIT` | `8ff3893` | `COMMITTED` |

##### Commit: wire-native-press-opt-ins

**Repository:** No Comply

**Message:**

```
fix(no-comply): Wire `nativePress` opt-ins.

- Opt in submit buttons, links and segmented radio items.
- Verify Enter/Space/click exactly-once matrix in the demo browser.
```

---

### Iteration: Audit Demo Pressable Surfaces

**Id:** `audit-demo-pressable-surfaces`

**Status:** `DONE`

**Purpose:** Prove, surface by surface, that every demo/sandbox pressable behaves correctly after iterations 1–2 — and fix demo call sites only where the audit proves need.

**Description:** Run the Enter/Space/click exactly-once matrix (trusted browser keys) over the signup form, ModalDialog demos (incl. Confirm/Cancel — the `15a836e` regression surface), Quit dialog, Popover/AnchoredPopover examples, Button/IconButton/ToggleButton/ExpandButton/CloseButton sandbox pages, Link/NavLink/SkipLink navigation, SegmentedButton sandbox, Menu examples, and — if pages exist — ListInputBox POC and TreeList. Record a per-surface table (activation path, prop needed?, keyboard result) in the iteration report. Change demo call sites only if the audit proves a surface's intended action rides the wrong channel; otherwise the iteration is a verified no-op.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Produce the per-surface audit table in the iteration report (exact rows and expected results in instructions).
- Change files under `$APP_DEMO` only where the audit proves need (rule and examples in instructions); never change library code in this iteration.

**Instructions:** `./instructions/audit-demo-pressable-surfaces.md`

**Dependencies:**

- Iteration: Add `nativePress` to Pressable must be completed first.
- Iteration: Wire `nativePress` Opt-Ins must be completed first.

#### Commits:

| ID                              | Repository / Checkout / Branch  | Policy     | Hash      | Status      |
| ------------------------------- | ------------------------------- | ---------- | --------- | ----------- |
| `audit-demo-pressable-surfaces` | No Comply / `$PROJECT` / `main` | `NOCOMMIT` | `c4e3c64` | `COMMITTED` |

##### Commit: audit-demo-pressable-surfaces

**Repository:** No Comply

**Message:**

```
fix(standard-ui-demo): Align demo pressable surfaces with `nativePress` contract.

- Record per-surface Enter/Space/click exactly-once audit results.
- Stage demo call-site fixes only where the audit proved need.
```

---

## Work

### Next

None — plan `DONE`; all iterations executed under `NOCOMMIT` and committed 2027-01-01 on user authorization (`2de3760`, `8ff3893`, `c4e3c64`).

### Blockers

- None.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first. All three iterations are `NOCOMMIT`: stage only the iteration's files, do **not** run `git commit`, do not push; blueprint messages above are authored for the later user-approved commit.

### Operating Instructions: Verifying Step

Run `npm run ci` from each scoped package (`$PACKAGE_COMPOSABLES`, `$PACKAGE_STANDARD_UI`, `$APP_DEMO` as applicable per iteration).

### Operating Instructions: Verifying Completion

Repeat the package checks, then verify keyboard behaviour in the browser demo (trusted Enter/Space/click; see iteration instructions for the exact matrix).

---

## Coordination

### Not In Scope

- **Any change in `@no-comply/solid-accessibility`** — `createAriaPressable` is attributes-only and exonerated; zero changes there.
- **Changing the handled default** — `Button`/`IconButton`/`ToggleButton`/`CloseButton`/`ExpandButton`, Quit and dialog-launch/Confirm/Cancel buttons, `BaseMenuItem`, `ListInputBoxItem`, `ExtendedPressable`/`TreeListItemDetails` keep today's synthesised `onPress` behaviour.
- **Native Space timing for `onPress`** — native mode still fires `onPress` at keydown (accepted deviation; see Risks).
- **Fixing programmatic `.click()` firing `onPress` in native mode** — documented known edge (see Risks), not fixed here.
- **The remaining `signup-screen-review` work** — submit size, validation-rule encapsulation; only the extraction pointer is touched in that plan.

### Evidence

- Signup form: with a valid form, trusted Enter on the focused Submit button submits (Home/Welcome reached), trusted Space submits, mouse click submits — each exactly one submission from a fresh valid form; with an invalid form, button Enter/Space do not reach Home and field feedback shows (native submit attempted and gated, not swallowed). Pre-fix baseline for contrast: field-Enter submits, button-Enter 0, button-Space 0, click 1.
- Handled-mode regression: ModalDialog demo Confirm/Cancel and Open, Quit Confirm/Cancel, and sandbox `Button` (`console.log("!")`) fire `onPress` exactly once per Enter, per Space, and per click (the `15a836e` guarantee).
- Link/NavLink: trusted Enter on a demo `NavLink` navigates exactly once (route changes); the focus-only `onPress` in `MainNav`/`SidebarNav`/`SkipLink` fires exactly once (native mode, click re-fire suppressed); Space records the documented native-anchor behaviour (no navigation).
- SegmentedButton: Space on a focused item selects it (radio `checked` changes, `onValueChange` once).
- Programmatic edge recorded: `.click()` (`detail 0`) on a native-mode link navigates without firing `onPress`.
- `npm run ci` passes in `$PACKAGE_COMPOSABLES`, `$PACKAGE_STANDARD_UI`, and `$APP_DEMO`; `git diff` shows no changes under `$PACKAGE_ACCESSIBILITY`.
- Iteration reports carry the per-surface audit table (`audit-demo-pressable-surfaces`) and any temporary-instrumentation revert proof.

### Findings

- Bug chain (verified in live source 2027-01-01): `SignupForm.tsx` renders `<Button {...form.$submitButton}>Submit</Button>`; standard-ui `createButton` composes `createPressable(locals)`; `createPressable.onKeyDown` calls `ev.preventDefault()` + `stopImmediatePropagation()` and fires only `locals.onPress`; `createForm`'s `$submitButtonStatic` is `{ type: 'submit' }` with computed `disabled` — no `onPress` anywhere, so the suppressed native click is the whole activation and keyboard submit is lost.
- `createAriaPressable` (`$PACKAGE_ACCESSIBILITY/src/controllers/pressable/createAriaPressable.ts`) computes only `component`/`role`/`type`/`tabIndex`/`aria-disabled` from props — no handlers, no keyboard synthesis. Exonerated; zero changes there.
- History (verified via `git log`/`git show`): synthesis + `stopImmediatePropagation` predate repo extraction (`5914ccc`, 2026-08-09, file identical at extraction); `preventDefault` was added in `15a836e` (2026-12-16, "refactor(modal-dialog): Delegate Escape and focus handling to showModal" — bullet "Align Enter activation with mouse and Space") to stop the native click double-firing `onPress` for dialog Confirm buttons. The exactly-once guarantee is load-bearing and preserved by the `detail === 0` click guard.
- Empirical matrix (2027-01-01, headless Chrome CDP trusted keys, pre-fix): Enter-in-field submits = 1 with feedback visible; focused-button Enter = 0, Space = 0, mouse click = 1.
- Prop propagation is automatic: `ButtonProps = PressableProps & ButtonMixinProps` and `BUTTON_PROPS` spreads `PRESSABLE_PROPS`; headless `LINK_PROPS` spreads `PRESSABLE_PROPS` and standard-ui `Link`/`NavLink` prop lists spread the headless lists. Adding `'nativePress'` to `PRESSABLE_PROPS` therefore exposes it on all of them with no downstream constants edits. `FormAPI['$submitButton']` is already typed `PressableProps & { type: 'submit' }`.
- Consumer audit (verified in source): direct `createPressable` consumers are `Button` (standard-ui), `SegmentedButtonItem` (its `$radio` input; pressable props are only `{ disabled }`, no `onPress` — native `onInput` selection is its action channel), composables `createLink` (→ standard-ui `Link`, `NavLink` via `createHeadlessLink(locals)`, `SkipLink`), `BaseMenuItem` (static `'menuitem'`), `ListInputBoxItem` (inline `{ onPress }` getter onto a `<div role=option>`), and `ExtendedPressable` (→ `TreeListItemDetails`). `IconButton` composes `createButton`; `ToggleButton`/`ExpandButton`/`CloseButton` expose `_iconButton` props rendered through `IconButton` — all handled by default. Demo `NavLink`/`SkipLink` call sites (`MainNav`, `SidebarNav`, `App.tsx`) pass focus-only `onPress` handlers alongside native `href` — the safe pattern under the XOR contract (action = native navigation, `onPress` = auxiliary focus).
- `combineProps` later sources win for plain props (`getMergedProperty` iterates sources in reverse), and `ExtendedPressable` sets the precedent `combineProps({ onPress }, locals)` into `createPressable` — the pattern `createLink`'s opt-in follows.
- Neither scoped library package ships Pressable unit tests (only `createModalDialog.test.ts` exists in solid-composables); verification is `npm run ci` plus the browser trusted-key matrix, as with Plan `field-feedback`.
- Demo packages resolve `@no-comply/solid-composables`/`standard-ui` from source (`"main": "./src/index.ts"`, workspace symlinks in `$PROJECT/node_modules/@no-comply/`), so the demo dev server reflects library edits without a package build (restart/reload still required for stale HMR).

### Decisions

- **`nativePress` opt-out prop, default `false`** — today's handled behaviour is preserved bit-for-bit for every existing consumer; only explicit opt-ins change. The name reads as "this press is native" at `PressableProps` level and propagates free to `Button`/`Link`/`NavLink` prop types via the existing spreads.
- **Exact accepted semantics** — keydown: `preventDefault` only when not `nativePress`, always `stopImmediatePropagation()`, fire `onPress`. Click: when `nativePress && ev.detail === 0`, return without firing `onPress` (native side-effects already happened or are in flight; the guard suppresses only the duplicate callback, never the native behaviour). Disabled handling unchanged in both modes.
- **Consumer contract (XOR channels)** — in native mode the action must live in exactly one channel: `onPress` XOR the native handler (`type=submit`, `href` navigation, radio `onInput`). `onPress` for logging/focus side-effects is safe (fires once). Violating this double-fires the action for mouse clicks (`detail > 0` fires `onPress` and the native click acts) and for keyboard (keydown `onPress` plus native click). Wired consumers comply: `$submitButton` passes no `onPress`; demo `NavLink`/`SkipLink` `onPress` only moves focus; `SegmentedButtonItem` passes no `onPress`.
- **Opt-ins wired (iteration 2)** — (1) `createForm` `$submitButtonStatic` gets `nativePress: true`, fixing every submit button spread from `$submitButton` automatically; (2) composables `createLink` defaults `nativePress: true` via `combineProps({ nativePress: true }, locals)` (consumer may pass `nativePress={false}` to restore handled mode for `onPress`-routed links) — `NavLink`/`SkipLink` inherit through `createHeadlessLink`; (3) `SegmentedButtonItem` passes static `nativePress: true` internally (no new consumer prop).
- **No accessibility-package change** — the keyboard synthesis lives in solid-composables `createPressable`; the attribute layer in solid-accessibility stays untouched.
- **Three iterations, one commit blueprint each, all `NOCOMMIT`** — controller, opt-ins, and audit are independently verifiable/revertible; execution stages files and stops (no `git commit`, no push) for architect+user review, with blueprint messages authored per `$WORKSPACE/knowledge/conventions/writing-commit-message.art` for the later approved commit. This stage-and-stop reading of `NOCOMMIT` follows the architect brief for this plan.
- **Demo call sites change only on audit proof** — iteration 3 fixes a demo surface only if its intended action demonstrably rides the native channel while handled mode suppresses it (or vice versa); library redesign during the audit is a blocker, not an improvisation.

### Risks

- **Suspicious design — accepted with eyes open.** `nativePress` splits activation across two channels with a heuristic guard; every failure mode below is a consequence. The plan surfaces them instead of burying them, and iteration 3 must record actuals against each.
- **`detail === 0` conflates keyboard clicks with programmatic clicks.** In native mode a programmatic `.click()` (or assistive-tech click with `detail 0`) navigates/submits natively but never fires `onPress`. Consumers who trigger actions via `.click()` on a native-mode element and expect `onPress` side-effects will silently lose them. Documented in spec + prop JSDoc; verified as a recorded edge in iteration 2/3, not fixed.
- **Space timing deviation.** Native button/radio Space activates on keyup; `onPress` in both modes fires at keydown. Native-mode consumers observing `onPress` timing (e.g. long-press logic in `ExtendedPressable`-style handlers — which stay handled, mitigating this) see Space earlier than native. Accepted.
- **Anchor Space semantics.** A native `<a>` does not activate on Space (it scrolls). Native mode still fires link `onPress` at Space keydown while also allowing the scroll — a handled-mode link consumer ported to native default gets scroll + spurious `onPress`. Mitigation: demo link `onPress` handlers are focus-only; consumers who route the link _action_ through `onPress` can pass `nativePress={false}`. Iteration 3 records the actual Space row for `NavLink`.
- **Double-effect channel misuse.** A consumer who puts the action in both `onPress` and the native channel (e.g. submits in `onPress` on a `type=submit` button) double-fires on mouse click and on keyboard in native mode. The XOR contract is documented in the spec, the prop JSDoc, and the iteration instructions; no runtime guard can detect it.
- **Enter on radio (`SegmentedButtonItem`).** Native radios do not activate on Enter; native mode restores that (Enter no-op, Space selects). If the audit shows the sandbox expects Enter selection, that is a product decision for the delegator — record and report, do not improvise handled mode back.
- **`stopImmediatePropagation` retained in native keydown** can swallow same-element keydown handlers composed after pressable handlers. Accepted per design snippet; if iteration 2/3 evidence shows a composed handler being eaten on an opted-in surface, stop and report rather than removing it ad hoc.

### Knowledge to Update

- The consumer contract for `nativePress` (XOR channels, `detail === 0` edge, Space timing) in the spec `$PLAN/specifications/controller-composable-pressable-native-press.md` and the `PressableProps` JSDoc — no separate knowledge-doc edit is planned in the iterations.

### Follow Ups

- Consider unit tests for `createPressable` activation matrix once a DOM test harness exists in `$PACKAGE_COMPOSABLES` (today only `createModalDialog.test.ts` exists).
- Revisit Space-keydown `onPress` timing and anchor-Space behaviour if a consumer needs true native activation timing (would be a new design, not a tweak of this guard).
- The `signup-screen-review` DRAFT iteration `fix-submit-button-keyboard-activation` is superseded by this plan; close/extract it there when this plan is `DONE`.
- Expose `nativePress` on `CloseButtonProps`/`CLOSE_BUTTON_PROPS` (and assess `ToggleButton`/`ExpandButton` pick-lists): live-verified FAIL — Popover/AnchoredPopover content `CloseButton`s and Resources ColorPopover close stay open on Enter/Space because `CloseButtonProps` excludes `nativePress` (TS2322 when attempted); their dismiss rides native popover behaviour.
- Iteration 3's demo edits landed on deprecated, unreachable `content/pages/**` demo pages (no imports, no routes — all testing happens via playground routes); remove those pages under Plan `cleanup-legacy-docs-pages` (draft) and add live Popover/AnchoredPopover/Menu examples to the sandbox docs data if trigger coverage is wanted.

### Feedback

- None.
