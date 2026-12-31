# Parking Lot

## ACTIONABLE

- Resume `signup-screen-review` from `$PROJECT/_backlog/3-now/plan-signup-screen-review/` in 2027: investigate/fix Enter/Space on the submit button not submitting, finish the submit-size remainder, then refine the `encapsulate-field-validation-rules` proto-iteration (fields own their validation rules; form keeps only form-level cross-field feedback). `FieldFeedback` colour work is `DONE`.
- Make two Badge palette colours distinct in value (two are too close).
- Fix the visual breakage in the dropdown selector.
- Add bottom spacing between the playground Source/preview/html tabs and the component.
- Fix demo dev-server crashes: `npm run dev` in `$APP_DEMO` usually crashes/needs restarting when agents run `npm run ci`, pre-commit hooks, or `build:clean`, because a `meta.json` file temporarily disappears; make the meta file not a hard build requirement (e.g. load it asynchronously). Pointer: `$WORKSPACE/checkouts/artificials-web` consumes similar meta files (Astro SSG — note the SSG difference).

## UNKNOWN

- Are the signup screen's text inputs consistent in focus/size appearance?
- Should an invalid submit show a form-level message with a link focusing the first invalid input?
- Feedback variant vocabulary: `passive | info | success | warning | error`, or existing `Callout`/`ToastMessage` `danger`?

## BLOCKER
