# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-appearance-and-demo`

**Iteration Id:** `fix-dialog-sizes-and-dead-css`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                    | Evidence                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Correct vertical size limits by using viewport-height units.            | Changed `max-height` for `size-s`, `size-m`, and `size-l` from `50vw/75vw/90vw` to `50vh/75vh/90vh` in `ModalDialog.module.scss`. Headless Chrome on the "All sizes" example computed 450px / 675px / 810px at 1440x900 and 300px / 450px / 540px at 1440x600 — exactly 50/75/90vh, confirming limits track viewport height rather than width. |
| Remove the transition selector left over from the pre-native lifecycle. | Deleted `&[data-modal-dialog-is-closing] { transition: all 1ms; }` from `ModalDialogMixin.module.scss`. A source grep confirmed no producer of `data-modal-dialog-is-closing` remains; at runtime no element carried the attribute.                                                                                                            |

#### Files changed

- `$STANDARD_UI/src/dialog/components/ModalDialog/ModalDialog.module.scss` — `max-height` now uses `vh` for all three sizes (`50vh`, `75vh`, `90vh`).
- `$COMPOSABLES/src/modal/mixins/ModalDialog/ModalDialogMixin.module.scss` — removed the dead `&[data-modal-dialog-is-closing]` transition rule.

### Verification

- `npm ci` from `$PROJECT`: PASS (exit 0).
- `npm run ci` from `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`: PASS (exit 0 each).
- `$DEMO` rebuild: PASS; the rebuilt playground was served with `vite preview` and the "All sizes" example was exercised at `/features/components/ModalDialog/playground` (the `#main` route renders only `Basic usage`).
- Headless Chrome (1440x900, CDP), "All sizes": Small `max-height: 450px` / `min-height: 270px`, Medium `675px / 450px`, Large `810px / 675px`; each dialog centred with equal top/bottom margins (315/315, 225/225, 112.5/112.5px) and `::backdrop` background `rgba(0, 0, 0, 0.5)` intact.
- Re-measured at 1440x600: `max-height` became 300px / 450px / 540px, proving the limits scale with viewport height, not width.
- No `[data-modal-dialog-is-closing]` selector or producer remains in source or at runtime.
- Pre-commit hook ran the monorepo CI (16 tasks): PASS.
- Headless Chrome and the preview server were terminated before finishing; the verification script emitted all measurements before being stopped during cleanup.

### Commit

- `3ac36a3a4848ddce40bc3429a1e98756e26060df` — `fix(modal-dialog): Correct size heights and remove dead transition CSS.`
- Policy `NOPUSH`: commit created locally; not pushed, amended, or force-updated. Working tree clean.

## Blockers (if any)

None.
