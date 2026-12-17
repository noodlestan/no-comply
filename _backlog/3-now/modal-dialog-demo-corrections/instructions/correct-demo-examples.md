# Instructions: `correct-demo-examples`

**Plan:** `modal-dialog-demo-corrections`

**Iteration Id:** `correct-demo-examples`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `./instructions/correct-demo-examples__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points. The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable     | Resolved Path                                           | Purpose                     |
| ------------ | ------------------------------------------------------- | --------------------------- |
| `$WORKSPACE` | Current working directory                               | Workspace root directory.   |
| `$PROJECT`   | `$WORKSPACE/checkouts/no-comply`                        | Repository root.            |
| `$DEMO`      | `$PROJECT/apps/standard-ui-demo`                        | Demo app and playground.    |
| `$PLAN`      | `$PROJECT/_backlog/3-now/modal-dialog-demo-corrections` | Plan and instruction files. |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Make the ModalDialog playground a small set of concrete use cases with accurate native-dialog prose and a visible focus-trap demonstration.

## Mandatory Reading

- Plan: `$PLAN/plan.md`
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

Run `npm run ci` from `$DEMO`.

### Operating Instructions: Verifying Completion

Rebuild `$DEMO` and verify the playground examples in the browser.

---

## Changes

- Step 1 / 8 — Remove the click-boundary regression example
- Step 2 / 8 — Put visual props first
- Step 3 / 8 — Enforce one modal instance per example
- Step 4 / 8 — Correct the sticky description
- Step 5 / 8 — Reduce and clarify the native-focus example
- Step 6 / 8 — Rebuild the focus-trap example with four controls
- Step 7 / 8 — Verify in browser and run CI
- Step 8 / 8 — Commit `correct-demo-examples`

## Steps

### Step `{1 / 8}` — Remove the click-boundary regression example

In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, delete the example titled "Click boundary (short content)" entirely. It is a regression fixture, not a feature demo.

### Step `{2 / 8}` — Put visual props first

Reorder the remaining `ModalDialog` examples so "All sizes" comes first, followed by the other concrete use cases. Do not change any other component's examples.

### Step `{3 / 8}` — Enforce one modal instance per example

Ensure no example contains two `ModalDialogDemo`/`ModalDialog` pairs. The "All sizes" size comparison is the only permitted multi-instance example. Move any variant explanation into the example's `description` prose.

### Step `{4 / 8}` — Correct the sticky description

Update the "Sticky" description to state that the **first** Escape press is ignored, that native `cancel` semantics can allow a later press to close the dialog, and that Confirm/Cancel are the explicit dismissals. Do not change `sticky` library code.

### Step `{5 / 8}` — Reduce and clarify the native-focus example

Reduce "Native focus (trapFocus off)" to one dialog instance. Expand its description: `showModal()` provides native focus containment within the page and restores focus to the trigger on close; Tab can still leave the page for browser chrome (for example DevTools), which the page cannot control; `trapFocus` is off and `focusable` is inert without it. Remove the second instance entirely.

### Step `{6 / 8}` — Rebuild the focus-trap example with four controls

Rebuild "Opt-in focus trap" as **one** dialog instance containing **two input boxes and two side-by-side buttons** so Tab movement between four controls is observable. Remove the second trap/focusable instance; describe the `focusable` variant in prose. Keep `tsx-view-target` on `ModalDialog` and `children={…}` render props.

### Step `{7 / 8}` — Verify in browser and run CI

Rebuild `$DEMO`, open `/features/components/ModalDialog#main` and `/features/components/ModalDialog/playground`, and verify: no click-boundary example; sizes listed first; one modal instance per example; sticky prose mentions the first Escape press; Tab cycles through the four focus-trap controls and cannot move to page content behind the dialog; focus returns to the trigger after close. Capture screenshot evidence. Run `npm run ci` from `$DEMO`. Terminate any headless browser or dev server you launch.

### Step `{8 / 8}` — Commit `correct-demo-examples`

---

#### Commit: `correct-demo-examples`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
fix(modal-dialog-demo): Correct focus and sticky examples.
```

---

## Final Verification

**Instructions:**

- Verify every acceptance point from Step 7 in the report with evidence.
- Verify no library code, plan, or instruction files were modified.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
