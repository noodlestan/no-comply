# Instructions: `wire-native-press-opt-ins`

**Plan:** `pressable-keyboard-activation`

**Iteration Id:** `wire-native-press-opt-ins`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/wire-native-press-opt-ins__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `wire-native-press-opt-ins`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable               | Resolved Path                                                 | Purpose                                                                                            |
| ---------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `$WORKSPACE`           | Current working directory                                     | Workspace root directory.                                                                          |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                              | Repository root for all code changes.                                                              |
| `$PLAN`                | `$PROJECT/_backlog/1-done/plan-pressable-keyboard-activation` | Plan, specification, and instructions.                                                             |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                             | `createForm` and `createLink` opt-ins.                                                             |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                                   | `SegmentedButtonItem` opt-in.                                                                      |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                              | Browser verification surfaces (read/run; temporary instrumentation only, reverted before staging). |

## Working Agreements

The plan workflow (see the entry point guide → Planning Work → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `wire-native-press-opt-ins`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Wire the three `nativePress` opt-ins so the consumer-visible bugs are fixed: (1) every form submit button spread from `createForm`'s `$submitButton` (signup included) submits on Enter/Space; (2) links (`createLink`, inherited by standard-ui `Link`/`NavLink`/`SkipLink`) get native anchor semantics by default; (3) `SegmentedButtonItem`'s radio input restores native Space selection. `onPress` must still fire exactly once per activation on every surface, and handled-mode consumers (plain `Button onPress`, dialog Confirm/Cancel) must be unchanged.

## Mandatory Reading

::READ `$PROJECT/_guide.md` (Guide) — Repository overview and operating instructions.

::READ `$PACKAGE_COMPOSABLES/_guide.md` (Guide) — Package layout and operating instructions.

::READ `$PACKAGE_STANDARD_UI/_guide.md` (Guide) — Package layout and operating instructions.

::READ `$APP_DEMO/_guide.md` (Guide) — Demo setup and operating instructions.

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Conventions) — Commit types, scopes and message rules.

- Spec: `$PLAN/specifications/controller-composable-pressable-native-press.md` — consumer disposition table and Contract section; follow exactly.
- Previous iteration (must be present): `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/createPressable.ts` already reads `locals.nativePress` in both guards, and `PRESSABLE_PROPS` contains `'nativePress'`. If absent, REPORT A BLOCKER (iteration 1 not landed).
- Live sources to edit (read before editing): `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts`, `$PACKAGE_COMPOSABLES/src/navigation/controllers/Link/createLink.ts`, `$PACKAGE_STANDARD_UI/src/input/components/SegmentedButtonItem/createSegmentedButtonItem.ts`; precedents: `ExtendedPressable`'s `combineProps({ onPress }, locals)` (`$PACKAGE_COMPOSABLES/src/action/controllers/ExtendedPressable/createExtendedPressable.ts`) and `computedProps` static-base + getters form in `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts` itself.

**Spec decisions (do not revisit):**

- `$submitButtonStatic` gains `nativePress: true` next to `type: 'submit'` — the form owns this opt-in; demo call sites (`SignupForm`) do not change.
- `createLink` defaults native mode via `combineProps({ nativePress: true }, locals)` — a consumer passing `nativePress={false}` overrides back to handled mode (later `combineProps` source wins for plain props). This is intentional; do not force it unconditionally.
- `SegmentedButtonItem` gets an **internal** `nativePress: true`; `SegmentedButtonItemProps`/`SEGMENTED_BUTTON_ITEM_PROPS` do **not** gain a consumer prop.
- `createButton.ts` (standard-ui) is **not** edited: `Button` inherits `nativePress` via `PressableProps`/`BUTTON_PROPS` spreads from iteration 1.
- XOR contract: none of the three opted-in surfaces may gain an `onPress` that duplicates the native action. Do not add `onPress` handlers anywhere in this iteration.

**Prerequisites:** if the three target snippets below do not match live source, or iteration 1's `nativePress` plumbing is absent, REPORT A BLOCKER with actuals. Do not touch `$PACKAGE_ACCESSIBILITY`.

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from the `$PROJECT` root:

```bash
npm ci # to install dependencies.
```

### Operating Instructions: Writing Commit Message

Commit message pattern: `{Type}({Scope}): {Description}.` max 120 chars, optionally followed by up 3 bullet points, max 100 chars each.

Allowed values for commit Type, Scope, and valid Type–Scope associations are defined in `$WORKSPACE/knowledge/conventions/writing-commit-message.art`, along with examples, and rules.

RULE: Do not invent commit types or scopes or assume a combination is valid. Always read the "Writing Commit Message" guide first.

### Operating Instructions: Verifying Completion

Run from each scoped package:

```bash
npm run ci # lint, build and test
```

(in `$PACKAGE_COMPOSABLES` and `$PACKAGE_STANDARD_UI`; also run it in `$APP_DEMO` if you keep any demo change — you should not need one.)

