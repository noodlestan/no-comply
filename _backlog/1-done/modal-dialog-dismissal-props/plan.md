# Plan: Add ModalDialog Dismissal Props

**ID:** `modal-dialog-dismissal-props`

**Status:** `DONE`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Give consumers explicit control over Escape and outside-click dismissal on `ModalDialog`, preserving the existing `sticky` behaviour.

**Description:** Add `escapeDismisses` and `clickOutsideDismisses` props, both defaulting to `true`, with native-event implementations, tests, playground previews, and one fix iteration for semantics that are entirely local to this code.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable         | Resolved Path                                           | Purpose                               |
| ---------------- | ------------------------------------------------------- | ------------------------------------- |
| `$WORKSPACE`     | Current working directory                               | Workspace root directory.             |
| `$DOMAINS`       | `$WORKSPACE/.agents/domains`                            | Agent context files.                  |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                        | Repository root for all code changes. |
| `$PLAN`          | `$PROJECT/_backlog/1-done/modal-dialog-dismissal-props` | Plan, instructions, and reports.      |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                          | Modal dismissal context and options.  |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables`                       | Headless dialog controller.           |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                             | `ModalDialog` props and docs.         |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                        | Playground examples.                  |

## Summary

Add two opt-out dismissal props to `ModalDialog` so Escape and outside clicks can be disabled independently. `sticky` stays unchanged. The work spans the modal context, headless controller, Standard UI surface, and demo.

## Scope

Work spans four packages in `$PROJECT`; `$MODAL_CONTEXT` owns dismissal logic, `$COMPOSABLES` owns prop composition, `$STANDARD_UI` owns the public props, and `$DEMO` provides previews.

### (Scope) Package: Solid Contexts

**Record:** `$MODAL_CONTEXT/_records/package.art`

**Role:** — Dismissal semantics changed.

**Changes:**

- Add `escapeDismisses?: boolean` and `clickOutsideDismisses?: boolean` to `ModalContextOptions`, defaulting to `true`.
- Implement Escape suppression in `handleCancel`; implement outside-click detection on the dialog element.
- Keep `onCancel`/`onClose`/`onOpenChange` semantics consistent with suppressed dismissals.

**Dependencies:**

- None.

### (Scope) Package: Solid Composables

**Record:** `$COMPOSABLES/_records/package.art`

**Role:** — Headless controller prop composition.

**Changes:**

- Add the new props to `ModalDialogProps` and `MODAL_DIALOG_PROPS`.
- Compose the outside-click handler on the dialog root without reintroducing a custom focus trap or Escape key handler.

**Dependencies:**

- Dismissal semantics in `$MODAL_CONTEXT`.

### (Scope) Package: Standard UI

**Record:** `$STANDARD_UI/_records/package.art`

**Role:** — Public `ModalDialog` API and docs.

**Changes:**

- Expose and document the two props with their defaults.

**Dependencies:**

- Headless props in `$COMPOSABLES`.

### (Scope) Application: Standard UI Demo

**Record:** `$DEMO/_records/package.art`

**Role:** — Preview and verification surface.

**Changes:**

- Add playground examples for each prop, on and off, keeping `tsx-view-target` on `ModalDialog` and `children={…}` render props.
- Verify Escape and outside-click behaviour in the browser after each iteration.

**Dependencies:**

- Public props in `$STANDARD_UI`.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in the `$PROJECT` checkout across the four scoped packages, with `/features/components/ModalDialog#main` as the preview surface.

## Context

### Upstream Work

- Plan: `modal-dialog-native-api` – `$PROJECT/_backlog/1-done/modal-dialog-native-api/plan.md` — established the native lifecycle that these props extend.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.
- `render-template` – `$WORKSPACE/.agents/skills/render-template/SKILL.md` — rendering instruction files.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`
- Commits – `$DOMAINS/commits/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$MODAL_CONTEXT/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Items:

| Iteration / Instructions                      | Status |
| --------------------------------------------- | ------ |
| Iteration: Build Escape Dismisses Prop        | `DONE` |
| Iteration: Build Click Outside Dismisses Prop | `DONE` |
| Iteration: Fix Dismissal Semantics            | `DONE` |

### Iteration: Build Escape Dismisses Prop

**Id:** `build-escape-dismisses`

**Status:** `DONE`

**Purpose:** Let consumers disable Escape dismissal without changing `sticky`.

**Description:** Add `escapeDismisses` (default `true`) through context, controller, component props, tests, and a playground example.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Add `escapeDismisses?: boolean` to `$MODAL_CONTEXT/src/modals/contexts/Modal/types.ts` and prop keys.
- In `createModalContext.handleCancel`, call `ev.preventDefault()` when `escapeDismisses === false`; retain the existing `sticky()` guard unchanged.
- Add the prop to `$COMPOSABLES` and `$STANDARD_UI` prop types/keys and forward it.
- Add a `$DEMO` example with `escapeDismisses={false}` and verify Escape does not close while Confirm/Cancel still do.
- Add regression tests for default `true`, opt-out `false`, and interaction with `sticky`.

**Instructions:** `./instructions/build-escape-dismisses.md`

**Dependencies:**

- None.

#### Commits:

