# Instructions: `add-field-feedback-component`

**Plan:** `field-feedback`

**Iteration Id:** `add-field-feedback-component`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/add-field-feedback-component__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `add-field-feedback-component`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable               | Resolved Path                                  | Purpose                                 |
| ---------------------- | ---------------------------------------------- | --------------------------------------- |
| `$WORKSPACE`           | Current working directory                      | Workspace root directory.               |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`               | Repository root for all code changes.   |
| `$PLAN`                | `$PROJECT/_backlog/1-done/plan-field-feedback` | Plan, specification, and instructions.  |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                    | Library where `FieldFeedback` is added. |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `add-field-feedback-component`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Add the `FieldFeedback` component to the Form group of `@no-comply/standard-ui`: a presentational `<div>` that renders its children as field feedback text, always in the semantic `bad` (error) colour at the `fg-saturated` level, composed through the theme palette machinery in its own SCSS module. No `size` prop, no `color` prop, no variants in v1.

## Mandatory Reading

::READ `$PROJECT/_guide.md` (Guide) — Repository overview and operating instructions.

::READ `$PACKAGE_STANDARD_UI/_guide.md` (Guide) — Package layout and operating instructions.

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Conventions) — Commit types, scopes and message rules.

- Spec: `$PLAN/specifications/component-standard-field-feedback.md` — the signed-off `FieldFeedback` specification; follow it exactly.
- Shape model: `$PACKAGE_STANDARD_UI/src/form/components/FieldLabel/` (`FieldLabel.tsx`, `createFieldLabel.ts`, `constants.ts`, `types.ts`, `FieldLabel.module.scss`, `index.ts`) — mirror its file layout, factory shape, and `@index` barrel header; drop the headless compose and the `size` prop.
- No-compose factory precedent: `$PACKAGE_STANDARD_UI/src/color/mixins/ContentPalette/createContentPaletteMixin.ts` and `$PACKAGE_STANDARD_UI/src/content/mixins/AlignContentHeight/createAlignContentHeight.ts` — destructure only `[locals, expose]` from `createExposable` when nothing is composed.
- Empty-props precedent: `$PACKAGE_STANDARD_UI/src/menu/mixins/Menu/types.ts` (`MenuMixinProps = object`) and `.../Menu/constants.ts` (`definePropKeys<...>()([])`).
- Colour machinery: `$PACKAGE_STANDARD_UI/src/theme/mixins/color.scss` (`set-palette`, `set-level`, `apply-color`) and `$PACKAGE_STANDARD_UI/src/content/mixins/Badge/BadgeMixin.module.scss` (fg level usage). The `bad` palette and `fg-saturated` level are already defined in `$PACKAGE_STANDARD_UI/src/theme/styles/foundations/color.scss`, and `danger` selects the `bad` palette in `$PACKAGE_STANDARD_UI/src/theme/styles/surfaces/surfaces.scss`; add no new tokens.

**Spec decisions (do not revisit):**

- Name is `FieldFeedback`, factory `createFieldFeedback`, id `component:standard:field-feedback`, module `form/components/FieldFeedback/`.
- Colour is fixed: the `bad` palette at `fg-saturated`, set in SCSS only. Never an inline style, never `hsla(var(--data-error-fg-color), 1)`, never a `color` prop.
- No `size` prop in v1; typography is inherited from the enclosing field.
- The component renders a single `<div>` and spreads caller props (`ClosedTagProps` as `$others`, including `field.$feedback` at call sites) onto it.
- Nothing headless is composed: no feedback controller exists (`field.$feedback` is `{}` in `solid-composables` `createField`).

**Prerequisites:** if `$PACKAGE_STANDARD_UI/src/form/components/FieldLabel/` or the colour mixins above are missing or have incompatible signatures, REPORT A BLOCKER. Do not invent replacements.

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

Run from `$PACKAGE_STANDARD_UI`:

```bash
npm run ci # lint, build and test
```

The repository pre-commit hook also runs clean, extract, `peer:check`, and root `ci` from `$PROJECT` when you commit; it takes a few minutes. `dist/` output (including the regenerated `dist/meta.json`) is git-ignored — never stage it.

---

## Changes

- Step 1 / 3 — Create the `FieldFeedback` component files
- Step 2 / 3 — Export `FieldFeedback` from the Form group barrel
- Step 3 / 3 — Commit `add-field-feedback-component`

## Steps

### Step `1 / 3` — Create the `FieldFeedback` component files

Create `$PACKAGE_STANDARD_UI/src/form/components/FieldFeedback/` with exactly these six files, following `$PLAN/specifications/component-standard-field-feedback.md` and mirroring `FieldLabel`:

`constants.ts`:

```ts
import { definePropKeys } from '@no-comply/solid-primitives';

import type { FieldFeedbackProps } from './types';

export const $FIELD_FEEDBACK = 'component:standard:field-feedback';

export const FIELD_FEEDBACK_PROPS = definePropKeys<FieldFeedbackProps>()([]);
```

`types.ts`:

```ts
import type { ClassList } from '@no-comply/solid-primitives';

export type FieldFeedbackProps = object;

