# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `instrument-native-dialog-lifecycle`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                                  | Evidence / outcome                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Capture the exact native event order for open, close, cancel, and keyboard activation | Captured on screen in the playground and as `modal-dialog-lifecycle` `CustomEvent` details at `/features/components/ModalDialog#main`. All six interactions exercised in headless Chrome; exact order recorded below.                                                        |
| Make the captured log visible in the playground before any library behaviour change   | A temporary `LifecycleLog` example rendered beside a `ModalDialogDemo` instance as the first `ModalDialog` example; screenshot saved as `lifecycle-evidence-esc.png`. No library behaviour was changed.                                                                      |
| Confirm the Enter-vs-Space hypothesis at `createPressable.ts:31-39`                   | Confirmed by code reference and browser evidence: `onKeyDown` calls `onPress` for both `Enter` and `Space`, and does not prevent the default, so a native `<button>` also fires `click` on `Enter`. Enter opened and immediately closed the dialog; Space and mouse did not. |
| Remove all temporary instrumentation and leave a clean tree                           | All instrumentation and the `LifecycleLog` example were removed. `git status --short` shows only the screenshot artefact plus this report; `git diff --stat` is empty. No commits were created.                                                                              |

**Captured event order** — each row is a fresh dialog mount (`id` changes per row); every dispatched detail carried `order`, `event`, `id`, `isConnected` (`true` at every point) and `open`:

| Interaction                                          | Exact order (`open` state in brackets)                                                                                                                           |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mouse — click `Open`, click `Cancel`                 | `before-showModal` [false] → `showModal-success` [true] → `close-entry` [true] → `native-close` [false]                                                          |
| Space — focus `Open`, press `Space`, click `Confirm` | `before-showModal` [false] → `showModal-success` [true] → `close-entry` [true] → `native-close` [false]                                                          |
| Enter — focus `Open`, press `Enter`, click `Cancel`  | `before-showModal` [false] → `showModal-success` [true] → `close-entry` [true] → `native-close` [false] → extra `close-entry` [false] from the scripted `Cancel` |
| Confirm — click `Open`, click `Confirm`              | `before-showModal` [false] → `showModal-success` [true] → `close-entry` [true] → `native-close` [false]                                                          |
| Cancel — click `Open`, click `Cancel`                | `before-showModal` [false] → `showModal-success` [true] → `close-entry` [true] → `native-close` [false]                                                          |
| ESC — click `Open`, press `Escape`                   | `before-showModal` [false] → `showModal-success` [true] → `native-cancel` [true] → `native-close` [false]                                                        |

Notes on the order:

- `before-showModal` recorded `isConnected: true, open: false` in every scenario — the dialog is connected at `onMount`, so the reported "not connected" error does not reproduce at that point.
- `close-entry` always precedes `native-close` when `context.close()` is called; ESC produces `native-cancel` then `native-close` with **no** `close-entry`.
- `promise-resolution` never fired in any scenario — `close()` awaits `animationend`/`animationcancel`, and no animation occurs. Confirms the "close() never resolves" finding.
- For Enter, the open action alone had already produced `close-entry` + `native-close` before the scripted `Cancel`; the following `Cancel` produced a fifth event, `close-entry` with `open: false` (close on an already-closed dialog). For Space, the open action produced only the two open events. Mechanism inferred, not proven here: the native `click` on `Enter` reaches the dialog button that `focusable` focuses on mount.

**Enter/Space diagnosis:** `libs/solid-composables/src/action/controllers/Pressable/createPressable.ts:31-39` calls `ev.stopImmediatePropagation()` and `locals.onPress?.(ev)` when `ev.key` is `Enter` **or** `' '`, without `preventDefault()`; `onClick` at lines 23-29 also calls `onPress`. A native `<button>` fires `click` on `Enter`, so `onPress` is reached twice, while `Space` follows a different path. Browser evidence above confirms the resulting behavioural difference. No behaviour was changed in this iteration.

**Verification:** `npm ci` at the repository root succeeded. `npm run ci` passed in `$MODAL_CONTEXT`, `$COMPOSABLES`, and `$DEMO` (all reported `PASS`). `$DEMO` was rebuilt and the route `/features/components/ModalDialog#main` was verified manually in headless Chrome across mouse, Space, Enter, Confirm, Cancel and ESC. Working tree contains no source changes. No commits were created or pushed.

#### Files changed

- `_backlog/3-now/modal-dialog-native-api/instructions/lifecycle-evidence-esc.png` — screenshot of the playground log showing the ESC order `before-showModal → showModal-success → native-cancel → native-close`.
- No source files changed: temporary instrumentation in `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.ts` and the temporary `LifecycleLog` example (component, barrel export, `STATIC_SCOPE` entry and playground example) were reverted to their original content.

## Blockers (if any)

None.
