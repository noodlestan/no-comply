# Sub-Agent REPORT (worker)

**Plan:** `modal-dialog-demo-corrections`

**Iteration Id:** `correct-demo-examples`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                              | Change                                                                                                                                                                                                                                                                                                        |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A small set of concrete use cases | Removed the regression-only "Click boundary (short content)" example; nine use cases remain.                                                                                                                                                                                                                  |
| Visual props first                | Moved "All sizes" to the top of the `ModalDialog` example list.                                                                                                                                                                                                                                               |
| One modal instance per example    | Reduced "Native focus (trapFocus off)" and "Opt-in focus trap" to one dialog each; moved variant explanations into their descriptions. "All sizes" remains the only multi-instance example.                                                                                                                   |
| Accurate native-dialog prose      | Corrected "Sticky" to name the ignored first Escape press, native `cancel` allowing a later press to close, and Confirm/Cancel as explicit dismissals; expanded "Native focus" with `showModal()` containment, focus restoration, the browser-chrome caveat, and `focusable` being inert without `trapFocus`. |
| Visible focus-trap demonstration  | Rebuilt "Opt-in focus trap" as one dialog with two text inputs and two side-by-side buttons; kept `tsx-view-target` on `ModalDialog` and `children={…}` render props.                                                                                                                                         |

#### Files changed

| File                                                                                                                            | Description                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/standard-ui-demo/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` | Reordered `ModalDialog` examples, removed the click-boundary regression example, reduced two multi-instance examples to one, and corrected focus/sticky descriptions and controls. |

### Verification

| Acceptance point                                      | Evidence                                                                                                                                                                                                                                                                                                              |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Setup                                                 | `npm ci` from `$PROJECT` succeeded (769 packages installed).                                                                                                                                                                                                                                                          |
| CI                                                    | `npm run ci` from `$DEMO` passed: Prettier, ESLint, `tsc --noEmit`, Vite build, Vitest coverage. The pre-commit hook also ran the full monorepo `clean`/`extract`/`ci`: 16/16 tasks successful.                                                                                                                       |
| Rebuild                                               | `$DEMO` rebuilt by `npm run ci` (`vite build`, 3052 modules) and served with `vite preview` at `http://127.0.0.1:4173`.                                                                                                                                                                                               |
| Routes checked                                        | `/features/components/ModalDialog#main` and `/features/components/ModalDialog/playground` opened in headless Chrome over CDP.                                                                                                                                                                                         |
| No click-boundary example                             | Playground selector lists exactly: All sizes, Basic usage, Nested form (portal isolation), Native focus (trapFocus off), Opt-in focus trap, Sticky, Escape dismissal opt-out, Click-outside dismissal opt-out, onOpenChange. No "Click boundary (short content)".                                                     |
| Sizes listed first                                    | Docs `#main` renders H3 "All sizes" as the first example; "All sizes" is the first playground selector option.                                                                                                                                                                                                        |
| One modal instance per example                        | "All sizes" shows 3 Open triggers and prop targets `ModalDialog:1`/`:2`/`:3`; each of the other eight examples shows exactly one Open trigger and no multi-target select.                                                                                                                                             |
| Sticky prose                                          | Rendered description: "The first Escape press is ignored. Native cancel semantics can let a later press close the dialog; Confirm and Cancel are the explicit dismissals."                                                                                                                                            |
| Native focus prose                                    | Rendered description states native containment and focus restoration, the browser-chrome caveat, `trapFocus` off and `focusable` inert without it; one instance only.                                                                                                                                                 |
| Tab cycles four trap controls and stays inside dialog | Opened dialog contained two inputs (`First field`, `Second field`) and two side-by-side buttons (`Confirm`, `Cancel`). Six Tab presses produced: Second field → Confirm → Cancel → First field → Second field → Confirm; every `document.activeElement` was `IN_DIALOG`, none reached page content behind the dialog. |
| Focus returns to trigger after close                  | With real CDP mouse clicks on the Open trigger and then Confirm, `document.activeElement` returned to the "Open" button for both "Opt-in focus trap" and "Native focus (trapFocus off)".                                                                                                                              |
| Scope and commit policy                               | Only the demo registry file changed; no library, plan, or instruction files modified. One local commit created; nothing pushed.                                                                                                                                                                                       |

### Screenshots

All screenshots captured in `/tmp/opencode/shots`:

- `main.png` — docs route with "All sizes" first.
- `playground.png` — playground initial state.
- `example-all-sizes.png`, `example-sticky.png`, `example-native-focus-trapfocus-off-.png`, `example-opt-in-focus-trap.png` — per-example prose and previews.
- `focus-trap-dialog.png` — open trap dialog with two inputs and two side-by-side buttons.
- `focus-trap-closed.png`, `focus-trap-realclick-closed.png` — focus returned to the Open trigger after close.
- `native-focus-dialog.png`, `native-focus-realclick.png` — native-focus dialog and restored trigger focus.

### Commit

- Message: `fix(modal-dialog-demo): Correct focus and sticky examples.`
- Hash: `a5eb265b347937520ef7ab5850198735d313c32c`
- Policy: `NOPUSH` — committed locally; not pushed, amended, or forced.
- Final git status: clean on `temp/dialog-corrective`; no tracked or untracked changes in `$PROJECT`.

## Blockers (if any)

None.
