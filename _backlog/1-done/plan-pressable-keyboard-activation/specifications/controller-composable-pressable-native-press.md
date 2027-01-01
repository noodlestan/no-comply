# MODIFY controller:composable:pressable-native-press

## Metadata

template: `knowledge/specs/no-comply-mod-entity-spec-template.md`

## Mandatory Reading

- `knowledge/**`
- `$PLAN/specifications/controller-composable-pressable-native-press.md` (this spec)
- `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/createPressable.ts` — live source before the change; the `onKeyDown` handler currently calls `ev.preventDefault()` unconditionally on Enter/Space.

## Why

Enter/Space on a focused submit button does not submit the signup form, while a mouse click and Enter inside a text field both do (empirically reproduced 2027-01-01 with trusted headless-Chrome keys: field-Enter submits, button-Enter 0, button-Space 0, click 1).

`createPressable.onKeyDown` synthesises `onPress` on Enter/Space and calls `preventDefault()`, suppressing the native click. The form's `$submitButton` supplies only `type: 'submit'` + `disabled` and no `onPress`, so keyboard activation is swallowed and nothing replaces the suppressed native submit. Any fix must preserve the exactly-once `onPress` guarantee that `preventDefault` was added to protect (`15a836e`, 2026-12-16, dialog Confirm-button context: "Align Enter activation with mouse and Space").

This spec adds an opt-out `nativePress` prop to the Pressable controller so consumers whose action rides the native click channel (form submit, anchor navigation, radio selection) can let the native click happen while `onPress` still fires exactly once.

## Example Usage (controller)

```tsx
// Form controller — every submit button spread from $submitButton opts in:
const $submitButtonStatic = {
  type: 'submit' as const,
  nativePress: true,
};
const $submitButton = computedProps($submitButtonStatic, {
  disabled: () => context.isDisabled() || context.isPending(),
});

// Link controller — native anchor semantics by default (consumer may override):
const pressableProps = combineProps({ nativePress: true }, locals);
const { $root } = createPressable(pressableProps);

// Handled mode (unchanged default) — plain Button with onPress:
<Button onPress={open}>Open</Button>;
```

## Identity

Package: `@no-comply/solid-composables`
Module: `action/controllers/Pressable/`
Name: `Pressable`
Factory: `createPressable`
CSS Module?: NO
Id: `controller:composable:pressable` (`$PRESSABLE`)

## Responsibility

