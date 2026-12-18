# Instructions: `fix-demo-harness`

**Plan:** `modal-dialog-appearance-and-demo`

**Iteration Id:** `fix-demo-harness`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `./instructions/fix-demo-harness__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points. The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable     | Resolved Path                    | Purpose                      |
| ------------ | -------------------------------- | ---------------------------- |
| `$WORKSPACE` | Current working directory        | Workspace root directory.    |
| `$PROJECT`   | `$WORKSPACE/checkouts/no-comply` | Repository root.             |
| `$DEMO`      | `$PROJECT/apps/standard-ui-demo` | Demo call sites and harness. |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Remove obsolete demo controls and migrate legacy dialog call sites to the native lifecycle.

## Mandatory Reading

- Report from `./instructions/fix-dialog-sizes-and-dead-css__report.md` — prior style state.
- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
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

Run `npm run ci` from `$DEMO`; rebuild `$DEMO` and verify the playground route and the app home screen.

---

## Changes

- Step 1 / 6 — Remove `Close (immediate)` from the harness
- Step 2 / 6 — Update playground example descriptions
- Step 3 / 6 — Migrate `QuitAppDialog` off legacy props and gating
- Step 4 / 6 — Simplify the QUIT buttons in `AppHomeScreen`
- Step 5 / 6 — Verify browser behaviour with screenshots
- Step 6 / 6 — Commit `fix-demo-harness`

## Steps

### Step `{1 / 6}` — Remove `Close (immediate)` from the harness

In `$DEMO/src/app/content/examples/ModalDialogDemo/ModalDialogDemo.tsx`, remove the `Close (immediate)` button and its `closeImmediately` function. Keep `Open`, the event log, and the `onClose`-driven `handleClose`.

### Step `{2 / 6}` — Update playground example descriptions

In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, remove wording that presents `Close (immediate)` as a required step. Keep `tsx-view-target` on `ModalDialog` and `children={…}` render props.

### Step `{3 / 6}` — Migrate `QuitAppDialog` off legacy props and gating

In `$DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx`, remove the dead `onDiscard` prop. Drive `props.show` from a native `onClose` callback, call `dialog.context.close()` from Confirm/Cancel, and use `trapFocus` instead of bare `focusable` if the trap is intended. An `onCancel` callback may be used if the component still needs one, but `onDiscard` must not remain.

### Step `{4 / 6}` — Simplify the QUIT buttons in `AppHomeScreen`

In `$DEMO/src/app/screens/AppHomeScreen/AppHomeScreen.tsx`, keep one clear trigger for the quit dialog and ensure `onCancel` and `onConfirm` update the `show` signal consistently. Remove duplicate buttons if they add no coverage.

### Step `{5 / 6}` — Verify browser behaviour with screenshots

Rebuild `$DEMO`; verify `/features/components/ModalDialog#main` and the app home screen. Confirm QuitApp opens, closes via ESC and buttons, and reopens. Capture screenshots for the report.

### Step `{6 / 6}` — Commit `fix-demo-harness`

---

#### Commit: `fix-demo-harness`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
fix(modal-dialog): Remove obsolete immediate-close demo control.
```

---

## Final Verification

**Instructions:**

- Verify no `Close (immediate)` control remains.
- Verify no `onDiscard` references remain in `$DEMO`.
- Verify QuitApp reopens after ESC and after explicit close.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
