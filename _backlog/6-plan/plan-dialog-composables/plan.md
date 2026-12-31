# Plan: Design and Build Dialog Composables

**ID:** `dialog-composables`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Establish a composable layer for building consistent dialog content and action layouts on top of the native `ModalDialog` API.

**Description:** Explore the desired Dialog composable API before committing to names or contracts, then implement the agreed layout and confirmation/action compositions, including a deliberate strategy for propagating the parent dialog's size to its children.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                      | Purpose                                                   |
| ---------------------- | -------------------------------------------------- | --------------------------------------------------------- |
| `$WORKSPACE`           | Current working directory                          | Workspace root directory.                                 |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                       | Agent context, workflows, and templates.                  |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                   | Repository root.                                          |
| `$PLAN`                | `$PROJECT/_backlog/6-plan/plan-dialog-composables` | Plan, instructions, and reports.                          |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                        | Public Dialog composables and styles.                     |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                  | Shared headless composition or context API if needed.     |
| `$PACKAGE_CONTEXTS`    | `$PROJECT/libs/solid-contexts`                     | Dialog context and reactive size propagation if selected. |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                   | Playground previews and usage examples.                   |

## Summary

Create a cohesive composition layer for common dialog content while preserving native `ModalDialog` as the lifecycle and accessibility foundation. First resolve API responsibilities, naming, content slots, and parent-size propagation; only then implement the agreed primitives and preview concrete use cases.

## Scope

The scope is limited to Dialog-related composition used inside `ModalDialog`; this does not replace the native dialog component or redesign its lifecycle.

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — Candidate public Dialog layout and action components.

**Partial:**

- `path` — `$PACKAGE_STANDARD_UI`
- `canonicalName` — `@no-comply/standard-ui`

**Changes:**

- Decide whether a layout primitive (working name `DialogLayout`) owns flex direction, padding, size, optional heading, icon, and top-right close action.
- Decide whether a confirmation/action primitive (working name `DialogConfirmCancel`) owns question content and confirm/cancel controls, or whether that is better expressed by layout slots and caller-provided children.
- Implement only names and props chosen by the design iteration.

**Dependencies:**

- API design iteration.

### (Scope) Package: Solid Composables

**Record:** `$PACKAGE_COMPOSABLES/_records/package.art`

**Role:** — Shared dialog context/composition support, if required by the design.

**Partial:**

- `path` — `$PACKAGE_COMPOSABLES`
- `canonicalName` — `@no-comply/solid-composables`

**Changes:**

- Evaluate the existing modal context and composable boundaries before placing new APIs here.
- Add headless ownership only if the design requires reusable behavior beyond Standard UI rendering.

**Dependencies:**

- API design decision.

### (Scope) Package: Solid Contexts

**Record:** `$PACKAGE_CONTEXTS/_records/package.art`

**Role:** — Reactive dialog-size propagation may require context support.

**Partial:**

- `path` — `$PACKAGE_CONTEXTS`
- `canonicalName` — `@no-comply/solid-contexts`

**Changes:**

- Investigate whether current `ModalContext` is the appropriate owner for reactive dialog size or whether the value belongs in a Standard UI provider/context.
- Change this package only if the design iteration selects a context-owned reactive value.

**Dependencies:**

- API design decision.

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Demonstrates the chosen API in realistic use cases.

**Partial:**

- `path` — `$APP_DEMO`
- `canonicalName` — `@no-comply/standard-ui-demo`

**Changes:**

- Add a basic content layout preview.
- Add a confirm/cancel question preview using the agreed component composition.
- Demonstrate parent-size propagation if it is included in the public API.

**Dependencies:**

- Chosen public API in Standard UI.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; code changes are in `$PROJECT`. The generic component playground is the browser-preview surface, using its metadata-driven examples and keeping `tsx-view-target` on the component under test.

## Context

### Upstream Work

- Plan: `modal-dialog-native-api` – `$PROJECT/_backlog/1-done/modal-dialog-native-api/plan.md` — established the native `ModalDialog` foundation.
- Plan: `modal-dialog-demo-corrections` – `$PROJECT/_backlog/1-done/modal-dialog-demo-corrections/plan.md` — clarified the current dialog demo patterns.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — refine API decisions and iterations.
- `render-template` – `$WORKSPACE/.agents/skills/render-template/SKILL.md` — render instructions when iterations become READY.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`
- Commits – `$DOMAINS/commits/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$PACKAGE_STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$PACKAGE_COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$PACKAGE_CONTEXTS/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Items:

