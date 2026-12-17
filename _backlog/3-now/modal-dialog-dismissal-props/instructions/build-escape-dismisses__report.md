# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-dismissal-props`

**Iteration Id:** `build-escape-dismisses`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                     | Change                                                                                                                                                                                                                                                                                              | Evidence                                                                                                                 |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Add `escapeDismisses`, defaulting to `true`              | Added `escapeDismisses?: boolean` to `ModalContextOptions` with JSDoc noting the `true` default; registered `'escapeDismisses'` in `MODAL_CONTEXT_OPTIONS`. The prop reaches `ModalDialogProps`/`MODAL_DIALOG_PROPS` in both `$COMPOSABLES` and `$STANDARD_UI` by the existing spreads/inheritance. | `types.ts`, `constants.ts`; `npm run ci` passes in all four scoped packages.                                             |
| Opt out of Escape dismissal without changing `sticky`    | `handleCancel` now calls `ev.preventDefault()` when `escapeDismisses === false` or `sticky()` is true; `onCancel` behaviour, `sticky`, `open`, `close`, and `setTargetRef` are unchanged.                                                                                                           | `createModalContext.ts`; 11/11 unit tests pass, including 4 new cases for default `true`, opt-out `false`, and `sticky`. |
| Provide a verification surface for the opt-out behaviour | Added an "Escape dismissal opt-out" demo example with `escapeDismisses={false}`, keeping `tsx-view-target` on `ModalDialog` and the `children={…}` render props; Escape is ignored while Confirm/Cancel close normally.                                                                             | `fetchComponentDocsData.tsx`; demo rebuilt, route `/features/components/ModalDialog#main` serves HTTP 200.               |

Note: explicit duplicate declarations of the prop in `$COMPOSABLES` and `$STANDARD_UI` were intentionally not added — `definePropKeys` throws on duplicate prop keys, and both surfaces already inherit/spread `MODAL_CONTEXT_OPTIONS`, so the requested end state is achieved through propagation.

#### Files changed

- `libs/solid-contexts/src/modals/contexts/Modal/types.ts` — added `escapeDismisses?: boolean` to `ModalContextOptions` with default-value JSDoc.
- `libs/solid-contexts/src/modals/contexts/Modal/constants.ts` — registered `'escapeDismisses'` in `MODAL_CONTEXT_OPTIONS`.
- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.ts` — Escape suppression in `handleCancel`.
- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.test.ts` — four regression tests (default `true`, opt-out `false`, `sticky` interactions).
- `apps/standard-ui-demo/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — "Escape dismissal opt-out" playground example.

### Verification

- `npm ci` — completed successfully from `$PROJECT`.
- `npm run lint:fix` — clean in `$MODAL_CONTEXT` and `$DEMO`; no unintended reformatting.
- `npm run ci` — passed in `$MODAL_CONTEXT` (11/11 tests), `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`.
- Pre-commit hook — full monorepo CI passed (16/16 tasks) on commit.
- Playground route `/features/components/ModalDialog#main` — HTTP 200 from the rebuilt demo preview.
- Commit `d099477e6efc42582dded009d0e70154f3c9e851` created with the exact message `build(modal-dialog): Add escapeDismisses prop.`; not pushed (`NOPUSH` policy).

## Blockers (if any)

None.
