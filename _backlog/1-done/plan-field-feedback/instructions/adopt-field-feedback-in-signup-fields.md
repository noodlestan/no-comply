# Instructions: `adopt-field-feedback-in-signup-fields`

**Plan:** `field-feedback`

**Iteration Id:** `adopt-field-feedback-in-signup-fields`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/adopt-field-feedback-in-signup-fields__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `adopt-field-feedback-in-signup-fields`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable     | Resolved Path                                  | Purpose                                 |
| ------------ | ---------------------------------------------- | --------------------------------------- |
| `$WORKSPACE` | Current working directory                      | Workspace root directory.               |
| `$PROJECT`   | `$WORKSPACE/checkouts/no-comply`               | Repository root for all code changes.   |
| `$PLAN`      | `$PROJECT/_backlog/1-done/plan-field-feedback` | Plan, specification, and instructions.  |
| `$APP_DEMO`  | `$PROJECT/apps/standard-ui-demo`               | App containing the three signup fields. |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `adopt-field-feedback-in-signup-fields`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Replace the deprecated inline error-colour style in the three signup fields with the `FieldFeedback` component, so field feedback renders in the semantic `bad` colour composed by Standard UI — with no change to validation behaviour, feedback messages, or visibility logic.

## Mandatory Reading

::READ `$PROJECT/_guide.md` (Guide) — Repository overview and operating instructions.

::READ `$APP_DEMO/_guide.md` (Guide) — App layout and operating instructions.

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Conventions) — Commit types, scopes and message rules.

- Spec: `$PLAN/specifications/component-standard-field-feedback.md` — `FieldFeedback` renders a `<div>`, accepts `ClosedTagProps` as `$others` (so `{...field.$feedback}` spreads onto it), and has no own props.
- The three field files (read each in full before editing it):
  - `$APP_DEMO/src/app/screens/AppHomeScreen/fields/CreateUsernameField.tsx`
  - `$APP_DEMO/src/app/screens/AppHomeScreen/fields/CreatePasswordField.tsx`
  - `$APP_DEMO/src/app/screens/AppHomeScreen/fields/ConfirmPasswordField.tsx`
- Headless source of the spread: `field.$feedback` is `{}` (type `object`) in `$PROJECT/libs/solid-composables/src/form/controllers/Field/createField.ts` — the spread is currently a no-op placeholder and stays as-is.

**Prerequisites:** iterations `add-field-feedback-component` and `document-field-feedback-playground` must be DONE — `FieldFeedback` is exported from `@no-comply/standard-ui` and registered in the demo sandbox. If either is missing, REPORT A BLOCKER. Each field file must currently contain the exact inline-styled feedback `<div>` shown in Step 1; if any file's feedback markup has changed (e.g. the upstream `signup-screen-review` plan landed first), REPORT A BLOCKER with the observed markup instead of improvising a replacement.

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from the `$PROJECT` root:

```bash
npm ci # to install dependencies.
```

### Operating Instructions: Writing Commit Message

Commit message pattern: `{Type}({Scope}): {Description}.` max 120 chars, optionally followed by up 3 bullet points, max 100 chars each.

Allowed values for commit Type, Scope, and valid Type–Scope associations are defined in `$WORKSPACE/knowledge/conventions/writing-commit-message.art`, along with examples, and rules.

RULE: Do not invent commit types or scopes or assume a combination is valid. Always read the "Writing Commit Message" guide first.

### Operating Instructions: Verifying Completion

Run from `$APP_DEMO`:

```bash
npm run ci # lint, build and test
```

The repository pre-commit hook also runs clean, extract, `peer:check`, and root `ci` from `$PROJECT` when you commit; it takes a few minutes. `dist/` output is git-ignored — never stage it.

---

## Changes

- Step 1 / 3 — Adopt `FieldFeedback` in the three signup fields
- Step 2 / 3 — Verify no deprecated style remains and check the signup screen in the browser
- Step 3 / 3 — Commit `adopt-field-feedback-in-signup-fields`

