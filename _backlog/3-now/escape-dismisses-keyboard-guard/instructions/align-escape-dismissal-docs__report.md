# Sub-Agent REPORT (#producer)

**Plan:** `escape-dismisses-keyboard-guard`

**Iteration Id:** `align-escape-dismissal-docs`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                            | Change                                                                                                                                                                                                                                                                                      | Evidence                                                                                                                                                                       |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Document the distinct contracts: `sticky` suppresses a native close request     | Rewrote JSDoc for `sticky` in both `$MODAL_CONTEXT` and `$STANDARD_UI` types and the README dismissal section: `sticky` calls `preventDefault()` on the current native `cancel` and remains unchanged.                                                                                      | `Modal/types.ts`, `ModalDialog/types.ts`, `README.md`; no text describes `sticky` as equivalent to `escapeDismisses={false}`.                                                  |
| `escapeDismisses={false}` blocks the Escape key before native `cancel`          | Documented the keyboard-boundary guard (`keydown` → `preventDefault()` + `stopImmediatePropagation()`), so repeated Escape never generates a `cancel` and cannot close the dialog regardless of user activation.                                                                            | Same three files explicitly contrast key-level blocking with native one-request suppression.                                                                                   |
| `onCancel` tied to unsuppressed native cancellation; explicit `close()` remains | Clarified `onCancel` fires only for an unsuppressed `cancel`: silent for `sticky` suppression and for the blocked Escape key; explicit `close()` available for both opt-outs.                                                                                                               | `onCancel` JSDoc in both type files and README; context tests assert `onCancel` is not called for suppressed/keydown-blocked paths and is called for an unsuppressed `cancel`. |
| Keep combined-prop tests consistent with the preceding keydown guard            | The `escapeDismisses` and combined-flag context tests were aligned with the guard in iteration 1 (continuous CI); this iteration strengthened the both-flags test with two native `cancel` dispatches to assert persistent sticky suppression, no `onCancel`, and a working explicit close. | `createModalContext.test.ts` — 16/16 tests pass.                                                                                                                               |

#### Files changed

- `libs/solid-contexts/src/modals/contexts/Modal/types.ts` — JSDoc for `sticky`, `escapeDismisses`, and `onCancel` corrected to the two distinct behaviours.
- `libs/standard-ui/src/dialog/components/ModalDialog/types.ts` — public prop JSDoc corrected likewise.
- `libs/standard-ui/README.md` — "Dismissal props" rewritten: key-level blocking vs. native one-request suppression; `onCancel` rule and explicit `close()`.
- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.test.ts` — combined-props test now dispatches two native `cancel` events, asserting both are suppressed with no `onCancel`/close.

### Verification

- `npm run lint:fix` in `libs/standard-ui` — clean (only pre-existing `solid/reactivity` warnings in `ListInputBox.tsx`; no errors).
- `npm run ci` in `libs/solid-contexts` — passed (lint, build, 16/16 tests).
- `npm run ci` in `libs/standard-ui` — passed (lint, build, no test files).
- Pre-commit root `npm run ci` (lefthook) — passed across all 16 tasks after report formatting.
- Final checks: README and both type files distinguish native one-request suppression from keyboard-level blocking; `onCancel` docs and tests agree.
- Commit follows NOPUSH policy; not pushed, not amended, not forced.

### Commit

- `align-escape-dismissal-docs` — `a78f674` — `fix(modal-dialog): Distinguish sticky from escapeDismisses semantics.` — NOPUSH (not pushed).

## Blockers (if any)

None.
