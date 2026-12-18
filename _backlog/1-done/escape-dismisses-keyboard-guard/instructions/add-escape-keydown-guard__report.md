# Sub-Agent REPORT (#producer)

**Plan:** `escape-dismisses-keyboard-guard`

**Iteration Id:** `add-escape-keydown-guard`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                       | Change                                                                                                                                                                                                                     | Evidence                                                                                                                                                                                             |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Block `Escape` at the keyboard boundary when `escapeDismisses={false}`     | Added a conditional `onKeyDown` to the headless `$root` via `computedProps`; for `Escape` it calls `preventDefault()` and `stopImmediatePropagation()` so no native `cancel` is produced. Composed it into `combineProps`. | `createModalDialog.ts`; `createModalDialog.test.ts` asserts two successive Escape keydowns are each prevented, no `cancel` event is generated, `onCancel` is not reached, and the dialog stays open. |
| Keep `sticky`'s existing native one-request suppression unchanged          | `escapeDismissalSuppressed()` now depends only on `sticky()`; `escapeDismisses` no longer participates in native `cancel` suppression. `handleCancel()` still calls `preventDefault()` and skips `onCancel` for sticky.    | `createModalContext.ts`; context tests retain and pass the sticky suppression cases, including both opt-outs set together.                                                                           |
| Preserve explicit `close()` and avoid unrelated key handling / focus traps | The guard only acts on `Escape`; non-Escape keys are untouched, no focus trap was added, and `context.close()` is unchanged.                                                                                               | `createModalDialog.test.ts` covers non-Escape key pass-through, default `escapeDismisses`, focus fallback `tabIndex`, and explicit close after repeated Escape.                                      |

#### Files changed

- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.ts` — `escapeDismissalSuppressed()` now checks only `sticky()`; comment updated to reflect the keyboard-boundary guard.
- `libs/solid-contexts/src/modals/contexts/Modal/createModalContext.test.ts` — updated `escapeDismisses` cases to the new native-`cancel` contract; retained sticky suppression cases and explicit-close assertions.
- `libs/solid-composables/src/modal/controllers/ModalDialog/createModalDialog.ts` — added conditional `onKeyDown` guard to the composed `$root` and included it in `combineProps`.
- `libs/solid-composables/src/modal/controllers/ModalDialog/createModalDialog.test.ts` — new focused suite for repeated Escape, default/opt-out keys, non-Escape pass-through, focus fallback, and explicit close.

### Verification

- `npm run ci` in `libs/solid-contexts` — passed (lint, build, 16/16 tests; coverage 98.33% statements / 93.1% branches / 100% functions).
- `npm run ci` in `libs/solid-composables` — passed (lint, build, 4/4 tests; coverage 100% statements / branches / functions / lines).
- Pre-commit root `npm run ci` (lefthook) — passed across all 16 tasks.
- Final checks: repeated Escape is prevented before native `cancel` and does not close the dialog; sticky still suppresses native cancellation and explicit close works; no focus trap or unrelated key handling added.
- Commit follows NOPUSH policy; not pushed, not amended, not forced.

### Commit

- `add-escape-keydown-guard` — `18ef665` — `fix(modal-dialog): Block Escape key when escapeDismisses is false.` — NOPUSH (not pushed).

## Blockers (if any)

None.
