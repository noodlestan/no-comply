# ADD component:standard:field-feedback

## Metadata

template: `.agents/skills/write-no-comply-entity-task/no-comply-new-entity-spec-template.md`

## Mandatory Reading

- `no-comply/knowledge/**`

## Why

Form fields render validation feedback with an inline `hsla(var(--data-error-fg-color), 1)` style. That token is a deprecated HSL tuple and the feedback does not reliably print in red. `FieldFeedback` provides a dedicated component that always prints field feedback in the semantic error colour, composed through the theme palette machinery.

## Example Usage (component)

```tsx
<FieldFeedback {...field.$feedback}>{feedbackMessage()}</FieldFeedback>
```

## Identity

Package: `@no-comply/standard-ui`
Module: `form/components/FieldFeedback/`
Name: `FieldFeedback`
Factory: `createFieldFeedback`
CSS Module?: YES
Id: `component:standard:field-feedback`

### Responsibility

Render children as field feedback text, always in the semantic error colour. No behaviour and no variants in v1.

## Composes

- Nothing headless — no headless feedback controller exists (`field.$feedback` is an empty object in `solid-composables`).
- Theme colour machinery in SCSS only: `set-palette` / `set-level` / `apply-color` from `theme/mixins/color.scss`, following `Badge` and the `danger` surface palette selection.

## Accepts Props

**Own props:**

- none — `FieldFeedbackProps` is an empty props object; `FIELD_FEEDBACK_PROPS` is an empty prop-key list.

**Composed props:**

- `ClosedTagProps` as `$others`, plus `children`.

## Computes

- `classList` with the `FieldFeedback` class from its SCSS module.

## Exposes API

**$root** = `{ classList: ClassList }` — local only; no headless or mixin roots are composed.

- RULE: The factory MUST use `createExposable($FIELD_FEEDBACK, props)` with `$FIELD_FEEDBACK = 'component:standard:field-feedback'`, destructuring only `[locals, expose]` (no `compose()` — nothing is composed, following `ContentPaletteMixin`).

## Parts

- None — single-part component; the `<div>` root is the only part.

## Component

Is a `ParentComponent` rendering a single `<div>` element with children.

### Props

Accepts `ClosedTagProps` as `$others`.

### Renders

**Structure**

```
<div $={combined $root + $others}>
  {children}
</div>
```

**Responsibilities**

- The `<div>` is the visual root carrying the class list; it receives the headless field's `$feedback` spread at call sites.
- Children are rendered as-is (feedback text).

### Styles

Own SCSS module (`FieldFeedback.module.scss`), layer `lib.standard-ui.field-feedback`:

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

Colour is composed from the semantic `bad` palette at the `fg-saturated` level — never an inline style or the deprecated `--data-error-fg-color` HSL tuple. Typography is inherited from the enclosing field, preserving current appearance.

The `bad` palette (`--bad-palette`/`--bad-color`, from `--p-red`) and the `fg-saturated` level are defined under `[data-theme-standard]` in `theme/styles/foundations/color.scss`; the component adds no new tokens and assumes the theme ancestor every Standard UI component assumes. `ClosedTagProps` still permits a consumer `style`, but the component itself never sets an inline style, and call sites must not pass the deprecated `hsla(var(--data-error-fg-color), 1)` style.
