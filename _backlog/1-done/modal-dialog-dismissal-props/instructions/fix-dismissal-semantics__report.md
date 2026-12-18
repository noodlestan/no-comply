# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-dismissal-props`

**Iteration Id:** `fix-dismissal-semantics`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                         | Change                                                                                                                                                                                                                                                                        | Evidence                                                                                                                                                             |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Define precedence for `sticky` and `escapeDismisses={false}` | Extracted `escapeDismissalSuppressed()` in `createModalContext.ts`: `sticky() \|\| escapeDismisses === false`. Both flags are independent opt-outs with the same effect on Escape, with no precedence; `sticky` itself is unchanged.                                          | `createModalContext.ts`; both flags checked explicitly, documented in code, types, and README.                                                                       |
| Decide `onCancel` behaviour when Escape is suppressed        | Chose: `onCancel` fires only when Escape actually dismisses the dialog. Suppressed Escapes call `preventDefault()` and return before `onCancel`, aligning callbacks with real dismissals like `onClose`/`onOpenChange`.                                                       | `createModalContext.ts` (`handleCancel`); 15/15 unit tests pass, including updated cases for `sticky`, `escapeDismisses={false}`, both flags, and combined opt-outs. |
| Document all dismissal props                                 | Added JSDoc for `sticky`, `escapeDismisses`, `clickOutsideDismisses`, and the `onCancel` rule in `$MODAL_CONTEXT` `ModalContextOptions`; added JSDoc for the three props in `$STANDARD_UI` `ModalDialogProps`; added a "Dismissal props" section to `$STANDARD_UI/README.md`. | `types.ts` in both packages; `README.md`. Defaults recorded: `escapeDismisses`/`clickOutsideDismisses` default to `true`, `sticky` defaults to `false`.              |
| Re-run all playground combinations                           | Confirmed Basic, Sticky, Escape opt-out, and Outside-click opt-out examples are present in `$DEMO`; all keep `tsx-view-target` on `ModalDialog` and `children={…}` render props.                                                                                              | Demo rebuilt in `dist/assets/index-GQx33m31.js`; route `/features/components/ModalDialog#main` serves HTTP 200.                                                      |

#### Files changed

- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.ts` — explicit `escapeDismissalSuppressed()` helper; `onCancel` fires only on allowed Escape dismissal.
- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.test.ts` — updated `onCancel` expectations for both flags and added a combined-opt-out regression test.
- `libs/solid-contexts/src/modals/contexts/Modal/types.ts` — JSDoc for `sticky`, `escapeDismisses`, `clickOutsideDismisses`, and the `onCancel` rule.
- `libs/standard-ui/src/dialog/components/ModalDialog/types.ts` — JSDoc for the three inherited dismissal props on the public prop type.
- `libs/standard-ui/README.md` — documented all dismissal props, defaults, and the chosen `onCancel` rule.

### Verification

- `npm ci` — completed successfully from `$PROJECT`.
- `npm run lint:fix` — clean in `$MODAL_CONTEXT` and `$STANDARD_UI`; no unintended reformatting.
- `npm run ci` — passed in `$MODAL_CONTEXT` (15/15 tests), `$STANDARD_UI`, and `$DEMO`.
- Pre-commit hook — full monorepo CI passed (16/16 tasks) on commit.
- Playground route `/features/components/ModalDialog#main` — HTTP 200 from the rebuilt demo preview.
- Commit `2a65bb570a0e6665368cbf32de52e5f7b227dd95` created with the exact message `fix(modal-dialog): Align sticky and dismissal flag semantics.`; not pushed (`NOPUSH` policy).
- Final verification: `sticky` and `escapeDismisses={false}` independently suppress Escape without changing `sticky`; suppressed Escapes do not fire `onCancel`; the rule is documented and tested; all four playground combinations are present and serving.

## Blockers (if any)

None.
