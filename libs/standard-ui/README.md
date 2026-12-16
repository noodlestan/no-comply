# @no-comply/standard-ui

> Themeable component library built with [@no-comply](https://no-comply.noodlestan.org/), [SolidJS](https://www.solidjs.com/) and modern CSS.

This package is part of the [@no-comply](../../README.md) project.

## `ModalDialog` portal contract

`ModalDialog` renders a native `<dialog>` and opens it with `showModal()`.
The browser's **top layer** is the stacking mechanism, so portalling is not
needed for z-index correctness. `portal` is therefore an opt-in escape hatch:

- **`portal` (default `false`)** — the dialog renders in place, at its normal
  DOM position. The top layer still lifts it above the page while open.
- **`portal: true`** — the dialog is portalled into `document.body` via
  `Portal`. Opt in to escape ancestor CSS inheritance and to prevent an inner
  submit button from accidentally submitting an outer `<form>` when the dialog
  is nested in a form.

`ModalContextProvider` wraps the children in both modes, so `useModal()`
resolves to the same modal context inside dialog children either way.

## Development

Make sure you read the [@no-comply README](../../README.md) first.

### Build Targets

This library is packaged for use in bundlers such as Vite and Astro. The main entry point is the Typescript source code.

### Scripts

- **$** `npm run dev` - uses `Vite` to (re)build on changes
- **$** `npm run build` - uses `Vite` to do produce a dry build in `dist/`.
- **$** `npm run lint` / `npm run lint:fix` - uses [@noodlestan/eslint-config](https://www.npmjs.com/package/@noodlestan/eslint-config).

## License

Copyright (c) 2025 [Noodlestan](https://noodlestan.org/).

Published under a [MIT license](https://noodlestan.mit-license.org/).