| Iteration / Instructions                    | Status  |
| ------------------------------------------- | ------- |
| Iteration: Design Dialog Composition API    | `DRAFT` |
| Iteration: Build Dialog Layout Primitive    | `DRAFT` |
| Iteration: Build Confirm/Cancel Composition | `DRAFT` |
| Iteration: Propagate Parent Dialog Size     | `DRAFT` |
| Iteration: Showcase Dialog Compositions     | `DRAFT` |

### Iteration: Design Dialog Composition API

**Id:** `design-dialog-composition-api`

**Status:** `DRAFT`

**Purpose:** Decide public responsibilities, naming, composition, and size propagation before implementation.

**Description:** A design-first iteration that compares minimal composable primitives with a higher-level layout/action bundle, then records a concrete public API proposal.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Inspect current `ModalDialog`, `Surface`, `Flex`, `Display`, `Icon`, `CloseButton`, `Button`, and `ModalContext` APIs and how they compose.
- Evaluate candidate roles without treating `DialogLayout` or `DialogConfirmCancel` as settled names:
  - Layout: flex/padding defaults, optional size, optional heading, optional icon, optional top-right close action, and a slot for caller-owned content.
  - Confirmation: question/content plus confirm/cancel actions; decide whether it is a separate composable or a layout recipe/example using lower-level primitives.
- Compare size propagation alternatives:
  1. expose a reactive size accessor in modal context/provider for descendants;
  2. pass a size render prop from `ModalDialog`;
  3. avoid propagation and require explicit size at the layout component.
- Assess reactivity, ownership, context coupling, nested-dialog behavior, API discoverability, and TypeScript ergonomics for each alternative.
- Produce a design note/spec with selected names, responsibilities, props/slots, close semantics, size propagation choice, accessibility requirements, and at least one TSX usage example.
- Browser-preview gate: render the proposed API using a temporary example or documentation-only composition so the user can assess ergonomics before implementation.
- Leave the plan's build iterations as DRAFT until the design outcome has been reviewed and the names/contracts selected.

**Dependencies:**

- None.

### Iteration: Build Dialog Layout Primitive

**Id:** `build-dialog-layout`

**Status:** `DRAFT`

**Purpose:** Implement the agreed reusable layout for dialog heading, optional icon/close action, and caller content.

**Description:** Build the layout API selected by the design iteration; the working name `DialogLayout` is provisional.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Implement the layout component and styles in `$PACKAGE_STANDARD_UI` according to the accepted design decision.
- Ensure optional heading and icon have deliberate accessible labeling behavior.
- Ensure a top-right close action is a `CloseButton` with an accessible label and calls native `dialog.context.close()` through the agreed context/render-prop contract.
- Add a playground example with a realistic dialog body and verify small/medium/large behavior.

**Dependencies:**

- Design Dialog Composition API.

#### Commits:

| ID                    | Repository / Checkout / Branch                     | Policy   | Hash  | Status     |
| --------------------- | -------------------------------------------------- | -------- | ----- | ---------- |
| `build-dialog-layout` | No Comply / `$PROJECT` / `temp/dialog-composables` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: build-dialog-layout

**Repository:** No Comply

**Message:**

build(dialog-composables): Add the agreed dialog layout primitive.

### Iteration: Build Confirm/Cancel Composition

**Id:** `build-confirm-cancel-composition`

**Status:** `DRAFT`

**Purpose:** Provide a consistent confirmation dialog composition with explicit confirm and cancel actions.

**Description:** Implement the confirm/cancel API only after the design iteration chooses whether it is a component or a documented composition recipe; `DialogConfirmCancel` is a provisional name.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Implement the accepted API using the agreed content and action slots/props.
- Ensure Confirm and Cancel callback/close ordering is explicit and correctly typed.
- Ensure dialog dismissal (`Escape`, outside click, sticky flags) remains controlled by `ModalDialog`, without duplicate state ownership.
- Add a playground example phrased as a concrete question and verify callbacks, cancel, and reopen.

**Dependencies:**

- Design Dialog Composition API.
- Build Dialog Layout Primitive if the design selects it as a dependency.

#### Commits:

| ID                                 | Repository / Checkout / Branch                     | Policy   | Hash  | Status     |
| ---------------------------------- | -------------------------------------------------- | -------- | ----- | ---------- |
| `build-confirm-cancel-composition` | No Comply / `$PROJECT` / `temp/dialog-composables` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: build-confirm-cancel-composition

**Repository:** No Comply

**Message:**

build(dialog-composables): Add the agreed confirm/cancel composition.

### Iteration: Propagate Parent Dialog Size

**Id:** `propagate-parent-dialog-size`

