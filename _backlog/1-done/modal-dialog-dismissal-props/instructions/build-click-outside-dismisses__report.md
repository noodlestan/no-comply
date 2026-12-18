# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-dismissal-props`

**Iteration Id:** `build-click-outside-dismisses`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                             | Change                                                                                                                                                                                                                                                                                                          | Evidence                                                                                                                       |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Add `clickOutsideDismisses`, defaulting to `true`                                | Added `clickOutsideDismisses?: boolean` to `ModalContextOptions` with JSDoc noting the `true` default; registered `'clickOutsideDismisses'` in `MODAL_CONTEXT_OPTIONS`. The prop reaches `ModalDialogProps`/`MODAL_DIALOG_PROPS` in both `$COMPOSABLES` and `$STANDARD_UI` by the existing spreads/inheritance. | `types.ts`, `constants.ts`; `npm run ci` passes in all four scoped packages.                                                   |
| Let consumers opt out of backdrop-area dismissal                                 | Added `handleClick` on the dialog root: calls `close()` only when `clickOutsideDismisses !== false` and `ev.target === targetEl`, so content clicks are ignored. Listener attached in `onMount` alongside `close`/`cancel` and removed in `onCleanup`.                                                          | `createModalContext.ts`; 14/14 unit tests pass, including 3 new cases for default `true`, opt-out `false`, and content clicks. |
| Provide a verification surface for default, opt-out, and content-click behaviour | Added a "Click-outside dismissal opt-out" example with `clickOutsideDismisses={false}`, keeping `tsx-view-target` on `ModalDialog` and the `children={…}` render props; confirmed via rebuilt playground bundle and route.                                                                                      | `fetchComponentDocsData.tsx`; demo rebuilt, route `/features/components/ModalDialog` serves HTTP 200.                          |

Note: explicit duplicate declarations of the prop in `$COMPOSABLES` and `$STANDARD_UI` were intentionally not added — `definePropKeys` throws on duplicate prop keys, and both surfaces already inherit/spread `MODAL_CONTEXT_OPTIONS`, so the requested end state is achieved through propagation. No `Portal` dependency was introduced.

#### Files changed

- `libs/solid-contexts/src/modals/contexts/Modal/types.ts` — added `clickOutsideDismisses?: boolean` to `ModalContextOptions` with default-value JSDoc.
- `libs/solid-contexts/src/modals/contexts/Modal/constants.ts` — registered `'clickOutsideDismisses'` in `MODAL_CONTEXT_OPTIONS`.
- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.ts` — backdrop-click handler, listener registration and cleanup.
- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.test.ts` — three regression tests (default `true`, opt-out `false`, content clicks) plus click dispatch in the cleanup test.
- `apps/standard-ui-demo/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — "Click-outside dismissal opt-out" playground example.

### Verification

- `npm ci` — completed successfully from `$PROJECT`.
- `npm run ci` — passed with exit 0 in `$MODAL_CONTEXT` (14/14 tests), `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`.
- `npm run build` — demo rebuilt; the new example string is present in `dist/assets/index-Bu3Smm2F.js`.
- Playground route `/features/components/ModalDialog` — HTTP 200 from the rebuilt demo preview.
- Pre-commit hook — full monorepo CI passed (16/16 tasks) on commit.
- Commit `464711cc27ccd39b6988ead9b271eabb3a17571d` created with the exact message `build(modal-dialog): Add clickOutsideDismisses prop.`; not pushed (`NOPUSH` policy).
- Final verification: backdrop clicks close by default; opt-out `false` keeps the dialog open while explicit close still works; clicks on dialog content never dismiss; playground example targets the props table via `tsx-view-target` on `ModalDialog` with `children={…}` render props.

## Blockers (if any)

None.
