# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `portal-contract`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                             | Evidence / outcome                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Decide and expose an opt-in portal contract                      | Added `portal?: boolean` to `ModalDialogProps` and registered `'portal'` in `MODAL_DIALOG_PROPS` in `$STANDARD_UI`; `ModalDialog.tsx` forwards it to `ModalPortal`. Default chosen as `false` after browser testing (no regression): native `showModal()` keeps stacking in the top layer, so portalling is opt-in.                                                                            |
| Keep `useModal()` working in both render modes                   | `ModalPortal` now renders a provider-only host (`ModalContextProvider`) in place by default and wraps the same host in `Portal` only when `portal: true`. `ModalContextProvider` receives `props.context` identically in both branches, so the modal context resolves for dialog children either way. Browser check: Confirm inside the default dialog closed it via `dialog.context.close()`. |
| Portalling protects against accidental outer-`<form>` submission | Added a "Nested form (portal isolation)" playground example in `$DEMO`: a `ModalDialog` rendered inside a `<form>` with its own `type="submit"` button and `portal` enabled. Browser check: clicking the inner submit button produced `innerClicks=1` and `outerSubmits=0` — the outer form was not submitted. `tsx-view-target` and `children={…}` were preserved.                            |
| Ancestor CSS isolation escape hatch                              | Documented in `$STANDARD_UI`: top layer is described as the stacking mechanism and portalling as the escape hatch for ancestor CSS inheritance and outer-form isolation. The contract and the `false` default are recorded in `libs/standard-ui/README.md` and JSDoc on `ModalDialogProps.portal` / `ModalPortalProps.portal`.                                                                 |

**Verification** — `npm ci` at `$PROJECT` succeeded. `npm run ci` passed in `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO` (prettier, eslint, tsc, build, and test:ci all succeeded; test:ci reports no test files, exit 0). `npm run lint:fix` ran on the modified Markdown; prettier reported "All matched files use Prettier code style!" and eslint reported 0 errors (8 pre-existing `solid/reactivity` warnings in `ListInputBox.tsx`, unrelated to these changes). `$DEMO` was rebuilt and the playground route `/features/components/ModalDialog/playground` was driven in headless Chrome via CDP (Node 24 global `WebSocket`): the example list loaded 7 examples including the new one. Default "Basic usage" (`portal` off) rendered a native `<dialog>` in place (nested in the app tree, not a body child) with `open=true` and `:modal`, and closed via the `useModal()` context. The nested-form example (`portal` on) rendered the `<dialog>` inside a `Portal` container that is a direct child of `document.body` and outside the outer `<form>`; its inner submit button did not submit the outer form. The pre-commit `lefthook` pipeline (0-clean → 1-extract → 2-ci) passed 16/16 tasks.

**Commit** — `1bc49fdcce9cdffcf7824d977134842c0ac638aa`: `refactor(modal-dialog): Make portalling opt-in for form and CSS isolation.` Created in `$PROJECT` on `temp/modal-dialog-native-api` with policy `NOPUSH`; not pushed (branch has no upstream). One commit, exact prescribed message. Working tree clean after commit.

#### Files changed

- `libs/standard-ui/src/dialog/components/ModalDialog/types.ts` — added opt-in `portal?: boolean` with JSDoc describing the top-layer default and form/CSS isolation rationale.
- `libs/standard-ui/src/dialog/components/ModalDialog/constants.ts` — registered `'portal'` in `MODAL_DIALOG_PROPS`.
- `libs/standard-ui/src/dialog/components/ModalDialog/ModalDialog.tsx` — forwarded `portal` to `ModalPortal`.
- `libs/solid-composables/src/modal/components/ModalPortal/types.ts` — added `portal?: boolean` to `ModalPortalProps` with JSDoc.
- `libs/solid-composables/src/modal/components/ModalPortal/ModalPortal.tsx` — added a provider-only host that renders `ModalContextProvider` without `Portal` by default; `Portal` wraps the same host when opted in.
- `apps/standard-ui-demo/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — added the "Nested form (portal isolation)" playground example.
- `libs/standard-ui/README.md` — documented the portal contract, the `false` default, top-layer stacking, and portalling as the form/CSS isolation escape hatch.

## Blockers (if any)

None.