export type FieldFeedbackAPI = {
  $root: {
    classList: ClassList;
  };
};
```

`createFieldFeedback.ts` — no `compose()` call (nothing is composed); follow the `ContentPaletteMixin` precedent and destructure only `[locals, expose]`, discarding `locals` since there are no own props to read:

```ts
import { createExposable, exposeAPI } from '@no-comply/solid-contexts';
import { computedProps, createClassList } from '@no-comply/solid-primitives';

import styles from './FieldFeedback.module.scss';
import { $FIELD_FEEDBACK } from './constants';
import type { FieldFeedbackAPI, FieldFeedbackProps } from './types';

export const createFieldFeedback = (props: FieldFeedbackProps): FieldFeedbackAPI => {
  const [, expose] = createExposable($FIELD_FEEDBACK, props);

  const classList = createClassList(styles, () => ['FieldFeedback']);

  const $root = computedProps({
    classList,
  });

  return exposeAPI(expose, '$root', {
    $root,
  });
};
```

`FieldFeedback.tsx` — mirror `FieldLabel.tsx` minus the headless/`size` handling; the factory `.tsx` MUST only split props, call the factory, combine props, and render:

```tsx
import { type ClosedTagProps, combineProps } from '@no-comply/solid-primitives';
import { type ParentComponent, splitProps } from 'solid-js';

import { FIELD_FEEDBACK_PROPS } from './constants';
import { createFieldFeedback } from './createFieldFeedback';
import type { FieldFeedbackProps } from './types';

export type Props = ClosedTagProps & FieldFeedbackProps;

export const FieldFeedback: ParentComponent<FieldFeedbackProps> = props => {
  const [locals, $others] = splitProps(props, [...FIELD_FEEDBACK_PROPS, 'children']);

  const { $root } = createFieldFeedback(locals);
  const $ = combineProps($others, $root);

  return <div {...$}>{locals.children}</div>;
};
```

`FieldFeedback.module.scss` — exactly the spec's styles (the `@use` path is correct from this depth: `form/components/FieldFeedback/` up three levels is `src/`):

```scss
@use '../../../theme/mixins/color.scss' as *;

@layer lib.standard-ui.field-feedback {
  .FieldFeedback {
    @include set-palette(__field-feedback-fg, bad);
    @include set-level(__field-feedback-fg, fg-saturated);
    @include apply-color(color, __field-feedback-fg);
  }
}
```

`index.ts` — same `@index` header and export order as `FieldLabel/index.ts`:

```ts
// @index(['./*.{ts,tsx}', './!(private|parts|functions)*/index.{ts,tsx}'], f => `export * from '${f.path.replace(/\/index$/, '')}';`)
export * from './constants';
export * from './createFieldFeedback';
export * from './FieldFeedback';
export * from './types';
```

Do NOT add a unit test: `$PACKAGE_STANDARD_UI/src` contains no test files (the `Badge` delivery added none either); browser verification happens in the sandbox iteration. Do NOT edit any demo-app file in this iteration.

### Step `2 / 3` — Export `FieldFeedback` from the Form group barrel

In `$PACKAGE_STANDARD_UI/src/form/components/index.ts`, add `export * from './FieldFeedback';` between the existing `./Field` and `./FieldLabel` lines (alphabetical, matching the `@index` header). `form/index.ts` and `src/index.ts` re-export transitively — do not edit them.

Verify before committing:

- `grep -rn "FieldFeedback" $PACKAGE_STANDARD_UI/src/form/components/index.ts $PACKAGE_STANDARD_UI/src/form/components/FieldFeedback/` shows the barrel entry and the new files.
- Run `npm run ci` from `$PACKAGE_STANDARD_UI` (lint incl. prettier/eslint/tsc, dep-check, build, tests). Fix formatting with `npm run lint:fix` in the package if lint reports issues in the new files, then re-run `npm run ci`.
- Optionally confirm extraction picks the entity up: `npm run extract` in `$PACKAGE_STANDARD_UI`, then check `FieldFeedback` appears in `dist/meta.json`. This output is git-ignored; do not stage it.

### Step `3 / 3` — Commit

---

#### Commit: `add-field-feedback-component`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```
build(standard-ui): Add FieldFeedback component.

- Add `FieldFeedback` under `form/components/` in the semantic `bad` colour.
- Export it from the Form group barrel.
```

Stage only the files created/changed in Steps 1–2 (`$PACKAGE_STANDARD_UI/src/form/components/FieldFeedback/` and `$PACKAGE_STANDARD_UI/src/form/components/index.ts`) in `$PROJECT`. The pre-commit hook (clean, extract, `peer:check`, root `ci`) runs on commit and takes a few minutes; if it modifies files outside this iteration's scope, do not amend them into this commit — note it in the report.

---

## Final Verification

**Instructions:**

- Verify that the commit has been executed and NOT pushed, per the `NOPUSH` policy.
- Verify that `FieldFeedback` is exported from `$PACKAGE_STANDARD_UI/src/form/components/FieldFeedback/index.ts`, the Form group barrel, and transitively from the package entry point.
- Verify that `FieldFeedback` renders a `<div>` carrying the `FieldFeedback` class, accepts `ClosedTagProps` (including a consumer `style`/`classList`) and `children`, and has no own props.
- Verify that colour is composed only in `FieldFeedback.module.scss` (`bad` palette, `fg-saturated` level) and no file in the new component uses `hsla(var(--data-error-fg-color)`.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