Browser verification: run the demo dev server from `$APP_DEMO` (`npm run dev`) and drive it with **trusted** keyboard input — headless-Chrome CDP (`Input.dispatchKeyEvent` for Enter/Space keydown+keyup) is the reference method used for the pre-fix reproduction; a manual hardware-keyboard pass through the same trials is acceptable only if CDP tooling is unavailable, and the report must say which method was used. Synthetic `dispatchEvent(new KeyboardEvent(...))` does **not** count: it does not generate native click activation behaviour. Packages resolve from source (`"main": "./src/index.ts"`), so reload/restart the dev server after library edits if HMR looks stale.

**Temporary instrumentation (allowed, must be reverted):** to count `onPress` firings exactly, you may add a temporary `console.count('<label>')` (or CDP `Runtime.consoleAPICalled` listener) inside a demo handler (e.g. MainNav `handleNavLink`, a sandbox example's `onPress`), run the matrix, then **revert every instrumentation edit** and prove it with `git -C $PROJECT diff -- $APP_DEMO` showing no demo changes before staging. Never stage instrumentation.

---

## Changes

- Step 1 / 5 — Opt in `$submitButtonStatic` in `createForm.ts`
- Step 2 / 5 — Default native mode in `createLink.ts`
- Step 3 / 5 — Opt in `SegmentedButtonItem` pressable props
- Step 4 / 5 — Browser Enter/Space/click exactly-once matrix (submit, link, segmented, handled-mode regression, programmatic-click edge)
- Step 5 / 5 — Commit `wire-native-press-opt-ins` (`NOCOMMIT`: stage only, do not commit)

## Steps

### Step `1 / 5` — Opt in `$submitButtonStatic`

In `$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts`, replace:

```ts
const $submitButtonStatic = {
  type: 'submit' as const,
};
```

with:

```ts
const $submitButtonStatic = {
  type: 'submit' as const,
  nativePress: true,
};
```

Nothing else in `createForm.ts` changes (`$submitButton` type in `types.ts` already admits `nativePress` via `PressableProps`).

### Step `2 / 5` — Default native mode in `createLink`

In `$PACKAGE_COMPOSABLES/src/navigation/controllers/Link/createLink.ts`, replace:

```ts
const { $root: $pressabeRoot } = createPressable(locals);
```

with:

```ts
const pressableProps = combineProps({ nativePress: true }, locals);
const { $root: $pressabeRoot } = createPressable(pressableProps);
```

(`combineProps` is already imported in this file. Keep the existing `$pressabeRoot` spelling — renaming is out of scope. The `ExtendedPressable` controller is the precedent for defaults-first `combineProps` into `createPressable`.) Do not edit standard-ui `Link`/`NavLink`/`SkipLink` factories — they inherit via `createHeadlessLink(locals)`.

### Step `3 / 5` — Opt in `SegmentedButtonItem`

In `$PACKAGE_STANDARD_UI/src/input/components/SegmentedButtonItem/createSegmentedButtonItem.ts`, replace:

```ts
const pressableProps = computedProps({ disabled });
```

with:

```ts
const pressablePropsStatic = {
  nativePress: true,
};
const pressableProps = computedProps(pressablePropsStatic, { disabled });
```

(`computedProps(base, getters)` two-argument form, mirroring `$submitButton` in `createForm.ts`; the base object must not be a proxy.) Do not add `nativePress` to `SegmentedButtonItemProps` or `SEGMENTED_BUTTON_ITEM_PROPS`, and do not touch the `$radio`/`handleKeyDown` logic.

Verify before the browser pass:

- `git -C $PROJECT diff` shows exactly the three edits above (3 files).
- `npm run ci` passes in `$PACKAGE_COMPOSABLES` and in `$PACKAGE_STANDARD_UI`.

### Step `4 / 5` — Browser matrix (trusted Enter/Space/click)

Reload each surface fresh between trials (navigate/reload + refill) so "exactly once" is per single activation. Fill the signup form validly (username length ≥ 3; password ≥ 8 chars with a digit and a symbol; confirm matches; referral source optional) — see `SignupForm` validation in `$APP_DEMO/src/app/screens/AppHomeScreen/forms/SignupForm/SignupForm.tsx`. Focus elements with keyboard (Tab) or CDP `Runtime.evaluate` `element.focus()` **followed by trusted key events**; never count a trial where focus was achieved by clicking the target.

Record every row (actual vs expected) in your report. Expected outcomes:

| #   | Surface                                                                                                                          | Trial                                                          | Expected                                                                                                                                                                                                                                                                                             |
| --- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Signup Submit (valid form)                                                                                                       | Trusted Enter on focused Submit                                | Submits exactly once: Home screen ("Welcome") reached                                                                                                                                                                                                                                                |
| 2   | Signup Submit (valid form)                                                                                                       | Trusted Space on focused Submit                                | Submits exactly once: Home reached                                                                                                                                                                                                                                                                   |
| 3   | Signup Submit (valid form)                                                                                                       | Mouse click Submit                                             | Submits exactly once: Home reached                                                                                                                                                                                                                                                                   |
| 4   | Signup Submit (invalid form, e.g. password mismatch)                                                                             | Trusted Enter on focused Submit                                | Does **not** reach Home; field feedback visible (native submit attempted and gated by form validation)                                                                                                                                                                                               |
| 5   | Signup (valid form)                                                                                                              | Enter inside a text field                                      | Submits (unchanged baseline)                                                                                                                                                                                                                                                                         |
| 6   | Demo `NavLink` (MainNav or SidebarNav)                                                                                           | Trusted Enter on focused link                                  | Navigates exactly once (route/URL changes to the link `href`); focus-only `onPress` fires exactly once (temporary counter or `Runtime.consoleAPICalled`, then revert)                                                                                                                                |
| 7   | Demo `NavLink`                                                                                                                   | Trusted Space on focused link                                  | Record actuals: per accepted design there is **no** native anchor activation/navigation on Space and no click is generated; `onPress` fires once at keydown and the page's native Space scrolling is not prevented. Any navigation on Space is a FAIL — report it, do not "fix" it in this iteration |
| 8   | Demo `NavLink`                                                                                                                   | Mouse click                                                    | Navigates exactly once; `onPress` exactly once                                                                                                                                                                                                                                                       |
| 9   | Demo `NavLink`                                                                                                                   | Programmatic `link.click()` via CDP evaluate                   | Navigates (native side-effect) but `onPress` does **not** fire — documented `detail === 0` edge. Record as PASS-edge, not a bug                                                                                                                                                                      |
| 10  | `SegmentedButton` sandbox (`/features/components/SegmentedButton` playground; items `top`/`middle`/`bottom`)                     | Trusted Space on a focused, unselected item                    | That item becomes selected exactly once (radio `checked`/active state changes; `onValueChange` fires once)                                                                                                                                                                                           |
| 11  | `SegmentedButton` sandbox                                                                                                        | Trusted Enter on a focused, unselected item                    | Record actuals: native radios do not activate on Enter, so no selection change is the expected native outcome. Do not re-enable handled mode to force Enter selection — report the row for the delegator                                                                                             |
| 12  | Handled-mode regression: ModalDialog demo Open + Confirm/Cancel (`/features/components/ModalDialog`), Quit dialog Confirm/Cancel | Trusted Enter, then Space, then click (fresh dialog per trial) | `onPress` action fires exactly once per trial (dialog opens/closes once; demo log text changes once). Any double-fire or zero-fire is a FAIL → REPORT A BLOCKER                                                                                                                                      |

If the SegmentedButton playground cannot be located after searching `$APP_DEMO` (`STATIC_SCOPE` in `src/app/controllers/RenderExample/constants.ts`, sandbox examples in `fetchComponentDocsData.tsx`), record rows 10–11 as "surface not located — deferred to iteration `audit-demo-pressable-surfaces`" in the report and continue; do not invent a surface. Rows 1–9 and 12 are mandatory: any FAIL there is REPORT A BLOCKER with the matrix evidence attached — do not paper over it with demo-side workarounds.

After the matrix: revert all temporary instrumentation, prove `git -C $PROJECT diff -- $APP_DEMO` is empty, and re-run `npm run ci` in both library packages.

### Step `5 / 5` — Commit

---

#### Commit: `wire-native-press-opt-ins`

**Policy:** NOCOMMIT — Agent MUST stage the changes, MUST NOT execute the commit, MUST NOT push, and proceed to Final Verification / reporting (this plan's stage-and-stop reading of `NOCOMMIT`).

**Message:**

```
fix(no-comply): Wire `nativePress` opt-ins.

- Opt in submit buttons, links and segmented radio items.
- Verify Enter/Space/click exactly-once matrix in the demo browser.
```

Stage only the three files from Steps 1–3 (`$PACKAGE_COMPOSABLES/src/form/controllers/Form/createForm.ts`, `$PACKAGE_COMPOSABLES/src/navigation/controllers/Link/createLink.ts`, `$PACKAGE_STANDARD_UI/src/input/components/SegmentedButtonItem/createSegmentedButtonItem.ts`) in `$PROJECT`. Do NOT run `git commit` and do NOT push. Verify with `git -C $PROJECT diff --cached --stat` that exactly those three files are staged, and record the staged stat in your report.

---

## Final Verification

**Instructions:**

- Verify that NO commit was created and nothing was pushed (`NOCOMMIT`); report the staged file list.
- Verify the staged diff is limited to the three opt-in files; no demo instrumentation remains (`git -C $PROJECT diff -- $APP_DEMO` empty, `git -C $PROJECT status --short` clean apart from staged files and your report); no changes under `$PACKAGE_ACCESSIBILITY`.
- Verify `createButton.ts`, `$submitButton` in `SignupForm.tsx`, and standard-ui `Link`/`NavLink` factories are untouched.
- Verify the full matrix table from Step 4 is recorded in the report with trusted-key method stated (CDP or manual), including the PASS-edge programmatic-click row and the recorded Space/Enter actuals for link and segmented surfaces.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section (`npm run ci` in `$PACKAGE_COMPOSABLES` and `$PACKAGE_STANDARD_UI`).
- Report according to the "How to Report Back to the Delegator" instructions.
