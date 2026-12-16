# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `native-close-lifecycle`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                  | Evidence / outcome                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Make native `close` and `cancel` events authoritative for modal state | `createModalContext` now registers persistent native `close`/`cancel` listeners in `onMount`; `close()` returns a promise resolved by the persistent `close` handler, and `onClose`/`onCancel`/`onOpenChange` fire from those transitions plus `showModal()` in `onMount`. `open()` calls `showModal()` only when connected and closed.                                                                |
| Remove the unresolved animation promise                               | `animationend`/`animationcancel` listeners, `handleAnimationEnd`, `resolvePromise`, and `isClosed` are gone. Browser evidence: Confirm, Cancel, and ESC all fire `onClose` and unmount the dialog, which requires the native `close` event.                                                                                                                                                            |
| Delete the modal stack service and provider outright                  | `libs/solid-contexts/src/modals/services/` and `libs/solid-contexts/src/modals/providers/Modals/` deleted (9 files). `index()`/`isActive()` removed from `ModalContext` and types; barrel exports updated. Demo `AppServicesProvider` no longer creates/wraps the service; `reference/packages.md` drops "modal stack". Only backlog/instruction prose retains the names; no source references remain. |
| Give `sticky` a real native meaning                                   | `sticky()` stays as the source of truth and `handleCancel` calls `preventDefault()` when sticky. Browser evidence with real user activation: `cancel` was `cancelable: true`, `defaultPrevented: true`, dialog stayed `open: true` on Escape; Confirm still closed it.                                                                                                                                 |
| Let the playground demo reopen without `Close (immediate)`            | `ModalDialogDemo` handles the `onClose` event by setting `show` false; the dialog unmounts and remounts on the next `Open`. Added `Sticky` and `onOpenChange` playground examples with `tsx-view-target` on `ModalDialog` and `children={…}` render props. Browser evidence: Confirm/Cancel/ESC close → reopen passes 8/8; `onOpenChange` logged `open: true` / `open: false`.                         |

**Verification** — `npm ci` at `$PROJECT` succeeded. `npm run ci` passed from `$MODAL_CONTEXT`, `$STANDARD_UI`, and `$DEMO` (all PASS; root `npm run lint` clean). The `lefthook` pre-commit hook ran the full monorepo clean → extract → ci pipeline: 16/16 turbo tasks passed. The demo was rebuilt and verified in headless Chrome via CDP at `/features/components/ModalDialog` and `/features/components/ModalDialog/playground`: core lifecycle 8/8 PASS, sticky Escape resistance PASS with real mouse-granted user activation, all four examples render with `data-xp="component:standard:modal-dialog"` targeting, and `onOpenChange` emitted four open-state transitions. Note: a synthetic CDP keypress alone produces a non-cancelable native `cancel` event (MDN: platform close requests are only cancelable with user activation), so sticky verification used a real mouse click to grant activation.

**Commit** — `fb7c91b5433e7e02318f4be9d5cddf85357ccdb0`: `fix(modal-dialog): Drive modal close state from native dialog events.` Created in `$PROJECT` on `temp/modal-dialog-native-api` with policy `NOPUSH`; not pushed. One commit, exact prescribed message.

#### Files changed

- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.ts` — native `close`/`cancel` lifecycle, `open()`, promise resolved from `close`, `sticky` Escape resistance, no modal-stack dependency.
- `libs/solid-contexts/src/modals/contexts/Modal/types.ts` — add `onClose`/`onCancel`/`onOpenChange` options and `open()`; remove `index()`/`isActive()`.
- `libs/solid-contexts/src/modals/contexts/Modal/constants.ts` — `MODAL_CONTEXT_OPTIONS` lists the three new callbacks.
- `libs/solid-contexts/src/modals/index.ts`, `libs/solid-contexts/src/modals/providers/index.ts` — drop deleted module exports.
- `libs/solid-contexts/src/modals/providers/Modals/` (5 files) and `libs/solid-contexts/src/modals/services/Modals/` (3 files) plus `services/index.ts` — deleted outright.
- `apps/standard-ui-demo/src/providers/AppServices/AppServicesProvider.tsx` — remove `createModalsService`/`ModalsProvider` bootstrap.
- `apps/standard-ui-demo/src/app/content/examples/ModalDialogDemo/ModalDialogDemo.tsx` — `onClose` sets `show` false so the dialog unmounts and reopens.
- `apps/standard-ui-demo/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — wire `onClose` in all ModalDialog examples; add `Sticky` and `onOpenChange` examples.
- `reference/packages.md` — remove "modal stack" from the `solid-contexts` scope.
- `libs/solid-composables/src/modal/controllers/ModalDialog/createModalDialog.ts`, `types.ts`, `ModalDialogMixin.module.scss` — ripple consequence of removing `isActive()`: drop the `data-modal-dialog-is-active` producer/type and its `pointer-events` gate. Required because `standard-ui`'s `tsc --noEmit` type-checks this source; the plan assigns the full controller cleanup to the next iteration, so only this consumer was removed.

## Blockers (if any)

None.
