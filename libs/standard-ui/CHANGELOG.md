# CHANGELOG

## 0.0.13

### Fixed

- Import mixin props directly instead of through cross-domain barrels in `constants` modules, preventing undefined bindings at module-evaluation time under Vite-node SSR interop.

### Tooling

- Add a `dep-check` gate (dependency-cruiser) to flag runtime cross-domain barrel imports in `constants` modules and to keep circular dependencies visible.

## 0.0.12

### Added

- **Modal dialog:** Expose `portal`, `trapFocus`, and dismissal props; center the native dialog, style `::backdrop`, use viewport-height sizes, and share `aria-labelledby` with the visible label.

### Refactored

- Update `CloseButton` and `Form` types.
