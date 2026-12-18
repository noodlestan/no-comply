# Sub-Agent REPORT (worker)

**Plan:** `click-outside-boundary`

**Iteration Id:** `add-boundary-regression-tests`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                          | Evidence / Result                                                                                                                                                                                                                      |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add deterministic regression coverage for the boundary        | `createDialogFixture` provides a fixed rect (`left/top 100`, `right 500`, `bottom 400`), and `dispatchClick(target, clientX, clientY)` sets explicit event coordinates. Tests no longer depend on jsdom's zero-sized default geometry. |
| Empty-surface click does not dismiss                          | New test dispatches a click on the dialog at `(300, 200)` — inside the rect — and asserts `close()` was not called, the dialog stayed open, and `onClose` did not fire.                                                                |
| Backdrop click dismisses by default                           | Existing test now dispatches `(50, 50)` — outside the rect — and still asserts one `close()`, dialog closed, one `onClose`.                                                                                                            |
| Child-content click does not dismiss                          | Existing test now dispatches `(300, 200)` on an appended `div`; close/open/onClose assertions unchanged.                                                                                                                               |
| Opt-out blocks backdrop dismissal, explicit close still works | Existing `clickOutsideDismisses: false` test dispatches `(50, 50)` outside the rect; it still asserts no close and then verifies `context.close()` closes and fires `onClose`.                                                         |
| Retain lifecycle and listener-cleanup assertions              | All 13 pre-existing lifecycle, Escape, cleanup, and state tests remain unchanged and pass.                                                                                                                                             |

#### Files changed

- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.test.ts` — deterministic dialog rect fixture; coordinate-aware `dispatchClick`; new empty-surface regression test; explicit inside/outside coordinates added to backdrop, child, and opt-out cases.

## Blockers (if any)

None.

**Verification**

- `npm run ci` in `libs/solid-contexts` — passed (16 tests, up from 15; lint, build, coverage).
- `npm run ci` in `libs/standard-ui` — passed.
- `npm run ci` in `apps/standard-ui-demo` — passed.
- Pre-commit root `npm run ci` (lefthook) — passed across all 9 packages.

**Commit**

- `add-boundary-regression-tests` — `f2c6280aea6343f7893c18ab72943339ac191ad6` — `fix(modal-dialog): Cover empty-surface click boundary.` — NOPUSH (not pushed; no amend or force).
