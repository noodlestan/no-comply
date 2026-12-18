# Instructions: `fix-dismissal-semantics`

**Plan:** `modal-dialog-dismissal-props`

**Iteration Id:** `fix-dismissal-semantics`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `./instructions/fix-dismissal-semantics__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points. The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable         | Resolved Path                    | Purpose                               |
| ---------------- | -------------------------------- | ------------------------------------- |
| `$WORKSPACE`     | Current working directory        | Workspace root directory.             |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply` | Repository root for all code changes. |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`   | Dismissal semantics and docs.         |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`      | Public prop documentation.            |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo` | Playground verification.              |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Resolve semantics local to the dismissal code: precedence between `sticky` and `escapeDismisses`, callback behaviour when dismissal is suppressed, and documentation.

## Mandatory Reading

- Reports from `./instructions/build-escape-dismisses__report.md` and `./instructions/build-click-outside-dismisses__report.md`.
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

Run `npm run ci` from `$MODAL_CONTEXT`, `$STANDARD_UI`, and `$DEMO`; rebuild `$DEMO` and verify the playground route.

---

## Changes

- Step 1 / 5 — Define precedence for `sticky` and `escapeDismisses={false}`
- Step 2 / 5 — Decide `onCancel` behaviour when Escape is suppressed
- Step 3 / 5 — Document all dismissal props
- Step 4 / 5 — Re-run all playground combinations
- Step 5 / 5 — Commit `fix-dismissal-semantics`

## Steps

### Step `{1 / 5}` — Define precedence for `sticky` and `escapeDismisses={false}`

In `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.ts`, make the suppression rule explicit: either flag prevents Escape dismissal. Do not change `sticky` itself; document that both flags are independent opt-outs with the same effect on Escape.

### Step `{2 / 5}` — Decide `onCancel` behaviour when Escape is suppressed

Choose one rule and apply it consistently: either `onCancel` fires only when dismissal is actually allowed, or it reports every Escape request. Add tests in `$MODAL_CONTEXT/src/modals/contexts/Modal/createModalContext.test.ts` covering both flags.

### Step `{3 / 5}` — Document all dismissal props

Add JSDoc for `sticky`, `escapeDismisses`, and `clickOutsideDismisses` in `$MODAL_CONTEXT` and `$STANDARD_UI` prop types. Record the chosen `onCancel` rule in `$STANDARD_UI/README.md`.

### Step `{4 / 5}` — Re-run all playground combinations

In `$DEMO`, verify the Basic, Sticky, Escape opt-out, and Outside-click opt-out examples. Confirm props-table targeting remains on `ModalDialog` and render props use `children={…}`.

### Step `{5 / 5}` — Commit `fix-dismissal-semantics`

---

#### Commit: `fix-dismissal-semantics`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
fix(modal-dialog): Align sticky and dismissal flag semantics.
```

---

## Final Verification

**Instructions:**

- Verify both flags suppress Escape independently without changing `sticky`.
- Verify the chosen `onCancel` rule is documented and tested.
- Verify all four playground combinations behave as documented.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
