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

- **`sticky`** — when set, suppresses the current native `cancel` (Escape close)
  request with `preventDefault()`, so the dialog stays open. Its native
  one-request behaviour is deliberately unchanged; explicit `close()` (for
  example a Confirm or Cancel button) still works.
- **`escapeDismisses`** — set to `false` to block the Escape key entirely. The
  headless controller intercepts the Escape `keydown` with `preventDefault()` and
  `stopImmediatePropagation()` before the browser can produce a native `cancel`,
  so repeated Escape presses never dismiss the dialog. This is **not** the same
  as `sticky`, which only suppresses one native close request; the two flags are
  independent and setting both does not change either contract.
- **`clickOutsideDismisses`** — set to `false` to disable backdrop dismissal.
  An "outside click" is a click whose coordinates fall outside the dialog's
  bounding rectangle. Native backdrop clicks target the `<dialog>` element but
  land outside that rectangle, so they dismiss by default. Clicks inside the
  rectangle — on dialog content or on empty dialog surface — never dismiss,
  regardless of this flag.

`sticky` keeps native semantics: it calls `preventDefault()` on the current
`cancel` event, so that request is suppressed while the dialog remains open.
`escapeDismisses={false}` never relies on `cancel` — it blocks the key itself, so
repeated Escape cannot reach native cancellation regardless of user activation.

`onClose` fires when the dialog actually closes. `onCancel` fires **only for an
unsuppressed native `cancel` event**: the request suppressed by `sticky` does not
fire it, and `escapeDismisses={false}` generates no `cancel` for the blocked key,
so it does not fire either. This keeps callbacks aligned with real dismissals,
like `onClose` and `onOpenChange`. Use an explicit close action for a reliable
dismissal of a sticky or Escape-opted-out dialog.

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

Published under an [MIT license](https://noodlestan.mit-license.org/).
