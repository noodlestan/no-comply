# Sub-Agent REPORT (worker)

**Plan:** `click-outside-boundary`

**Iteration Id:** `diagnose-click-boundary`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                                                                                                                     | Evidence / Result                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verify browser click events on backdrop, empty dialog surface, and dialog content can be distinguished by comparing click coordinates with the dialog bounding rectangle | Confirmed in Chrome 159 headless at route `/features/components/ModalDialog/playground`, "Basic usage" example. Dialog rect: `x=320, y=189.25, width=640, height=378.5`. Empty-surface click `(640, 480)` targeted `DIALOG` with coordinates inside the rect; backdrop click `(100, 500)` targeted `DIALOG` with coordinates outside the rect; content click `(640, 213)` targeted `H2` (a child), not the dialog root. The geometry check separates backdrop from empty-surface clicks. |
| Diagnostic work only; no implementation changes or commits                                                                                                               | No tracked source files changed; no commit created. Temporary CDP click-probe listener was removed before reporting.                                                                                                                                                                                                                                                                                                                                                                     |

#### Files changed

None — diagnostic only. No tracked files were created, modified, or deleted.

**Diagnostic evidence**

- Browser: Google Chrome 159.0.8154.107, headless (`--headless=new`), viewport `1280x900`.
- Route: `http://127.0.0.1:3000/features/components/ModalDialog/playground`, example "Basic usage" (short content; content block height `144px`, dialog height `378.5px`, leaving `~234px` of empty dialog surface).
- Dialog `getBoundingClientRect()`: `{ x: 320, y: 189.25, width: 640, height: 378.5, right: 960, bottom: 567.75 }`.
- Empty-surface click at `(640, 480)`: `event.target = DIALOG`, `isDialog = true`, inside rect. Current handler closed the dialog (dialog removed from DOM), confirming the target-only boundary bug.
- Content click at `(640, 213)`: `event.target = H2` ("Modal dialog"), `isDialog = false`, dialog stayed open.
- Backdrop click at `(100, 500)`: `event.target = DIALOG`, `isDialog = true`, outside rect (`x < 320`). Dialog closed, as intended for a backdrop click.
- Conclusion: backdrop and empty-surface clicks both target the dialog element, so `ev.target === targetEl` cannot distinguish them; coordinates relative to `getBoundingClientRect()` do. A child-content click targets a descendant.
- Caveat: evidence is from Chromium's native `<dialog>` implementation; other engines may report different backdrop hit-target/coordinate details, but the bounding-rectangle separation remains valid for the browser under test.
- Verification: `npm run ci` passed in `libs/solid-contexts` (15 tests), `libs/standard-ui`, and `apps/standard-ui-demo`.

## Blockers (if any)

None.
