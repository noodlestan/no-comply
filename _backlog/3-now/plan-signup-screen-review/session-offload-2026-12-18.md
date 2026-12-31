# Session Offload: Signup Screen Review — 2026-12-18

**Continues Monday.** This captures the session state; it is not a plan.

> **Update 2026-12-31 (supersedes the state below):** the staged changes were committed as `c0c105e` (iterations 1–2 delivered). Plan `field-feedback` is `DONE` — feedback now renders red via `FieldFeedback` in all three fields. This plan moved to `_backlog/3-now/`; still open: submit-button size, field-validation encapsulation (proto-iteration in the plan), and the unchecked findings below (text-input focus/size, invalid-form message, feedback variant vocabulary). Resume from the parking lot (`_backlog/_parking-lot.md`).

## Where state lives

- Repository: `$PROJECT`, branch `main`, 16 commits ahead of `origin/main`, nothing pushed.
- Plan: `$PLAN/plan.md` (`signup-screen-review`, `READY`, 3 iterations).
- Working tree: **staged, uncommitted** changes for iterations 1–2; iteration 3 was interrupted before completing.
- Runs with `NOCOMMIT` policy by request, so the user can keep coding before committing.

## Staged changes (uncommitted)

| Area                              | Files                                                                                                                            |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Validation/feedback (iteration 1) | `SignupForm.tsx`, `mockSubmit.tsx`, `types.ts`, `CreateUsernameField.tsx`, `CreatePasswordField.tsx`, `ConfirmPasswordField.tsx` |
| Screens split (iteration 2)       | `AppHomeScreen.tsx`, `AppScreenLayout/`, `SignupScreen/`, `HomeScreen/`, `pages/index.ts`; deleted `SignupPage/`                 |
| Shared library                    | `libs/solid-composables/src/input/controllers/TextInputValue/` (`constants.ts`, `createTextInputValue.tsx`, `types.ts`)          |

Workers used: `agent-worker` on Iceman Contributor Free (`opencode-go/iceman-contributor-free`).

## Review state (open findings from the user)

- [ ] **Submit button still small** — needs a larger size inside its flex row.
- [ ] **Confirm password still not validated** — equality rule not effective in practice.
- [ ] **Feedback still not red** — current implementation uses `hsla(var(...))` in an inline style. Required approach: a separate component with its own SCSS module using colour functions; later promote to a library feedback component with an opt-in triangle sign.
- [ ] **Text inputs** — reviewed during the session; re-check their focus/size consistency.
- [ ] **Invalid-form message after submit** — when the form is invalid, show a message (possibly `ToastMessage` feedback) after the submit button, with a link that focuses the first invalid input.
- [ ] **Select still visually broken** — believed already planned; see `$PROJECT/_backlog/6-plan` and the parking lot.
- [ ] **Feedback variant vocabulary** — `CalloutVariant` and `ToastMessageVariant` are both `"passive" | "info" | "warning" | "danger"`, but feedback outcomes should be `passive | info | success | warning | error`. Open question: are there distinct types for these? Do not assume; investigate Monday.

## Decisions taken this session

- Username minimum length stays **3** characters.
- Copy approved: info banner "This form is bogus. Nothing leaves the browser."; headings "Signup"/"Home"; message "Welcome"; info toast "Signup completed successfully."; semantic error "Could not submit the form. Please try again.".
- `Quit` only on the Home screen, inside a `Flex direction="row"`; no always-visible QUIT.
- Validation gates the signed-in state (supersedes unconditional demo success).
- Commit policy `NOCOMMIT` for these iterations.

## Release state

- Release commits for `0.0.12` exist locally (`solid-contexts`, `solid-composables`, `standard-ui`, `solid-dev-tools`, plus lockfile).
- **Not published**; the user handles publishing elsewhere.
- The staged `solid-composables` `TextInputValue` change came **after** those release commits, so it is not in the `0.0.12` sources unless folded in or released again.

## Next steps Monday

1. Review all staged changes (`git diff --cached`).
2. Finish iteration 3: red feedback through a dedicated SCSS-module component, larger submit button.
3. Confirm-password validation and the invalid-form message with focus link.
4. Draft the `fix-select` plan (size, provider, padding, focus styles).
5. Reconcile the post-release `solid-composables` change with the `0.0.12` publish.
6. Decide the feedback variant vocabulary and whether a library feedback component is warranted.
