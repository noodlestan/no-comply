# Instructions: `portal-contract`

**Plan:** `modal-dialog-native-api`

**Iteration Id:** `portal-contract`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/portal-contract__report.md`.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse: happy face + up to 3 bullet points (done `portal-contract`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable       | Resolved Path                                     | Purpose                               |
| -------------- | ------------------------------------------------- | ------------------------------------- |
| `$WORKSPACE`   | Current working directory                         | Workspace root directory.             |
| `$PROJECT`     | `$WORKSPACE/checkouts/no-comply`                  | Repository root for all code changes. |
| `$PLAN`        | `$PROJECT/_backlog/3-now/modal-dialog-native-api` | Plan, instructions, and reports.      |
| `$COMPOSABLES` | `$PROJECT/libs/solid-composables`                 | `ModalPortal` and provider host.      |
| `$STANDARD_UI` | `$PROJECT/libs/standard-ui`                       | `ModalDialog` portal prop and docs.   |
| `$DEMO`        | `$PROJECT/apps/standard-ui-demo`                  | Nested-form preview.                  |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Decide and expose an opt-in portal contract: native top layer solves stacking, but portalling still protects against ancestor CSS inheritance and accidental outer-form submission.

## Mandatory Reading

- Report from `./instructions/native-event-controller__report.md` — controller state.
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

Run `npm run ci` from `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`; rebuild `$DEMO` and verify the playground route manually.

---

## Changes

- Step 1 / 6 — Add an opt-in `portal` prop
- Step 2 / 6 — Render the provider without `Portal` when off
- Step 3 / 6 — Add a nested-`<form>` preview
- Step 4 / 6 — Document the contract
- Step 5 / 6 — Choose the default and verify
- Step 6 / 6 — Commit `optional-portal`

## Steps

### Step `{1 / 6}` — Add an opt-in `portal` prop

Add `portal?: boolean` to `ModalDialogProps` in `$STANDARD_UI/src/dialog/components/ModalDialog/types.ts` and to `$STANDARD_UI/src/dialog/components/ModalDialog/constants.ts`. Forward it to the render path in `$STANDARD_UI/src/dialog/components/ModalDialog/ModalDialog.tsx`.

### Step `{2 / 6}` — Render the provider without `Portal` when off

In `$COMPOSABLES/src/modal/components/ModalPortal/ModalPortal.tsx`, keep `Portal` for the opted-in case. Add a provider-only host that renders `ModalContextProvider` without `Portal` for the default case. Preserve the context value so `useModal()` still works inside dialog children in both cases.

### Step `{3 / 6}` — Add a nested-`<form>` preview

In `$DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`, add an example where a `ModalDialog` is rendered inside a `<form>` and contains its own submit button. Verify the outer form is not submitted. Keep `tsx-view-target` on `ModalDialog` and `children={…}` handler props.

### Step `{4 / 6}` — Document the contract

In `$STANDARD_UI`, document that `portal` defaults to the value chosen in Step 5; describe top layer as the stacking mechanism and portalling as the form/CSS isolation escape hatch.

### Step `{5 / 6}` — Choose the default and verify

Test both values in the browser. If no regression appears with `portal: false`, make that the default; otherwise default to `true`. Record the rationale in the report. Verify the nested-form example behaves correctly for the chosen default.

### Step `{6 / 6}` — Commit `optional-portal`

---

#### Commit: `optional-portal`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
refactor(modal-dialog): Make portalling opt-in for form and CSS isolation.
```

---

## Final Verification

**Instructions:**

- Verify `portal: false` renders a native `<dialog>` in place and still opens with `showModal()`.
- Verify `portal: true` renders into `document.body` via `Portal`.
- Verify the nested-`<form>` example does not submit the outer form.
- Verify the chosen default is documented in `$STANDARD_UI`.
- Verify the commit was created and not pushed according to its `NOPUSH` policy.
- Execute the **Verifying Completion** step as defined above.
- Report according to the "How to Report Back to the Delegator" instructions.
