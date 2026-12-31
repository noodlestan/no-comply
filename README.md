# No Comply

> Context-aware UI system built with SolidJS and modern CSS.

SolidJS layered library ecosystem spanning foundational types, accessibility primitives, contexts and services, composable controllers, a themeable component library, and developer tooling.

**Keywords:** solidjs, ui, components, component-library.

## Packages

### Libraries

- [@no-comply/solid-primitives](./libs/solid-primitives/README.md) — Types and prop helpers.
- [@no-comply/solid-accessibility](./libs/solid-accessibility/README.md) — Types, and role controllers.
- [@no-comply/solid-contexts](./libs/solid-contexts/README.md) — Contexts, services and providers for building apps.
- [@no-comply/solid-composables](./libs/solid-composables/README.md) — Controllers, mixins and unstyled components.
- [@no-comply/standard-ui](./libs/standard-ui/README.md) — Themeable component library.
- [@no-comply/solid-dev-tools](./libs/solid-dev-tools/README.md) — WIP debug/instrumentation tools.

### Apps

- [@no-comply/standard-ui-demo](./apps/standard-ui-demo/README.md) — Demo application and documentation.

### Supporting libraries

- [@no-comply/meta](./libs/meta/README.md) — Purrception types, services, helpers (private, not published).

### CLI

- [@no-comply/meta-extract](./cli/meta-extract/README.md) — (CLI) orchestrate extraction.
- [@no-comply/mybin](./cli/mybin/README.md) — Workspace tools.

## Development

### Scripts

- **$** `npm run turbo build` — Build all packages.
- **$** `npm run turbo test` — Run tests in all packages.
- **$** `npm run turbo lint` — Lint all packages (Prettier + ESLint).
- **$** `npm run ci` — Run all CI scripts in all packages.
- **$** `npm run peer:check` — Enforce Noodlestan Commons conventions.

## License

MIT License

Copyright (c) 2025 Noodlestan https://noodlestan.org/

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
