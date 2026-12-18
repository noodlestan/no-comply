# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `native-event-controller`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                              | Evidence / outcome                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Remove keyboard and focus workarounds superseded by `showModal()` | `createModalDialog.ts` no longer contains `handleKeyDown`, `stopPropagation`, or `onKeyDown`/`onKeyUp`/`onKeyPress` in `$static`; `component: 'dialog'` remains and `ref` is a pure element store (`context.setTargetRef`). `ModalDialogAPI['$root']` dropped the three key-handler fields and unconditional `FocusTrapAPI['$root']` fields. `ESC` now closes via native `cancel`/`close`; browser check: `Escape` closed the open demo dialog and left zero `dialog` elements.                                                                                  |
| Remove the stacking data attribute                                | Confirmed by source grep: no `data-modal-dialog-is-active` producer remains in any `libs/` or `apps/` source, and `ModalDialogMixin.module.scss` has no `pointer-events` gate. No change was required in the stylesheet; only pre-existing `[data-modal-dialog-is-closing]` transition remains (owned by a prior iteration).                                                                                                                                                                                                                                     |
| Make `focusable` opt-in only                                      | Added `trapFocus?: boolean` (default `false`) to `ModalDialogProps` and to `MODAL_DIALOG_PROPS`. `createFocusTrap()` is composed only when `trapFocus` is true. `focusable` is meaningful only in that mode: it controls container tab-cycle membership (`data-focus-trap-focusable`) and `tabIndex=0`; a `tabIndex=-1` fallback keeps the container a programmatic focus target when the original trigger was unmounted while the dialog was open. `showModal()` remains the default focus manager.                                                             |
| Align Enter activation with mouse and Space                       | `createPressable.ts` now calls `ev.preventDefault()` before `stopImmediatePropagation()` and `locals.onPress?.()` for `Enter`/`' '`, preventing the native `click` that follows `Enter` from dispatching `onPress` a second time. Browser log on the demo `Open` button (single listener set): mouse → `["click"]`, Enter → `["keydown:Enter"]` with no subsequent `click`, Space → `["keydown: "]`; each produced exactly one dialog open, and each dialog stayed open instead of entering the old open-then-close loop.                                        |
| Keep every change previewable in the playground                   | Added two `ModalDialog` examples in `fetchComponentDocsData.tsx` — "Native focus (trapFocus off)" (default + `focusable` without trap) and "Opt-in focus trap" (`trapFocus` + `trapFocus focusable`) — each keeping `tsx-view-target` on `ModalDialog` and `children={…}` render props. Basic usage was changed to the default (no `focusable`). Playground loaded 6 examples; browser DOM check: default dialogs have `data-focus-trap=false`, `trapFocus` dialogs have `data-focus-trap=""`, `focusable` adds `data-focus-trap-focusable=""` and `tabIndex=0`. |

**Verification** — `npm ci` at `$PROJECT` succeeded. `npm run ci` passed in `$COMPOSABLES` and `$DEMO` (all lint/prettier/eslint/tsc, build, and test:ci steps succeeded; test:ci reports no test files, exit 0). Root `npm run ci` passed with 16/16 turbo tasks. `$DEMO` was rebuilt and the playground route `/features/components/ModalDialog/playground` was driven in headless Chrome via CDP: opt-in trap open/Escape reopen, focusable on/off attributes, and mouse/Space/Enter/Space exactly-once activation all confirmed. The pre-commit `lefthook` pipeline (0-clean → 1-extract → 2-ci) passed 16/16 tasks.

**Commit** — `15a836e197a186ea7632ab7f2957dfd1be66dd6c`: `refactor(modal-dialog): Delegate Escape and focus handling to showModal.` Created in `$PROJECT` on `temp/modal-dialog-native-api` with policy `NOPUSH`; not pushed. One commit, exact prescribed message. Working tree clean after commit.

#### Files changed

- `libs/solid-composables/src/modal/controllers/ModalDialog/createModalDialog.ts` — removed custom Escape/key handlers, made focus trap opt-in via `trapFocus`, added `tabIndex` focus fallback, kept `$root.component: 'dialog'` and pure `ref`.
- `libs/solid-composables/src/modal/controllers/ModalDialog/types.ts` — add `trapFocus` prop; drop key-handler and unconditional focus-trap fields from `$root` API.
- `libs/solid-composables/src/modal/controllers/ModalDialog/constants.ts` — register `trapFocus` in `MODAL_DIALOG_PROPS`.
- `libs/solid-composables/src/action/controllers/Pressable/createPressable.ts` — `preventDefault()` on `Enter`/Space keydown to stop the duplicate native-click `onPress`.
- `apps/standard-ui-demo/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — add "Native focus (trapFocus off)" and "Opt-in focus trap" playground examples; default Basic usage.

## Blockers (if any)

None.
