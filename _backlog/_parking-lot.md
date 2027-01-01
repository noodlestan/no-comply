# Parking Lot

## ACTIONABLE

- Execute in priority order (records in `$PROJECT/_roadmap/3-now/`): 1) `demo-infrastructure-reliability` — `meta.json` dev-server crashes first; 2) `signup-demo-completion` — validation encapsulation, Select fix, signup finish; 3) `dialog-feedback-components` — Callout/Toast colours, Dialog composables.
- Make two Badge palette colours distinct in value (two are too close).
- Add bottom spacing between the playground Source/preview/html tabs and the component.

## UNKNOWN

- Are the signup screen's text inputs consistent in focus/size appearance?
- Should an invalid submit show a form-level message with a link focusing the first invalid input?
- Are any `_backlog/7-backlog/` legacy task drafts trustworthy, or should the whole tree be archived? (Treat as untrusted until decided.)

## BLOCKER

- Demo testing blocked by dev-server `meta.json` crashes because `build:clean`/`extract` cycles temporarily delete `dist/meta.json` while the server runs — Plan `fix-dev-server-meta-json` (Milestone `demo-infrastructure-reliability`).
