# Instructions: `build-dialog-backdrop`

**Plan:** `modal-dialog-appearance-and-demo`

**Iteration Id:** `build-dialog-backdrop`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `./instructions/build-dialog-backdrop__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points. The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable       | Resolved Path                    | Purpose                   |
| -------------- | -------------------------------- | ------------------------- |
| `$WORKSPACE`   | Current working directory        | Workspace root directory. |
| `$PROJECT`     | `$WORKSPACE/checkouts/no-comply` | Repository root.          |
| `$STANDARD_UI` | `$PROJECT/libs/standard-ui`      | Dialog styles.            |
| `$DEMO`        | `$PROJECT/apps/standard-ui-demo` | Playground preview.       |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Give the native modal dialog a visible backdrop owned by the browser top layer.

## Mandatory Reading

- Report from `./instructions/build-dialog-centering__report.md` — prior style state.
- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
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

Run `npm run ci` from `$STANDARD_UI` and `$DEMO`; rebuild `$DEMO` and verify the playground route.

---

## Changes

- Step 1 / 3 — Add a `::backdrop` rule
- Step 2 / 3 — Verify the backdrop in the playground with a screenshot
- Step 3 / 3 — Commit `build-dialog-backdrop`

## Steps

### Step `{1 / 3}` — Add a `::backdrop` rule

In `$STANDARD_UI/src/dialog/components/ModalDialog/ModalDialog.module.scss`, add a `&::backdrop` rule under `.ModalDialog` with a dimming background. Do not use an overlay element.

### Step `{2 / 3}` — Verify the backdrop in the playground with a screenshot

Rebuild `$DEMO`, open an example at `/features/components/ModalDialog#main`, and capture a screenshot showing the page dimmed behind the open dialog.

### Step `{3 / 3}` — Commit `build-dialog-backdrop`

---

#### Commit: `build-dialog-backdrop`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
build(modal-dialog): Style the native dialog backdrop.
```

---

## Final Verification

**Instructions:**

- Verify the backdrop appears only while the dialog is open.
- Verify no overlay `<div>` was added.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
