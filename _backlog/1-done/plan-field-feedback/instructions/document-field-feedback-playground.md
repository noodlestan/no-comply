# Instructions: `document-field-feedback-playground`

**Plan:** `field-feedback`

**Iteration Id:** `document-field-feedback-playground`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/document-field-feedback-playground__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `document-field-feedback-playground`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable               | Resolved Path                                  | Purpose                                 |
| ---------------------- | ---------------------------------------------- | --------------------------------------- |
| `$WORKSPACE`           | Current working directory                      | Workspace root directory.               |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`               | Repository root for all code changes.   |
| `$PLAN`                | `$PROJECT/_backlog/1-done/plan-field-feedback` | Plan, specification, and instructions.  |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                    | Extracted-metadata source for the demo. |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`               | Demo app receiving the sandbox entry.   |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `document-field-feedback-playground`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Register `FieldFeedback` in the demo sandbox so it is documented and visually testable: `/features/components/FieldFeedback#main` renders a real example in the semantic error colour, and the playground route `/features/components/FieldFeedback/playground` opens. This mirrors how `FieldLabel` reaches its component page and how `Badge` was explicitly registered as a sandbox example.

## Mandatory Reading

::READ `$PROJECT/_guide.md` (Guide) — Repository overview and operating instructions.

::READ `$APP_DEMO/_guide.md` (Guide) — App layout and operating instructions.

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Conventions) — Commit types, scopes and message rules.

- Spec: `$PLAN/specifications/component-standard-field-feedback.md` — `FieldFeedback` identity, fixed `bad`/`fg-saturated` colour, no `size`/`color` props.
- Registration mechanism (read before changing anything):
  - `$APP_DEMO/src/app/screens/FeaturesScreen/FeaturesRoutes.tsx` — generic routes `/:component` and `/:component/playground`; no per-component route exists or is needed.
  - `$APP_DEMO/src/app/screens/ComponentsScreen/pages/ComponentPage/ComponentPage.tsx` and `$APP_DEMO/src/providers/Meta/MetaProvider.tsx` — the component page looks the entity up by name in extracted metadata (`@no-comply/meta` entities, including `@no-comply/standard-ui/dist/meta.json`); a stale/`FieldFeedback`-less `meta.json` renders the not-found page.
  - `$APP_DEMO/src/app/screens/ComponentsScreen/ComponentsScreen.tsx` — the sidebar groups components by their extracted `group` (for `FieldFeedback`, `form` from its path).
  - `$APP_DEMO/src/app/controllers/RenderExample/constants.ts` — `STATIC_SCOPE`: the component names the sandbox example compiler can render. `FieldLabel` is registered here (import + `// form` entry).
  - `$APP_DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` — per-component sandbox examples keyed by component name. `FieldLabel` has no entry and falls back to a placeholder example; `Badge` has an explicit entry (the registration precedent for this iteration — two files changed: `RenderExample/constants.ts` and `fetchComponentDocsData.tsx`).
- Reference entry: the `Badge` examples in `fetchComponentDocsData.tsx` (basic usage with a `Flex` wrapper and `tsx-view-target`).

**Prerequisites:** iteration `add-field-feedback-component` must be DONE — `$PACKAGE_STANDARD_UI/src/form/components/FieldFeedback/` exists and `FieldFeedback` is exported from `@no-comply/standard-ui`. If it is missing, REPORT A BLOCKER. If the two demo files above no longer contain `FieldLabel` in `STATIC_SCOPE` / the generic routes described, REPORT A BLOCKER rather than inventing a registration mechanism.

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

The repository pre-commit hook also runs clean, extract, `peer:check`, and root `ci` from `$PROJECT` when you commit; it takes a few minutes. `dist/` output (including regenerated `dist/meta.json`) is git-ignored — never stage it.

---

## Changes

- Step 1 / 4 — Register `FieldFeedback` in the render scope
- Step 2 / 4 — Add the `FieldFeedback` sandbox example entry
- Step 3 / 4 — Regenerate entity metadata and verify in the browser
- Step 4 / 4 — Commit `document-field-feedback-playground`

## Steps

### Step `1 / 4` — Register `FieldFeedback` in the render scope

Edit `$APP_DEMO/src/app/controllers/RenderExample/constants.ts` in exactly two places, mirroring the `FieldLabel` registration:

