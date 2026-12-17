# Instructions: `fix-dialog-sizes-and-dead-css`

**Plan:** `modal-dialog-appearance-and-demo`

**Iteration Id:** `fix-dialog-sizes-and-dead-css`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `./instructions/fix-dialog-sizes-and-dead-css__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points. The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable       | Resolved Path                     | Purpose                   |
| -------------- | --------------------------------- | ------------------------- |
| `$WORKSPACE`   | Current working directory         | Workspace root directory. |
| `$PROJECT`     | `$WORKSPACE/checkouts/no-comply`  | Repository root.          |
| `$COMPOSABLES` | `$PROJECT/libs/solid-composables` | Dialog mixin styles.      |
| `$STANDARD_UI` | `$PROJECT/libs/standard-ui`       | Dialog size styles.       |
| `$DEMO`        | `$PROJECT/apps/standard-ui-demo`  | Playground preview.       |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Correct vertical size limits and remove a transition selector left over from the pre-native lifecycle.

## Mandatory Reading

- Report from `./instructions/fix-aria-region-label__report.md` — prior label state.
- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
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

Run `npm run ci` from `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`; rebuild `$DEMO` and verify the playground route.

---

## Changes

- Step 1 / 4 — Change `max-height` units from `vw` to `vh`
- Step 2 / 4 — Remove the dead closing-transition selector
- Step 3 / 4 — Verify all sizes in the playground
- Step 4 / 4 — Commit `fix-dialog-sizes-and-dead-css`

## Steps

### Step `{1 / 4}` — Change `max-height` units from `vw` to `vh`

In `$STANDARD_UI/src/dialog/components/ModalDialog/ModalDialog.module.scss`, change `max-height: 50vw/75vw/90vw` to `50vh/75vh/90vh` for `size-s`, `size-m`, and `size-l`.

### Step `{2 / 4}` — Remove the dead closing-transition selector

Delete `&[data-modal-dialog-is-closing] { transition: all 1ms; }` from `$COMPOSABLES/src/modal/mixins/ModalDialog/ModalDialogMixin.module.scss`. Confirm no producer of that attribute remains.

### Step `{3 / 4}` — Verify all sizes in the playground

Rebuild `$DEMO`, open the "All sizes" example at `/features/components/ModalDialog#main`, and confirm each dialog respects viewport-height limits with centring and backdrop intact.

### Step `{4 / 4}` — Commit `fix-dialog-sizes-and-dead-css`

---

#### Commit: `fix-dialog-sizes-and-dead-css`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
fix(modal-dialog): Correct size heights and remove dead transition CSS.
```

---

## Final Verification

**Instructions:**

- Verify all three sizes use `vh` for `max-height`.
- Verify no `data-modal-dialog-is-closing` selector or producer remains.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
