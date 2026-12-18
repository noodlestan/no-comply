# CHANGELOG

## 0.0.12

### Added

- **Modal dialog:** Delegate Escape and focus to native `showModal()`; add opt-in `trapFocus` and `portal`; remove custom key handlers and the stacking data attribute.
- **Form and field:** Prevent native submit default; sync field validity from input; forward the `TextInputValue` `type` (password).

### Fixed

- **Pressable:** Prevent the duplicate `onPress` that Enter caused on native buttons.
