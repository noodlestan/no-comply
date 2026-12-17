# Sub-Agent REPORT (#producer)

**Plan:** `modal-dialog-appearance-and-demo`

**Iteration Id:** `fix-demo-harness`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                                        | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Remove obsolete demo controls and migrate legacy dialog call sites to the native lifecycle. | Removed the `Close (immediate)` button and its `closeImmediately` handler from `ModalDialogDemo`; the harness now keeps only `Open`, the event log, and the `onClose`-driven `handleClose`. Reworded the playground `Basic usage` description to drop `Close (immediate)` and describe native-lifecycle reopening via Confirm/Cancel/Escape, retaining `tsx-view-target` and `children={…}` render props. Migrated `QuitAppModalDialog` off the dead `onDiscard` prop and bare `focusable`: it now uses `trapFocus`, drives `props.show` from a native `onClose` callback, and closes via `dialog.context.close()` from Confirm/Cancel. Simplified `AppHomeScreen` to one `QUIT` trigger, with `onCancel` and `onConfirm` both updating the `show` signal. |

#### Files changed

- `$DEMO/src/app/content/examples/ModalDialogDemo/ModalDialogDemo.tsx` — removed the `Close (immediate)` button and `closeImmediately` handler.
- `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — reworded `Basic usage` description; no `Close (immediate)` wording remains.
- `$DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx` — dropped `onDiscard`, switched `focusable` → `trapFocus`, wired native `onClose` to `props.onCancel`, renamed `handleDiscard` → `handleCancel`.
- `$DEMO/src/app/screens/AppHomeScreen/AppHomeScreen.tsx` — single `QUIT` button; `onConfirm` now closes the dialog consistently with `onCancel`.

### Verification

- `npm ci` from `$PROJECT`: PASS (exit 0).
- Grep across `$DEMO`: no `Close (immediate)`, `closeImmediately`, `onDiscard`, `QUIT 1`, `QUIT 2`, or `handleDiscard` references remain.
- `npm run lint:fix` from `$DEMO`: PASS — "All matched files use Prettier code style".
- `npm run ci` from `$DEMO`: PASS (exit 0 — lint, build, test:ci).
- `npm run ci` from `$PROJECT/libs/standard-ui`: PASS (exit 0 — lint, build, test:ci).
- Pre-commit hook ran the monorepo CI (16/16 tasks): PASS.
- Rebuilt `$DEMO` (`npm run build`) and served it via `vite preview` on `127.0.0.1:4175`; headless Chrome (1440x900, CDP on 9224) exercised:
  - `/features/components/ModalDialog#main`: one `Open` button, zero immediate-close buttons; log `closed` → `opening` on Open → `closed` after Confirm; reopened, then closed via Escape; reopened again.
  - `/app`: one `QUIT` button, zero legacy `QUIT 1`/`QUIT 2`; QuitApp dialog opened with "Are you sure you want to quit?" and `tabIndex` set by the trap; closed via Escape, Cancel, and Quit; reopened after each close; console `quit` confirmed `onConfirm`.
  - Screenshots: `/tmp/opencode/fix-demo-harness/01-main-closed.png`, `02-main-open.png`, `03-app-home.png`, `04-quit-open.png`, `05-quit-reopened.png`; raw CDP output at `/tmp/opencode/fix-demo-harness/verify-output.log`.
- Headless Chrome and `vite preview` were terminated before finishing; ports 4175/9224 closed.

### Commit

- `14a510657f45c195cfdbc461a5706eae77d90349` — `fix(modal-dialog): Remove obsolete immediate-close demo control.`
- Policy `NOPUSH`: commit created locally; not pushed, amended, or force-updated. The commit contains only the four source files listed above.
- Unrelated plan/roadmap changes in `_backlog/3-now/` and `_roadmap/3-now/` appeared in the working tree during this run (concurrent activity); left untouched and not committed.

## Blockers (if any)

None.