| ID                       | Repository / Checkout / Branch                               | Policy   | Hash    | Status      |
| ------------------------ | ------------------------------------------------------------ | -------- | ------- | ----------- |
| `build-escape-dismisses` | No Comply / `$PROJECT` / `temp/modal-dialog-dismissal-props` | `NOPUSH` | d099477 | `COMMITTED` |

##### Commit: build-escape-dismisses

**Repository:** No Comply

**Message:**

build(modal-dialog): Add escapeDismisses prop.

### Iteration: Build Click Outside Dismisses Prop

**Id:** `build-click-outside-dismisses`

**Status:** `DONE`

**Purpose:** Let consumers disable light-dismiss behaviour for clicks on the backdrop area.

**Description:** Add `clickOutsideDismisses` (default `true`) with native dialog click detection, tests, and a playground example.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Add `clickOutsideDismisses?: boolean` to `$MODAL_CONTEXT` options/types and prop keys.
- Register a `click` listener on the dialog element that calls `close()` only when the event target is the dialog itself and the prop is not `false`.
- Add the prop through `$COMPOSABLES` and `$STANDARD_UI` prop types/keys.
- Add a `$DEMO` example with `clickOutsideDismisses={false}`; verify clicking the backdrop area leaves the dialog open and explicit close still works.
- Add regression tests for default `true`, opt-out `false`, and clicks on dialog content.

**Instructions:** `./instructions/build-click-outside-dismisses.md`

**Dependencies:**

- Build Escape Dismisses Prop.

#### Commits:

| ID                              | Repository / Checkout / Branch                               | Policy   | Hash    | Status      |
| ------------------------------- | ------------------------------------------------------------ | -------- | ------- | ----------- |
| `build-click-outside-dismisses` | No Comply / `$PROJECT` / `temp/modal-dialog-dismissal-props` | `NOPUSH` | 464711c | `COMMITTED` |

##### Commit: build-click-outside-dismisses

**Repository:** No Comply

**Message:**

build(modal-dialog): Add clickOutsideDismisses prop.

### Iteration: Fix Dismissal Semantics

**Id:** `fix-dismissal-semantics`

**Status:** `DONE`

**Purpose:** Resolve interactions between `sticky`, the two new flags, and dismissal callbacks.

**Description:** Local fix iteration covering precedence, callback behaviour, and documentation for the dismissal API.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Changes:**

- Define precedence when `sticky` and `escapeDismisses={false}` are both set; document the chosen rule.
- Decide whether `onCancel` fires when Escape is suppressed; keep behaviour consistent and tested.
- Document all dismissal props in `$STANDARD_UI` and `$MODAL_CONTEXT` JSDoc.
- Re-run the playground examples for all prop combinations.

**Instructions:** `./instructions/fix-dismissal-semantics.md`

**Dependencies:**

- Build Click Outside Dismisses Prop.

#### Commits:

| ID                        | Repository / Checkout / Branch                               | Policy   | Hash    | Status      |
| ------------------------- | ------------------------------------------------------------ | -------- | ------- | ----------- |
| `fix-dismissal-semantics` | No Comply / `$PROJECT` / `temp/modal-dialog-dismissal-props` | `NOPUSH` | 2a65bb5 | `COMMITTED` |

##### Commit: fix-dismissal-semantics

**Repository:** No Comply

**Message:**

fix(modal-dialog): Align sticky and dismissal flag semantics.

---

## Work

### Next

Plan the iterations to `READY` and write self-contained instructions, starting with `build-escape-dismisses`.

### Blockers

- None.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from the package being changed.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each scoped package; rebuild `$DEMO` and verify the playground route after every iteration.

---

## Coordination

### Not In Scope

- **Sticky behaviour changes** — `sticky` stays exactly as implemented.
- **Visual appearance** — centering, backdrop, and labels belong to `modal-dialog-appearance-and-demo`.

### Evidence

- **Escape opt-out preview** — `escapeDismisses={false}` keeps the dialog open on Escape but allows Confirm/Cancel.
- **Outside-click opt-out preview** — `clickOutsideDismisses={false}` keeps the dialog open on backdrop clicks.
- **Defaults** — both props default to `true`, verified in the playground and by tests.
- **`npm run ci` passes** in all four scoped packages.

### Findings

- Native `<dialog>` does not light-dismiss on outside click; this must be implemented explicitly.
- `sticky` currently suppresses one platform close request via `cancel.preventDefault()`; a second Escape closes because a subsequent close request lacks fresh user activation.
- Repeated-Escape semantics are intentionally retained per user decision.

### Decisions

- **Both new props default to `true`** to preserve current behaviour.
- **`sticky` is unchanged** and remains independent of the new flags.
- **Build commits** are used for both new props.
- **One local fix iteration** handles semantics entirely internal to this code.

### Knowledge to Update

- `$STANDARD_UI/README.md` — document the two new props.

### Follow Ups

- Visual and demo fixes are tracked in `modal-dialog-appearance-and-demo`.
- **`onDiscard` has no producer** — its removal from `MODAL_DIALOG_PROPS` and demo call sites is tracked in `modal-dialog-appearance-and-demo` iteration `fix-demo-harness`.
- **`escapeDismisses={false}` only suppresses one Escape** — corrective plan `escape-dismisses-keyboard-guard`.
- **Empty dialog surface counts as outside click** — corrective plan `click-outside-boundary`.

### Feedback

- None.
