# Instructions: `build-escape-dismisses`

**Plan:** `modal-dialog-dismissal-props`

**Iteration Id:** `build-escape-dismisses`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `./instructions/build-escape-dismisses__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points. The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable         | Resolved Path                     | Purpose                               |
| ---------------- | --------------------------------- | ------------------------------------- |
| `$WORKSPACE`     | Current working directory         | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`  | Repository root for all code changes. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`    | Dismissal context and options.        |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables` | Headless controller props.            |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`       | Public component props.               |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`  | Playground preview.                   |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Add `escapeDismisses`, defaulting to `true`, so consumers can opt out of Escape dismissal without changing `sticky`.

## Mandatory Reading

- Plan: `$PROJECT/_backlog/3-now/modal-dialog-dismissal-props/plan.md`
- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$MODAL_CONTEXT/_guide.md` (Verifying Step, Verifying Completion)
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

Run `npm run ci` from `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`; rebuild `$DEMO` and verify the playground route.

---

## Changes

- Step 1 / 5 — Add `escapeDismisses` to context options and types
- Step 2 / 5 — Implement Escape suppression in `handleCancel`
- Step 3 / 5 — Forward the prop through controller and component
- Step 4 / 5 — Add playground example and regression tests
- Step 5 / 5 — Commit `build-escape-dismisses`

## Steps

### Step `{1 / 5}` — Add `escapeDismisses` to context options and types

In `$MODAL_CONTEXT/src/modals/contexts/Modal/types.ts`, add `escapeDismisses?: boolean` to `ModalContextOptions`. Register the key in `$MODAL_CONTEXT/src/modals/contexts/Modal/constants.ts`.

### Step `{2 / 5}` — Implement Escape suppression in `handleCancel`

In `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`, call `ev.preventDefault()` when `escapeDismisses === false` or `sticky()` is true. Do not alter `setTargetRef`, `open`, or `close`. Keep `onCancel` behaviour as currently implemented.

### Step `{3 / 5}` — Forward the prop through controller and component

Add `escapeDismisses` to `ModalDialogProps` and `MODAL_DIALOG_PROPS` in `$COMPOSABLES`, and to `$STANDARD_UI/src/dialog/components/ModalDialog/types.ts` and `constants.ts`. The headless controller already passes `locals` to `createModalContext`, so no new composition code is needed.

### Step `{4 / 5}` — Add playground example and regression tests

Add a `$DEMO` example with `escapeDismisses={false}` in `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, keeping `tsx-view-target` on `ModalDialog` and `children={…}` render props. Verify Escape does not close but Confirm/Cancel do. Extend `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.test.ts` for default `true`, opt-out `false`, and interaction with `sticky`.

### Step `{5 / 5}` — Commit `build-escape-dismisses`

---

#### Commit: `build-escape-dismisses`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
build(modal-dialog): Add escapeDismisses prop.
```

---

## Final Verification

**Instructions:**

- Verify `escapeDismisses` defaults to `true` and preserves current behaviour.
- Verify opt-out `false` suppresses Escape while explicit close still works.
- Verify `sticky` behaviour is unchanged.
- Verify the playground example renders with correct props-table targeting.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
