# Instructions: `add-native-press-to-pressable`

**Plan:** `pressable-keyboard-activation`

**Iteration Id:** `add-native-press-to-pressable`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/add-native-press-to-pressable__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `add-native-press-to-pressable`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable               | Resolved Path                                                 | Purpose                                                |
| ---------------------- | ------------------------------------------------------------- | ------------------------------------------------------ |
| `$WORKSPACE`           | Current working directory                                     | Workspace root directory.                              |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                              | Repository root for all code changes.                  |
| `$PLAN`                | `$PROJECT/_backlog/1-done/plan-pressable-keyboard-activation` | Plan, specification, and instructions.                 |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                             | Package modified by this iteration.                    |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                              | Browser regression baseline only (read/run, no edits). |

## Working Agreements

The plan workflow (see the entry point guide → Planning Work → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `add-native-press-to-pressable`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Add the `nativePress` opt-out to the Pressable controller in `@no-comply/solid-composables`: a new `nativePress?: boolean` prop on `PressableProps` (default `false` = today's handled behaviour, bit-for-bit) plus `'nativePress'` in `PRESSABLE_PROPS`, with `onKeyDown` skipping `preventDefault()` in native mode and `onClick` suppressing the `detail === 0` re-fire. No opt-in call site changes in this iteration; the signup keyboard bug must remain reproducible afterwards as the unchanged-default baseline.

## Mandatory Reading

::READ `$PROJECT/_guide.md` (Guide) — Repository overview and operating instructions.

::READ `$PACKAGE_COMPOSABLES/_guide.md` (Guide) — Package layout and operating instructions.

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Conventions) — Commit types, scopes and message rules.

- Spec: `$PLAN/specifications/controller-composable-pressable-native-press.md` — the signed-off change; follow its "Changes to Props", "Changes to Computations", and "Contract" sections exactly.
- Live sources to edit: `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/types.ts`, `.../Pressable/constants.ts`, `.../Pressable/createPressable.ts` (read them before editing; the snippets below are from live source on 2027-01-01).

**Spec decisions (do not revisit):**

- Default `false` preserves handled behaviour for every existing consumer; do not change any default at any call site in this iteration.
- In native mode: keydown does **not** `preventDefault()`, still calls `stopImmediatePropagation()`, still fires `onPress` at keydown; click with `ev.detail === 0` returns without firing `onPress` (native side-effects are never suppressed by this guard).
- Disabled handling is unchanged: click `preventDefault()` + return, keydown return.
- Consumer contract to encode in the JSDoc: action in `onPress` XOR native handler; `onPress` for logging/focus is safe (fires once); programmatic `.click()` (`detail 0`) will not fire `onPress` in native mode.

**Prerequisites:** if any of the three Pressable source files does not match the "before" snippets in Steps 1–3 (imports, handler bodies, prop-key list), REPORT A BLOCKER with the actual content. Do not invent replacements, and do not touch `$PACKAGE_ACCESSIBILITY` (zero changes there by design).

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

Run from `$PACKAGE_COMPOSABLES`:

```bash
npm run ci # lint, build and test
```

---

## Changes

- Step 1 / 4 — Add `nativePress` to `PressableProps` (`types.ts`)
- Step 2 / 4 — Add `'nativePress'` to `PRESSABLE_PROPS` (`constants.ts`)
- Step 3 / 4 — Apply the keydown/click guards in `createPressable.ts`
- Step 4 / 4 — Commit `add-native-press-to-pressable` (`NOCOMMIT`: stage only, do not commit)

## Steps

### Step `1 / 4` — Add `nativePress` to `PressableProps`

In `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/types.ts`, the file currently begins:

```ts
import type {
  AriaGenericPressableAPI,
  AriaPressableAPI,
  AriaPressableProps,
  PressableRoleName,
} from '@no-comply/solid-accessibility';
import type { PressEventHandlers } from '@no-comply/solid-primitives';

export type PressableProps = AriaPressableProps & PressEventHandlers;
```

Replace the last line with exactly:

```ts
export type PressableProps = AriaPressableProps &
  PressEventHandlers & {
    /**
     * Opt out of handled keyboard activation: let the native click happen
     * (submit/navigation/selection) and fire `onPress` exactly once at
     * keydown. Consumers must not duplicate the action across channels:
     * put the action in `onPress` XOR the native handler. Programmatic
     * `.click()` (detail 0) will not fire `onPress` in this mode.
     */
    nativePress?: boolean;
  };
```

Do not change any other type in this file (`PressableRoot`, `PressableAPI`, `GenericPressableAPI` stay as-is).

### Step `2 / 4` — Add `'nativePress'` to `PRESSABLE_PROPS`

In `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/constants.ts`, the current prop list is:

```ts
export const PRESSABLE_PROPS = definePropKeys<PressableProps>()([
  ...ARIA_PRESSABLE_PROPS,
  ...PRESS_EVENT_HANDLERS,
]);
```

Add `'nativePress'` after the spreads, exactly:

```ts
export const PRESSABLE_PROPS = definePropKeys<PressableProps>()([
  ...ARIA_PRESSABLE_PROPS,
  ...PRESS_EVENT_HANDLERS,
  'nativePress',
]);
```

This single addition propagates the prop key to every downstream list that spreads `PRESSABLE_PROPS` (`Button`, headless/standard `Link`, `NavLink`) — do not edit those files.

### Step `3 / 4` — Apply the guards in `createPressable.ts`

In `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/createPressable.ts`, replace the current handlers:

```ts
const onClick = (ev: MouseEvent) => {
  if (locals.disabled) {
    ev.preventDefault();
    return;
  }
  locals.onPress?.(ev);
};

const onKeyDown = (ev: KeyboardEvent) => {
  if (locals.disabled) {
    return;
  }
  if (ev.key === 'Enter' || ev.key === ' ') {
    // Prevent the native click that follows Enter (and Space on a button)
    // from dispatching onPress a second time.
    ev.preventDefault();
    ev.stopImmediatePropagation();
    locals.onPress?.(ev);
  }
};
```

with exactly:

```ts
const onClick = (ev: MouseEvent) => {
  if (locals.disabled) {
    ev.preventDefault();
    return;
  }
  // In nativePress mode a keyboard activation already fired onPress at
  // keydown; the following native click (detail 0) must not fire it again.
  // Its native side-effects (submit, navigation) still happen.
  if (locals.nativePress && ev.detail === 0) {
    return;
  }
  locals.onPress?.(ev);
};

const onKeyDown = (ev: KeyboardEvent) => {
  if (locals.disabled) {
    return;
  }
  if (ev.key === 'Enter' || ev.key === ' ') {
    // Prevent the native click that follows Enter (and Space on a button)
    // from dispatching onPress a second time. In nativePress mode the
    // native click is allowed through so its side-effects happen; the
    // onClick detail guard above suppresses the duplicate onPress.
    if (!locals.nativePress) {
      ev.preventDefault();
    }
    ev.stopImmediatePropagation();
    locals.onPress?.(ev);
  }
};
```

Do not change the overloads, the `createAriaPressable` composition, or the `exposeAPI` return. Do NOT add a unit test (the package has no Pressable tests; browser verification is in the plan's later iterations). Do NOT wire any opt-in (`createForm`, `createLink`, `SegmentedButtonItem`) in this iteration.

Verify before moving on:

- `grep -rn "nativePress" $PACKAGE_COMPOSABLES/src/action/controllers/Pressable/` shows the type, the prop key, and both guards — and nothing else was changed in the three files (`git -C $PROJECT diff`).
- Run `npm run ci` from `$PACKAGE_COMPOSABLES` (prettier, eslint, `tsc --noEmit`, dep-check, build, tests). Fix formatting with `npm run lint:fix` in the package if lint reports issues in the touched files, then re-run `npm run ci`.
- Browser regression baseline (default unchanged): start the demo (`npm run dev` from `$APP_DEMO`; packages are consumed from source, so a reload picks up the change), open the signup screen at `/app/`, and confirm with trusted keyboard input (headless-Chrome CDP `Input.dispatchKeyEvent`, or a manual keyboard pass — record the method in your report):
  - Enter inside a text field on a valid form submits (Home screen reached).
  - Focused Submit button + Enter does **not** submit; + Space does **not** submit; mouse click submits. (This known-broken baseline is expected after this iteration; it proves the default did not change. Iteration 2 fixes it.)
  - ModalDialog sandbox Confirm button: Enter closes the dialog exactly once (no double-fire) — open any ModalDialog demo at `/features/components/ModalDialog` if present, else record the surface you used.

### Step `4 / 4` — Commit

---

#### Commit: `add-native-press-to-pressable`

**Policy:** NOCOMMIT — Agent MUST stage the changes, MUST NOT execute the commit, MUST NOT push, and proceed to Final Verification / reporting (this plan's stage-and-stop reading of `NOCOMMIT`).

**Message:**

```
fix(solid-composables): Add `nativePress` opt-out to Pressable.

- Let native click side-effects survive keyboard activation in native mode.
- Keep `onPress` exactly-once via the keydown fire and click `detail` guard.
```

Stage only the three files from Steps 1–3 (`$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/types.ts`, `constants.ts`, `createPressable.ts`) in `$PROJECT`. Do NOT run `git commit` and do NOT push. Verify with `git -C $PROJECT diff --cached --stat` that exactly those three files are staged, and record the staged stat in your report. The blueprint message above is for the later user-approved commit; do not execute it.

---

## Final Verification

**Instructions:**

- Verify that NO commit was created and nothing was pushed (`NOCOMMIT`): history unchanged, changes present only as staged changes; report the staged file list.
- Verify that the diff is limited to the three Pressable files, and that `git -C $PROJECT status --short` shows no other modifications (in particular none under `$PACKAGE_ACCESSIBILITY`, `$PACKAGE_STANDARD_UI`, or `$APP_DEMO`) besides this iteration's report file if the delegator asked you to write it.
- Verify `nativePress` appears exactly in `PressableProps` (with JSDoc), `PRESSABLE_PROPS`, and the two guards; `PressableAPI`/`GenericPressableAPI` unchanged.
- Verify the unchanged-default browser baseline from Step 3 (field-Enter submits; button-Enter/Space still do not; click submits; dialog Confirm Enter fires once) and record the method (CDP trusted keys or manual) and outcomes in the report.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section (`npm run ci` from `$PACKAGE_COMPOSABLES`).
- Report according to the "How to Report Back to the Delegator" instructions.