Add `nativePress?: boolean` (default `false` = today's handled behaviour). In native mode, keyboard activation fires `onPress` exactly once at keydown, the native click still occurs with its side-effects (submit/navigation/selection), and the click-originated re-fire of `onPress` is suppressed.

This is a modification of an existing controller, not a new entity. `@no-comply/solid-accessibility` `createAriaPressable` is exonerated and unchanged: it supplies attributes only (`component`/`role`/`type`/`tabIndex`/`aria-disabled`) and synthesises no keyboard behaviour.

## Impact

**Current consumers of `createPressable` and their disposition:**

| Consumer                                                                                                                  | Channel before                                                            | `nativePress` disposition                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Form `$submitButton` (composables `createForm`)                                                                           | Native `type=submit` click, no `onPress` — **broken by keyboard**         | **Opt in:** `nativePress: true` in `$submitButtonStatic`                                                                                                                 |
| Link (composables `createLink`); standard-ui `Link`, `NavLink`, `SkipLink` inherit                                        | Native anchor `href` (+ focus-only `onPress` in demo) — Enter suppressed  | **Opt in by default:** `combineProps({ nativePress: true }, locals)` in `createLink`; a consumer may still pass `nativePress={false}` to restore handled mode            |
| `SegmentedButtonItem` (standard-ui) — pressable applied to the `type=radio` input, no `onPress` passed                    | Native radio selection via `onInput` — keyboard activation suppressed     | **Opt in internally:** `nativePress: true` in the item's pressable props; `SegmentedButtonItemProps` is unchanged (not a consumer prop)                                  |
| `Button` (standard-ui) and, via `IconButton`/`CloseButton`/`ExpandButton`/`ToggleButton`_iconButton` props, those buttons | `onPress` channel                                                         | Unchanged handled default. `ButtonProps`/`BUTTON_PROPS` inherit the new prop automatically via `PressableProps`/`PRESSABLE_PROPS` spreads — no edit to `createButton.ts` |
| `BaseMenuItem` (composables, static `menuitem` role)                                                                      | `onPress` channel                                                         | Unchanged handled default                                                                                                                                                |
| `ListInputBoxItem` (standard-ui, `<div role=option>`)                                                                     | `onPress` channel                                                         | Unchanged handled default (no native click semantics on a `div`)                                                                                                         |
| `ExtendedPressable` (composables) and `TreeListItemDetails` (composables/standard-ui), which compose it                   | `onPress` channel plus its own keydown/keyup timing for double/long press | Unchanged: `ExtendedPressable` does not pass `nativePress`, so its inner pressable stays handled                                                                         |

No consumer is broken by the default change because the default (`false`) is bit-for-bit today's behaviour. The change is additive: one optional prop, no API removals, no role/attribute changes.

## Changes

- Add `nativePress?: boolean` to `PressableProps` and `'nativePress'` to `PRESSABLE_PROPS`.
- Guard `onKeyDown`: in native mode do not `preventDefault()` (the native click is allowed through); always `stopImmediatePropagation()` and fire `onPress` at keydown.
- Guard `onClick`: in native mode suppress `onPress` when `ev.detail === 0` (keyboard-originated or programmatic click; `onPress` already fired at keydown, or never will).
- Wire the three opt-ins above (Form `$submitButtonStatic`, composables `createLink`, `SegmentedButtonItem` pressable props).
- Zero changes in `@no-comply/solid-accessibility`.

### Accessibility

- **Keyboard:** Handled mode unchanged. Native mode intentionally restores native element keyboard semantics: Enter activates a `<button type=submit>` on keydown click, Space on keyup click, Enter activates an `<a href>`, Space selects a radio — and `onPress` fires at **keydown** in both modes (see Contract: Space timing is a known deviation from native keyup timing).
- **Role / Attributes / Live / Focus:** No changes. `createAriaPressable` output is untouched.

### Responsibilities

`createPressable` additionally arbitrates between the synthesised `onPress` channel and the native click channel so exactly one of them carries the action per activation.

### Changes to Props

New own prop on `PressableProps`:

```ts
export type PressableProps = AriaPressableProps &
  PressEventHandlers & {
    /**
     * Opt out of handled keyboard activation: let the native click happen
     * (submit/navigation/selection) and fire `onPress` exactly once at
     * keydown. Consumers must not duplicate the action across channels:
     * put the action in `onPress` XOR the native handler. Programmatic
     * `.click()` (detail 0) will not fire `onPress` in this mode.
     */
    nativePress?: boolean;
  };
```

`PRESSABLE_PROPS` gains `'nativePress'` after the existing spreads; downstream prop-key lists that spread `PRESSABLE_PROPS` (`Button`, headless/standard `Link`, `NavLink`) inherit it with no edits.

### Changes to Computations

```ts
const onClick = (ev: MouseEvent) => {
  if (locals.disabled) {
    ev.preventDefault();
    return;
  }
  // In nativePress mode a keyboard activation already fired onPress at
  // keydown; the following native click (detail 0) must not fire it again.
  // Its native side-effects (submit, navigation) still happen.
  if (locals.nativePress && ev.detail === 0) {
    return;
  }
  locals.onPress?.(ev);
};

const onKeyDown = (ev: KeyboardEvent) => {
  if (locals.disabled) {
    return;
  }
  if (ev.key === 'Enter' || ev.key === ' ') {
    // Prevent the native click that follows Enter (and Space on a button)
    // from dispatching onPress a second time. In nativePress mode the
    // native click is allowed through so its side-effects happen; the
    // onClick detail guard above suppresses the duplicate onPress.
    if (!locals.nativePress) {
      ev.preventDefault();
    }
    ev.stopImmediatePropagation();
    locals.onPress?.(ev);
  }
};
```

Disabled handling is unchanged in both modes (click `preventDefault` + return; keydown return). `stopImmediatePropagation()` at keydown is retained in native mode (semantics per accepted design; formatting braces may differ from the design snippet, semantics must not).

### Changes to Composition

None inside `createPressable` (still composes `createAriaPressable` only). Call-site composition changes are the three opt-ins listed under Impact.

### Changes to Styles

None.

### Changes to API

`PressableAPI` / `GenericPressableAPI` unchanged (`$root` still `{ onClick, onKeyDown }` over the aria root). No new members.

### Other Changes

- Consumer contract (must be documented wherever `nativePress` is exposed): in native mode `onPress` fires exactly once, at keydown; native click side-effects still happen; consumers must **not** duplicate the action across channels (action in `onPress` XOR native handler — submit, `href` navigation, radio `onInput`); `onPress` used for logging/focus side-effects is safe (fires once). Programmatic `.click()` (`detail === 0`) will not fire `onPress` in native mode — known edge, accepted. Space fires `onPress` at keydown, not at native keyup timing — known deviation, accepted for this change.
- Known suspicious edges to keep visible (not hidden by this spec): anchor Space natively scrolls rather than activating, yet native mode still fires `onPress` at Space keydown — link consumers relying on `onPress` for the action must keep handled mode; the `detail === 0` guard conflates keyboard-originated clicks with programmatic/assistive `.click()`.

## Contract

| Activation                           | Handled mode (`nativePress` falsy, default)                               | Native mode (`nativePress: true`)                                                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Mouse click (`detail > 0`)           | `onPress` once (click); no native side-effect suppression beyond handlers | `onPress` once (click) **plus** native side-effects — consumer must not duplicate the action                                             |
| Enter keydown                        | `preventDefault` (native click suppressed); `onPress` once at keydown     | No `preventDefault`; `onPress` once at keydown; native click (`detail 0`) follows — side-effects happen, re-fire suppressed              |
| Space keydown                        | `preventDefault`; `onPress` once at keydown                               | No `preventDefault`; `onPress` once at keydown (not native keyup timing); native click/selection follows where the element generates one |
| Programmatic `.click()` (`detail 0`) | `onPress` once (click)                                                    | `onPress` **not** fired; native side-effects only — documented edge                                                                      |
| Disabled                             | No `onPress`; click `preventDefault`                                      | Same as handled mode                                                                                                                     |

Exactly-once invariant: for any single activation (mouse, Enter, Space), `onPress` fires at most once in both modes, and exactly once for mouse/Enter/Space in handled mode and for mouse/Enter/Space/keydown in native mode.
