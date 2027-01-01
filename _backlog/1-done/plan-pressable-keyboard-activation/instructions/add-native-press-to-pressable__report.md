# Sub-Agent REPORT (#producer)

**Plan:** `pressable-keyboard-activation`

**Iteration Id:** `add-native-press-to-pressable`

**Outcome:** `COMPLETED`

## Evidence

### Changes

Add the `nativePress` opt-out to the Pressable controller, default `false` (today's handled behaviour bit-for-bit), with no opt-in call-site changes in this iteration.

#### Files changed

| File                                                                       | Change                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/types.ts`           | `PressableProps` extended with `nativePress?: boolean` and the JSDoc consumer contract (`onPress` XOR native handler; programmatic `.click()` detail 0 does not fire `onPress` in native mode). `PressableAPI` / `GenericPressableAPI` unchanged.                                              |
| `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/constants.ts`       | `'nativePress'` added to `PRESSABLE_PROPS` after the existing spreads.                                                                                                                                                                                                                         |
| `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/createPressable.ts` | `onClick`: in native mode return without firing `onPress` when `ev.detail === 0` (native side-effects still happen). `onKeyDown`: in native mode skip `preventDefault()`; `stopImmediatePropagation()` and the keydown `onPress` fire are retained in both modes. Disabled handling unchanged. |

No other source files were changed in this iteration. In particular: no changes under `$PACKAGE_ACCESSIBILITY`, `$PACKAGE_STANDARD_UI`, or `$APP_DEMO`, and no downstream files that spread `PRESSABLE_PROPS` were edited.

### Verification — package CI

`npm run ci` from `$PACKAGE_COMPOSABLES` (lint: prettier, eslint, `tsc --noEmit`; build; tests) — **passed** (run after the edits, and re-run as Final Verification):

- Prettier: all matched files pass; eslint and `tsc --noEmit`: no errors.
- Build: vite build succeeds.
- Tests: 1 test file, 4 tests passed; coverage 100% on the covered files.

### Verification — browser regression baseline (unchanged default)

Method: headless Chrome driven over CDP with trusted input — `Input.dispatchKeyEvent` for keys (Enter: `type: 'keyDown'`, `key: 'Enter'`, `code: 'Enter'`, `windowsVirtualKeyCode: 13`, `text: '\r'`, followed by `keyUp`; Space: `keyDown` with `key: ' '`, `code: 'Space'`, `windowsVirtualKeyCode: 32`, `text: ' '`, followed by `keyUp`), `Input.dispatchMouseEvent` for the mouse click, and `Input.insertText` to fill the form fields. Demo started with `npm run dev` from `$APP_DEMO` (packages consumed from source). Form filled with a valid signup (username `alice123`, password and confirmation `Passw0rd!`); submit events were counted with a page-side listener added after filling.

| #   | Surface / activation                                                                        | Expected (default)                             | Observed                                                                                                                                                                                                                                             |
| --- | ------------------------------------------------------------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A   | Signup text field (username) + Enter                                                        | Submits; Home screen reached                   | **As expected:** 1 submit event, Home screen reached ("Signup completed successfully.")                                                                                                                                                              |
| B   | Focused Submit button + Enter                                                               | Does not submit (known-broken baseline)        | **As expected:** 0 submit events, still on Signup                                                                                                                                                                                                    |
| C   | Focused Submit button + Space                                                               | Does not submit (known-broken baseline)        | **As expected:** 0 submit events, still on Signup                                                                                                                                                                                                    |
| D   | Submit button mouse click (CDP mouse press/release at button centre)                        | Submits                                        | **As expected:** 1 submit event, Home screen reached                                                                                                                                                                                                 |
| E   | ModalDialog demo (`/features/components/ModalDialog`, "Basic usage") Confirm button + Enter | Closes the dialog exactly once, no double-fire | **As expected:** dialog closed (Confirm button and `<dialog>` gone, harness log back to `closed`); native click count on Confirm = 0, i.e. the handled-mode keydown `preventDefault` suppressed the native click and `onPress` fired once at keydown |

Screenshots (next to this report, in `add-native-press-to-pressable__screenshots/`):

- `A-field-enter.png` — Home screen after field Enter.
- `B-button-enter.png` — still on Signup after button Enter.
- `C-button-space.png` — still on Signup after button Space.
- `D-mouse-click.png` — Home screen after mouse click.
- `E-modal-confirm-enter.png` — ModalDialog page after Confirm Enter (dialog closed).

### Staged state — `NOCOMMIT` (no commit, no push)

Per the `NOCOMMIT` policy (`Step 4 / 4`): changes are staged only; no commit was executed and nothing was pushed.

Staged files (exactly the three files from Steps 1–3):

- `libs/solid-composables/src/action/controllers/Pressable/types.ts`
- `libs/solid-composables/src/action/controllers/Pressable/constants.ts`
- `libs/solid-composables/src/action/controllers/Pressable/createPressable.ts`

`git diff --cached --stat` in `$PROJECT`:

```text
 .../src/action/controllers/Pressable/constants.ts          |  1 +
 .../src/action/controllers/Pressable/createPressable.ts    | 14 ++++++++++++--
 .../src/action/controllers/Pressable/types.ts              | 12 +++++++++++-
 3 files changed, 24 insertions(+), 3 deletions(-)
```

`git -C $PROJECT log --oneline -1` (unchanged throughout, before and after):

```text
e3cc456 plan(signup-screen-review): Move to `3-now`; reconcile delivered work and capture 2026-12-31 feedback.
```

`nativePress` occurs exactly in `PressableProps` (JSDoc + prop), `PRESSABLE_PROPS`, and the two guards in `createPressable.ts`; nothing else in the three files changed (`git diff` inspected).

## Blockers (if any)

None.

## Deviations and notes

- No deviation from the code instructions: the three snippets were applied exactly as specified (tab indentation of the live files preserved; prettier passes).
- Browser method correction during verification: an initial CDP attempt dispatched Enter as `rawKeyDown` without `text`, which does not trigger implicit form submission even on a plain HTML form (isolated and proven on a minimal plain-form page: `rawKeyDown` → 0 submits; `keyDown` + `text: '\r'` → 1 submit / 1 click). The full baseline was then re-run with the corrected trusted-key form above; the matrix and screenshots in this report are from the corrected run. The initial uncorrected run's field-Enter result (0 submits) was a harness artifact, not app behaviour.
- Pre-existing working-tree state (present before this iteration, untouched and not staged): a modification to `_backlog/3-now/plan-signup-screen-review/plan.md` and the untracked plan directory for this plan (which also contains this report and its screenshots). Final `git status --short` shows only those pre-existing entries, the three staged Pressable files, and this plan directory.
- No commit, no push, no plan integration, no status moves were performed, per `NOCOMMIT`.