## Steps

### Step `1 / 3` — Adopt `FieldFeedback` in the three signup fields

Apply the same two edits in each of the three files under `$APP_DEMO/src/app/screens/AppHomeScreen/fields/` — `CreateUsernameField.tsx`, `CreatePasswordField.tsx`, and `ConfirmPasswordField.tsx`:

1. Import: extend the existing `@no-comply/standard-ui` import. It currently reads:

   ```tsx
   import { Field, TextInput, type TextInputProps } from '@no-comply/standard-ui';
   ```

   Change it to:

   ```tsx
   import { Field, FieldFeedback, TextInput, type TextInputProps } from '@no-comply/standard-ui';
   ```

2. Feedback element: replace the inline-styled feedback `<div>`:

   ```tsx
   <div {...field.$feedback} style={{ color: 'hsla(var(--data-error-fg-color), 1)' }}>
     {feedbackMessage()}
   </div>
   ```

   with:

   ```tsx
   <FieldFeedback {...field.$feedback}>{feedbackMessage()}</FieldFeedback>
   ```

Keep unchanged in every file: the enclosing `<Show when={field.hasFeedback()}>` wrapper, the `{...field.$feedback}` spread, the `feedbackMessage()` logic and messages, the `$description` divs, the inputs and their spreads, and all validity/`createEffect` logic (including `ConfirmPasswordField`'s custom-validity sync). Do not edit `fields/index.ts` (no new files) and do not touch any other `hsla(var(--data-…))` usage outside these three files (`Select`/`RangeInput` SCSS is separate, out-of-scope work).

### Step `2 / 3` — Verify no deprecated style remains and check the signup screen in the browser

- Grep the fields directory — it must return no matches:

  ```bash
  grep -rn "hsla(var(--data-error-fg-color)" $APP_DEMO/src/app/screens/AppHomeScreen/fields/
  ```

- Grep the three files for `FieldFeedback` to confirm one import and one usage per file.
- Run `npm run ci` from `$APP_DEMO`.
- Browser check: start the demo (`npm run dev` from `$APP_DEMO`; port 3000 per `vite.config.ts`), open the signup screen at `http://localhost:3000/app/`, and trigger feedback in each field (submit empty; enter a too-short username; enter a weak password; enter mismatched passwords). Confirm each feedback message appears — only while its field is invalid/touched, as before — rendered in the semantic error (red) colour, and that valid input clears it. Record the outcomes per field in the report, with a screenshot of one invalid field's red feedback saved alongside the report (`$PLAN/instructions/adopt-field-feedback-in-signup-fields__evidence.png`) when browser screenshot tooling is available; if it is not, state that explicitly in the report instead of silently omitting evidence. Stop the dev server when done.

If feedback renders but in the default text colour (not red), REPORT A BLOCKER with the observation instead of adding inline styles or theme tokens.

### Step `3 / 3` — Commit

---

#### Commit: `adopt-field-feedback-in-signup-fields`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
refactor(standard-ui-demo): Adopt FieldFeedback in signup fields.

- Replace inline error-colour `<div>` feedback with `FieldFeedback`.
```

Stage only the three field files edited in Step 1 in `$PROJECT`. The pre-commit hook (clean, extract, `peer:check`, root `ci`) runs on commit and takes a few minutes; if it modifies files outside this iteration's scope, do not amend them into this commit — note it in the report.

---

## Final Verification

**Instructions:**

- Verify that the commit has been executed and NOT pushed, per the `NOPUSH` policy.
- Verify that `grep -rn "hsla(var(--data-error-fg-color)" $APP_DEMO/src/app/screens/AppHomeScreen/fields/` returns no matches, and each of the three fields imports and renders `FieldFeedback` with `{...field.$feedback}` inside its unchanged `<Show>` wrapper.
- Verify in the browser that all three fields show red feedback messages when invalid and none when valid on the signup screen (`/app/`); the report carries the invalid-feedback screenshot evidence or an explicit statement that screenshot tooling was unavailable.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
