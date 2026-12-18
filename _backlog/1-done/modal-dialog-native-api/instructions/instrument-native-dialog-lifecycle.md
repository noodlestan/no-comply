# Instructions: `instrument-native-dialog-lifecycle`

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `instrument-native-dialog-lifecycle`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/instrument-native-dialog-lifecycle__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points (done `instrument-native-dialog-lifecycle`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable         | Resolved Path                                     | Purpose                               |
| ---------------- | ------------------------------------------------- | ------------------------------------- |
| `$WORKSPACE`     | Current working directory                         | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                  | Repository root for all code changes. |
| `$PLAN`          | `$PROJECT/_backlog/3-now/modal-dialog-native-api` | Plan, instructions, and reports.      |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                    | Modal context instrumentation.        |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables`                 | Pressable activation diagnosis.       |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                  | Playground lifecycle log preview.     |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Capture the exact native event order for open, close, cancel, and keyboard activation so later iterations change semantics against evidence, not guesses. Make the captured log visible in the playground before any library behaviour changes.

## Mandatory Reading

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$MODAL_CONTEXT/_guide.md` (Verifying Step, Verifying Completion)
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

Run `npm run ci` from `$MODAL_CONTEXT`, `$COMPOSABLES`, and `$DEMO`; rebuild `$DEMO` and verify the playground route manually.

---

## Changes

- Step 1 / 5 — Instrument `showModal()` and `close()` lifecycle
- Step 2 / 5 — Instrument native `close`/`cancel` events
- Step 3 / 5 — Diagnose Enter vs Space activation
- Step 4 / 5 — Add previewable lifecycle log to the playground
- Step 5 / 5 — Capture evidence and remove instrumentation

## Steps

### Step `{1 / 5}` — Instrument `showModal()` and `close()` lifecycle

Add temporary `console.info` logging in `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts` at: `onMount` before `showModal()`, `showModal()` success, `close()` entry, and promise resolution. Include the modal `id`, `isConnected`, and `open` state. Dispatch a `CustomEvent('modal-dialog-lifecycle', { detail })` on `window` at each point so the demo can render the events on screen.

### Step `{2 / 5}` — Instrument native `close`/`cancel` events

In the same file, add temporary listeners for `close` and `cancel` on `targetEl` and log/dispatch their order relative to `close()`. Register and remove them alongside the existing animation listeners in `onCleanup`.

### Step `{3 / 5}` — Diagnose Enter vs Space activation

In `$COMPOSABLES/src/action/controllers/Pressable/createPressable.ts:31-39`, confirm whether `onKeyDown` calls `onPress` for both `Enter` and `Space` while a native `<button>` also fires `click` on `Enter`. Record the finding in the report; do not change behaviour in this iteration.

### Step `{4 / 5}` — Add previewable lifecycle log to the playground

Add a temporary `LifecycleLog` component under `$DEMO/src/app/content/examples/LifecycleLog/`, export it from `$DEMO/src/app/content/examples/index.ts`, add it to `STATIC_SCOPE` in `$DEMO/src/app/controllers/RenderExample/constants.ts`, and add a `ModalDialog` example in `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` that renders the log beside a `ModalDialogDemo` instance. Keep `tsx-view-target` on `ModalDialog` and use `children={…}` for its render prop.

### Step `{5 / 5}` — Capture evidence and remove instrumentation

Rebuild `$DEMO`, open `/features/components/ModalDialog#main`, and exercise mouse, Space, Enter, Confirm, Cancel, and ESC. Save a screenshot showing the on-screen log and record the event order in the report. Remove all temporary instrumentation and the `LifecycleLog` example afterwards; keep the working tree clean. There is no commit in this diagnostic iteration.

---

## Final Verification

**Instructions:**

- Verify the event order for all six interactions is recorded in `./instructions/instrument-native-dialog-lifecycle__report.md`.
- Verify the `createPressable` Enter/Space hypothesis is confirmed or disproved with code references.
- Verify temporary instrumentation and the `LifecycleLog` example are removed.
- Verify `npm run ci` passes in `$MODAL_CONTEXT`, `$COMPOSABLES`, and `$DEMO`.
- Verify no commits were created in this iteration.
- Report according to the "How to Report Back to the Delegator" instructions.
