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

## Dismissal props

`ModalDialog` exposes three dismissal controls. `escapeDismisses` and
`clickOutsideDismisses` default to `true`; `sticky` defaults to `false`:

- **`sticky`** — when set, suppresses the current Escape close request while the
  dialog stays open; explicit `close()` (for example a Confirm or Cancel button)
  still works.
- **`escapeDismisses`** — set to `false` to suppress the Escape close request. It
  is an independent opt-out with the same effect as `sticky`: either flag alone
  suppresses Escape, with no precedence between them. Setting both is equivalent
  to setting one.
- **`clickOutsideDismisses`** — set to `false` to disable backdrop dismissal.
  An "outside click" is a click whose coordinates fall outside the dialog's
  bounding rectangle. Native backdrop clicks target the `<dialog>` element but
  land outside that rectangle, so they dismiss by default. Clicks inside the
  rectangle — on dialog content or on empty dialog surface — never dismiss,
  regardless of this flag.

Escape suppression calls `preventDefault()` on the native `cancel` event, so it
prevents only the current platform close request. Per native `cancel` semantics,
a repeated Escape without fresh user activation is not cancelable and will close
the dialog. `sticky` is unchanged: it remains an independent opt-out with the
same effect as `escapeDismisses={false}`.

`onClose` fires when the dialog actually closes. `onCancel` fires **only for an
unsuppressed Escape close request**; when Escape is suppressed by `sticky` or
`escapeDismisses={false}`, `onCancel` does not fire. This keeps callbacks aligned
with real dismissals, like `onClose` and `onOpenChange`. Use an explicit close
action for a reliable dismissal of a sticky or Escape-opted-out dialog.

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
