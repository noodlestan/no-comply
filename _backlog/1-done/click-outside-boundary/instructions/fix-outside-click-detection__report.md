# Sub-Agent REPORT (worker)

**Plan:** `click-outside-boundary`

**Iteration Id:** `fix-outside-click-detection`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                               | Evidence / Result                                                                                                                                                                                                                                             |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Make `clickOutsideDismisses` dismiss only true backdrop clicks                     | `handleClick` now compares `clientX`/`clientY` with `targetEl.getBoundingClientRect()` when the target is the dialog; it calls `close()` only when the point is outside the rectangle. Empty-surface and content clicks inside the rectangle are ignored.     |
| Keep `clickOutsideDismisses={false}` as a full opt-out and preserve explicit close | The opt-out guard is unchanged and still short-circuits all outside dismissal; `close()`, listener registration in `onMount`, and cleanup in `onCleanup` are untouched. All 15 `solid-contexts` tests pass, including the opt-out and explicit-close cases.   |
| Document the precise outside-click boundary publicly                               | `libs/standard-ui/README.md` now defines an outside click as one whose coordinates fall outside the dialog's bounding rectangle, states that native backdrop clicks target the `<dialog>` but land outside it, and that surface/content clicks never dismiss. |
| Verify in browser                                                                  | Chrome 159 headless on `/features/components/ModalDialog/playground`: empty-surface click `(640, 480)` left the dialog open; backdrop click `(100, 500)` closed it.                                                                                           |

#### Files changed

- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.ts` — replaced the target-only proxy with a bounding-rectangle boundary; added a short explanatory comment.
- `libs/standard-ui/README.md` — documented the precise outside-click boundary and opt-out semantics.
- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.test.ts` — gave the dialog fixture a deterministic `getBoundingClientRect()` so the existing backdrop-click test no longer depends on jsdom's zero-sized default geometry. This was required for `npm run ci` to pass with the new boundary; iteration `add-boundary-regression-tests` extends this fixture with explicit click coordinates and the remaining cases.

No wrapper or public render-prop API change; no presentation support was required.

## Blockers (if any)

None.

**Verification**

- `npm run ci` in `libs/solid-contexts` — passed (15 tests; lint, build, coverage).
- `npm run ci` in `libs/standard-ui` — passed (lint, build, test).
- Pre-commit root `npm run ci` (lefthook: `clean`, `extract`, `ci`) — passed across all 9 packages.
- Browser: empty-surface click kept dialog open; backdrop click closed it.

**Commit**

- `fix-outside-click-detection` — `db8d437cff43f798a71bb741ecaea3c32705b2ce` — `fix(modal-dialog): Distinguish backdrop clicks from dialog surface clicks.` — NOPUSH (not pushed; no amend or force).