**Status:** `DRAFT`

**Purpose:** Make parent `ModalDialog` size available to child dialog compositions if the design chooses propagation.

**Description:** Conditional implementation of the selected reactive size contract; omit or mark this iteration unnecessary if explicit child sizing is chosen instead.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- If selected, expose the modal's current size as a reactive accessor at the chosen owner boundary (modal context/provider or `ModalDialog` render prop).
- Define behavior for nested dialogs and for size changes while open.
- Consume the propagated size in the agreed layout primitive without requiring duplicate props at every child.
- Add a playground example that changes parent size and shows the child composition receiving the updated size.
- If design selects no propagation, replace this iteration with a documented decision and remove its commit blueprint before marking it READY.

**Dependencies:**

- Design Dialog Composition API.
- Build Dialog Layout Primitive if the selected API consumes size.

#### Commits:

| ID                             | Repository / Checkout / Branch                     | Policy   | Hash  | Status     |
| ------------------------------ | -------------------------------------------------- | -------- | ----- | ---------- |
| `propagate-parent-dialog-size` | No Comply / `$PROJECT` / `temp/dialog-composables` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: propagate-parent-dialog-size

**Repository:** No Comply

**Message:**

build(dialog-composables): Propagate parent dialog size reactively.

### Iteration: Showcase Dialog Compositions

**Id:** `showcase-dialog-compositions`

**Status:** `DRAFT`

**Purpose:** Document the selected Dialog composables through concrete usage examples and API documentation.

**Description:** Add the final generic-playground examples, public docs, and validation for the agreed composition API.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Add generic metadata-driven playground examples with `tsx-view-target` on each public component and render-prop `children={…}` where required.
- Add a basic layout use case and a confirm/cancel confirmation use case.
- Explain selected size-propagation behavior and component roles in component API docs / README.
- Verify accessibility labels, keyboard interactions, callback ordering, and responsive sizes in-browser.
- Run CI in every touched package.

**Dependencies:**

- All selected build iterations.

#### Commits:

| ID                             | Repository / Checkout / Branch                     | Policy   | Hash  | Status     |
| ------------------------------ | -------------------------------------------------- | -------- | ----- | ---------- |
| `showcase-dialog-compositions` | No Comply / `$PROJECT` / `temp/dialog-composables` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: showcase-dialog-compositions

**Repository:** No Comply

**Message:**

build(dialog-composables): Showcase agreed dialog compositions.

---

## Work

### Next

Review the design iteration's API proposal; keep implementation iterations DRAFT until names, responsibilities, slots, and size propagation are decided.

### Blockers

- None.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from each package touched by the iteration.

### Operating Instructions: Verifying Completion

Run `npm run ci` from every scoped package, rebuild `$APP_DEMO`, and verify generic playground examples in a browser.

---

## Coordination

### Not In Scope

- **Replacing `ModalDialog`** — it remains the native lifecycle/accessibility foundation.
- **Final public names before design review** — `DialogLayout` and `DialogConfirmCancel` are working names only.
- **Automatic size inheritance before a decision** — choose the contract in the design iteration.

### Evidence

- Design iteration presents a concrete API proposal with at least one example for user review.
- The user can build a dialog layout without manually repeating flex/padding/heading/icon/close-button scaffolding.
- A confirm/cancel use case has correct callback/close semantics and uses the native `ModalDialog` context.
- Parent size reaches child composition reactively if selected; otherwise explicit sizing is clearly documented.
- Playground examples show real feature use cases and preserve props-table targeting.
- CI passes for all changed packages.

### Findings

- `ModalDialog` already exposes `dialog.context` through its render-prop API and carries size as a normal prop; there is no current public dialog-size accessor for descendants.
- Existing Standard UI primitives (`Flex`, `Display`, `Icon`, `CloseButton`, `Button`) can form the proposed layout, but a reusable abstraction needs a clear owner for child sizing and close behavior.
- The demo's existing render-prop `children={…}` convention supports examples whose props table targets the actual composable.

### Decisions

- **Design before API implementation** — the first iteration decides names, responsibilities, slots, accessibility, and size propagation.
- **Candidate names are provisional** — `DialogLayout` and `DialogConfirmCancel` are not locked.
- **ModalDialog remains the owner of lifecycle and dismissal** — new compositions delegate to its context rather than owning duplicate open state.
- **Every iteration gets a browser-preview gate** before proceeding.

### Knowledge to Update

- `$PACKAGE_STANDARD_UI/README.md` and component API docs for the final public API.

### Follow Ups

- None.

### Feedback

- None.
