# Instructions: `native-event-controller`

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `native-event-controller`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/native-event-controller__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points (done `native-event-controller`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable       | Resolved Path                                     | Purpose                                 |
| -------------- | ------------------------------------------------- | --------------------------------------- |
| `$WORKSPACE`   | Current working directory                         | Workspace root directory.               |
| `$PROJECT`     | `$WORKSPACE/checkouts/no-comply`                  | Repository root for all code changes.   |
| `$PLAN`        | `$PROJECT/_backlog/3-now/modal-dialog-native-api` | Plan, instructions, and reports.        |
| `$COMPOSABLES` | `$PROJECT/libs/solid-composables`                 | Headless dialog, focus trap, pressable. |
| `$DEMO`        | `$PROJECT/apps/standard-ui-demo`                  | `focusable` and keyboard previews.      |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Remove keyboard and focus workarounds superseded by `showModal()`, make `focusable` opt-in only, align Enter activation with mouse and Space, and keep every change previewable in the playground.

## Mandatory Reading

- Report from `./instructions/instrument-native-dialog-lifecycle__report.md` — Enter/Space evidence.
- Report from `./instructions/native-close-lifecycle__report.md` — native lifecycle evidence.
- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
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

Run `npm run ci` from `$COMPOSABLES` and `$DEMO`; rebuild `$DEMO` and verify the playground route manually.

---

## Changes

- Step 1 / 6 — Remove custom Escape and key propagation handling
- Step 2 / 6 — Remove the stacking data attribute
- Step 3 / 6 — Make focus trap opt-in with `focusable` semantics
- Step 4 / 6 — Fix duplicate `onPress` on Enter
- Step 5 / 6 — Add `focusable` and keyboard previews
- Step 6 / 6 — Commit `native-dialog-controller`

## Steps

### Step `{1 / 6}` — Remove custom Escape and key propagation handling

In `$COMPOSABLES/src/modal/controllers/ModalDialog/createModalDialog.ts`, remove `handleKeyDown`, `stopPropagation`, and the `onKeyDown`/`onKeyUp`/`onKeyPress` entries from `$static`. Native `cancel` and `close` now own Escape. Keep `$root.component: 'dialog'` and keep the ref as a pure element store.

### Step `{2 / 6}` — Remove the stacking data attribute

Remove `data-modal-dialog-is-active` from the same controller. Verify no stylesheet still depends on it; remove the `pointer-events` gate in `$COMPOSABLES/src/modal/mixins/ModalDialog/ModalDialogMixin.module.scss` if present. Browser top layer and inertness now handle stacking.

### Step `{3 / 6}` — Make focus trap opt-in with `focusable` semantics

Introduce an opt-in `trapFocus` prop on `ModalDialogProps` (default `false`). Compose `createFocusTrap` only when opted in. Keep `focusable` meaningful only in that mode: it controls whether the container joins the tab cycle and receives `tabIndex=0`. Add a fallback focus target when the original trigger was unmounted while the dialog was open. Leave native `showModal()` as the default focus manager.

### Step `{4 / 6}` — Fix duplicate `onPress` on Enter

In `$COMPOSABLES/src/action/controllers/Pressable/createPressable.ts`, prevent the native `click` that follows an Enter keydown from calling `onPress` a second time. Prefer calling `preventDefault()` in the `keydown` handler when `onPress` is dispatched; keep `stopImmediatePropagation()`. Verify Space still produces exactly one `onPress`.

### Step `{5 / 6}` — Add `focusable` and keyboard previews

In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, add examples with `trapFocus` off/on and with `focusable` on/off. Keep `tsx-view-target` on `ModalDialog` and `children={…}` handler props. Rebuild and verify Tab/Escape/Enter behaviour in the browser.

### Step `{6 / 6}` — Commit `native-dialog-controller`

---

#### Commit: `native-dialog-controller`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
refactor(modal-dialog): Delegate Escape and focus handling to showModal.

- Remove custom Escape and key propagation handling.
- Make focus trap opt-in with a focus fallback.
- Align Enter activation with mouse and Space.
```

---

## Final Verification

**Instructions:**

- Verify Escape closes a non-sticky dialog exactly once with no custom keydown handler.
- Verify mouse, Space, and Enter each trigger `onPress` exactly once on the demo Open button.
- Verify default dialogs have no custom focus trap and opted-in dialogs honour `focusable`.
- Verify no `data-modal-dialog-is-active` producer remains.
- Verify the `trapFocus` and `focusable` examples render in the playground.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