1. In the `import { ... } from '@no-comply/standard-ui';` list, add `FieldFeedback,` between `Field,` and `FieldLabel,` (alphabetical order in that list).
2. In `STATIC_SCOPE`, in the `// form` section, add `FieldFeedback,` between `Field,` and `FieldLabel,`.

Change nothing else in this file.

### Step `2 / 4` — Add the `FieldFeedback` sandbox example entry

Edit `$APP_DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`: add a `FieldFeedback` entry to the `data` object (after the `Button` entry, before `ModalDialog`; object order is not functional, but keep it there for readability), mirroring the `Badge` entry shape:

```tsx
FieldFeedback: {
	examples: [
		{
			title: 'Basic usage',
			description:
				'Field feedback always renders in the semantic error colour; there are no colour or size variants.',
			tsx: `<Flex padding="l" direction="column" wrap>
				<FieldFeedback tsx-view-target>Password must be at least 8 characters.</FieldFeedback>
			</Flex>`,
		},
	],
},
```

Do NOT add `lockedProps` (there are no own props to lock), do NOT add a per-component route, and do NOT edit `FeaturesRoutes.tsx`, `ComponentsScreen.tsx`, or the sidebar constants — routing and sidebar grouping are data-driven from extracted metadata.

### Step `3 / 4` — Regenerate entity metadata and verify in the browser

The component page resolves `FieldFeedback` from extracted metadata, so regenerate it locally before the browser check (in `$PACKAGE_STANDARD_UI`):

```bash
npm run extract
```

Confirm `FieldFeedback` now appears in `$PACKAGE_STANDARD_UI/dist/meta.json` (e.g. `grep -c FieldFeedback dist/meta.json` from `$PACKAGE_STANDARD_UI`). This file is git-ignored — do not stage it; the pre-commit hook regenerates it on commit anyway.

Then verify:

- Run `npm run ci` from `$APP_DEMO`.
- Start the demo (`npm run dev` from `$APP_DEMO`; it serves on port 3000 per `vite.config.ts`) and open `http://localhost:3000/features/components/FieldFeedback#main`:
  - the page renders (not the not-found page) with the "Basic usage" preview;
  - the example text "Password must be at least 8 characters." renders in the semantic error (red) colour, clearly distinct from surrounding text;
  - the sidebar lists `FieldFeedback` under the Form group.
- Open `http://localhost:3000/features/components/FieldFeedback/playground` and confirm the playground loads without errors (no prop controls are expected — `FieldFeedback` has no own props).
- Stop the dev server when done. Record the browser results (URLs checked, colour observed) in the report, with a screenshot of `/features/components/FieldFeedback#main` saved alongside the report (`$PLAN/instructions/document-field-feedback-playground__evidence.png`) when browser screenshot tooling is available; if it is not, state that explicitly in the report instead of silently omitting evidence.

If the page 404s despite a regenerated `meta.json` containing `FieldFeedback`, or the example renders unstyled/black, REPORT A BLOCKER with the evidence instead of editing routing/theme code.

### Step `4 / 4` — Commit

---

#### Commit: `document-field-feedback-playground`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
build(standard-ui-demo): Add FieldFeedback to render scope and component examples.

- Add a `FieldFeedback` sandbox example in the semantic error colour.
```

Stage only the two files edited in Steps 1–2 (`$APP_DEMO/src/app/controllers/RenderExample/constants.ts` and `$APP_DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx`) in `$PROJECT`. The pre-commit hook (clean, extract, `peer:check`, root `ci`) runs on commit and takes a few minutes; if it modifies files outside this iteration's scope, do not amend them into this commit — note it in the report.

---

## Final Verification

**Instructions:**

- Verify that the commit has been executed and NOT pushed, per the `NOPUSH` policy.
- Verify that `FieldFeedback` is imported from `@no-comply/standard-ui` and present in `STATIC_SCOPE` (`// form` section) in `RenderExample/constants.ts`.
- Verify that `fetchComponentDocsData.tsx` contains the `FieldFeedback` examples entry with the basic-usage example in the semantic error colour.
- Verify in the browser: `/features/components/FieldFeedback#main` renders the example in red (not the not-found page, not the placeholder "Maybe" example) and `/features/components/FieldFeedback/playground` loads; the report carries the `...#main` screenshot evidence or an explicit statement that screenshot tooling was unavailable.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
