# Instructions: `native-close-lifecycle`

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `native-close-lifecycle`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/native-close-lifecycle__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points (done `native-close-lifecycle`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable         | Resolved Path                                     | Purpose                                  |
| ---------------- | ------------------------------------------------- | ---------------------------------------- |
| `$WORKSPACE`     | Current working directory                         | Workspace root directory.                |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                  | Repository root for all code changes.    |
| `$PLAN`          | `$PROJECT/_backlog/3-now/modal-dialog-native-api` | Plan, instructions, and reports.         |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                    | Modal close lifecycle changes.           |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                       | `ModalDialog` prop adoption.             |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                  | Harness state sync and `sticky` preview. |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Make native `close` and `cancel` events authoritative for modal state, remove the unresolved animation promise, delete the modal stack service and provider outright, give `sticky` a real native meaning, and let the playground demo reopen without `Close (immediate)`.

## Mandatory Reading

- Report from `./instructions/instrument-native-dialog-lifecycle__report.md` — event order evidence.
- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$MODAL_CONTEXT/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — Commit message conventions.

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from the package being changed.

### Operating Instructions: Verifying Completion

Run `npm run ci` from `$MODAL_CONTEXT`, `$STANDARD_UI`, and `$DEMO`; rebuild `$DEMO` and verify the playground route manually.

---

## Changes

- Step 1 / 6 — Resolve `close()` from the native `close` event
- Step 2 / 6 — Add `open()` and state-sync callbacks
- Step 3 / 6 — Delete the modal stack service and provider
- Step 4 / 6 — Implement `sticky` Escape resistance
- Step 5 / 6 — Sync the demo harness and add previews
- Step 6 / 6 — Commit `native-close-events`

## Steps

### Step `{1 / 6}` — Resolve `close()` from the native `close` event

In `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`, replace the `animationend`/`animationcancel` promise with a listener for the native `close` event. `close()` should call `targetEl.close()` and return a promise resolved by that event. Remove the now-dead `handleAnimationEnd`, `resolvePromise`, and associated listeners. Keep `setTargetRef` as a pure ref store and keep `showModal()` in `onMount`.

### Step `{2 / 6}` — Add `open()` and state-sync callbacks

Add an `open()` method that calls `showModal()` only when the element is connected and not already open. Add `onClose` and `onCancel` callbacks to `ModalContextOptions`, and an `onOpenChange` callback driven from native `close`/`cancel`/`showModal` transitions. Update `$MODAL_CONTEXT/src/modals/contexts/Modal/types.ts` and the shared prop-key constants accordingly.

### Step `{3 / 6}` — Delete the modal stack service and provider

Delete `$MODAL_CONTEXT/src/modals/services/Modals/` and `$MODAL_CONTEXT/src/modals/providers/Modals/` outright, including `ModalsService`, `ModalsServiceAPI`, `ModalsProvider`, `useModals`, `ModalsCTX`, and their index files. Remove `addModal`/`removeModal`/`getModalIndex`/`isModalActive` usage from `createModalContext`, and remove `index()` and `isActive()` from `ModalContext` and its types. Update `$MODAL_CONTEXT/src/modals/index.ts` and `$MODAL_CONTEXT/src/index.ts` so no deleted module is exported. Remove `createModalsService`/`ModalsProvider` from `$DEMO/src/providers/AppServices/AppServicesProvider.tsx` and update `$PROJECT/reference/packages.md` to drop "modal stack". Verify no `useModals`, `ModalsProvider`, or `createModalsService` reference remains in `$PROJECT`.

### Step `{4 / 6}` — Implement `sticky` Escape resistance

Give `sticky` one precise meaning: a sticky dialog ignores Escape. In the `cancel` event handler, call `preventDefault()` when `sticky()` is true. Remove the `sticky()` accessor only if no type or consumer needs it; otherwise keep it as the source of truth. Do not implement stacking semantics.

### Step `{5 / 6}` — Sync the demo harness and add previews

In `$DEMO/src/app/content/examples/ModalDialogDemo/ModalDialogDemo.tsx`, set `show` from `onClose` so the dialog unmounts and can reopen; keep `Open` and `Close (immediate)` controls. In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, add an example for `sticky` and one for `onOpenChange`, keeping `tsx-view-target` on `ModalDialog` and `children={…}` handler props. Rebuild and verify Confirm, Cancel, ESC, and reopen in the browser.

### Step `{6 / 6}` — Commit `native-close-events`

---

#### Commit: `native-close-events`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
fix(modal-dialog): Drive modal close state from native dialog events.

- Resolve `close()` from `close`, not `animationend`.
- Add `open()` and `onClose`/`onCancel` state sync.
- Delete the modal stack service and provider and implement `sticky` Escape resistance.
```

---

## Final Verification

**Instructions:**

- Verify `close()` resolves on Confirm, Cancel, and ESC, and that the demo harness state returns to closed.
- Verify reopen works without pressing `Close (immediate)`.
- Verify `sticky` blocks Escape but still allows explicit close.
- Verify no `useModals`, `ModalsProvider`, or `createModalsService` reference remains in `$PROJECT` and a dialog mounts without a provider.
- Verify the `sticky` and `onOpenChange` examples render in the playground with correct props-table targeting.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
