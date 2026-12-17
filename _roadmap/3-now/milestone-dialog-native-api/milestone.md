# Milestone: Dialog Native API

**ID:** `dialog-native-api`

**Status:** `DONE`

**Template:** `$DOMAINS/milestones/templates/milestone.tart`

**Has Context File:** `FALSE`

**Skill:** `write-milestone`

**Purpose:** Move `ModalDialog` fully onto the native HTML `<dialog>` lifecycle, then complete its dismissal controls, presentation, and demo call sites.

**Description:** Coordinates three plans: the delivered native lifecycle migration, the new `escapeDismisses`/`clickOutsideDismisses` props, and appearance plus demo cleanup across `$MODAL_CONTEXT`, `$COMPOSABLES`, `$STANDARD_UI`, and `$DEMO`.

## Mandatory Reading

::READ `$DOMAINS/milestones/structures/milestone.art` (Structure) — Defines the milestone structure and nested types.

---

## Path Variables

| Variable         | Resolved Path                                         | Purpose                              |
| ---------------- | ----------------------------------------------------- | ------------------------------------ |
| `$WORKSPACE`     | Current working directory                             | Workspace root directory.            |
| `$DOMAINS`       | `$WORKSPACE/.agents/domains`                          | Agent context files.                 |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                      | Repository root for all work.        |
| `$ROADMAP`       | `$PROJECT/_roadmap/3-now/milestone-dialog-native-api` | Milestone record.                    |
| `$MODAL_CONTEXT` | `$PROJECT/libs/solid-contexts`                        | Modal lifecycle and context.         |
| `$COMPOSABLES`   | `$PROJECT/libs/solid-composables`                     | Headless dialog, portal, focus trap. |
| `$STANDARD_UI`   | `$PROJECT/libs/standard-ui`                           | `ModalDialog` component and styles.  |
| `$DEMO`          | `$PROJECT/apps/standard-ui-demo`                      | Playground and demo call sites.      |

## Summary

Complete the native `<dialog>` migration for `ModalDialog`: lifecycle first, then consumer-controlled dismissal, then visual and demo cleanup. The first plan is delivered; the remaining two are planning.

## Scope

Work spans four packages in `$PROJECT`, coordinated through three plans in `$PROJECT/_backlog/3-now`.

### (Scope) Package: Solid Contexts

**Record:** `$MODAL_CONTEXT/_records/package.art`

**Role:** — Modal lifecycle and dismissal options changed.

**Changes:**

- Native `close`/`cancel`-driven state, `open()`/`onOpenChange`, and modal stack service deletion (delivered).
- New `escapeDismisses` and `clickOutsideDismisses` options (planned).

**Dependencies:**

- None.

### (Scope) Package: Solid Composables

**Record:** `$COMPOSABLES/_records/package.art`

**Role:** — Headless controller, portal, and mixin styles changed.

**Changes:**

- Native-only controller with opt-in focus trap and optional Portal (delivered).
- New dismissal props composed through the controller (planned).
- Dead closing-transition CSS removed (planned).

**Dependencies:**

- None.

### (Scope) Package: Standard UI

**Record:** `$STANDARD_UI/_records/package.art`

**Role:** — Public `ModalDialog` API and presentation changed.

**Changes:**

- Native dialog rendering, sizes, portal and trap props (delivered).
- Dismissal props, centering, backdrop, and ARIA label wiring (planned).

**Dependencies:**

- None.

### (Scope) Application: Standard UI Demo

**Record:** `$DEMO/_records/package.art`

**Role:** — Playground examples and legacy call sites updated.

**Changes:**

- New playground harness and native-dialog examples (delivered).
- New dismissal examples, demo cleanup, and `QuitAppDialog` migration (planned).

**Dependencies:**

- None.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in the `$PROJECT` checkout across the four scoped packages, with `/features/components/ModalDialog#main` as the browser verification surface.

## Context

### Upstream Work

- None — the milestone originates in the current work on `ModalDialog`.

### Required Skills

- `write-milestone` – `$WORKSPACE/.agents/skills/write-milestone/SKILL.md` — coordinating this milestone.
- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — creating the downstream plans.
- `render-template` – `$WORKSPACE/.agents/skills/render-template/SKILL.md` — rendering work-item files.

### Domains

- Milestones – `$DOMAINS/milestones/index.md`
- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`
- Delegating Work – `$DOMAINS/work/workflows/delegating-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$MODAL_CONTEXT/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$COMPOSABLES/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Phases

| Index | Name                        | Status     |
| ----- | --------------------------- | ---------- |
| 1     | Native dialog lifecycle     | `DONE`     |
| 2     | Dismissal controls          | `PLANNING` |
| 3     | Appearance and demo cleanup | `PLANNING` |

### Phase: 1 — Native dialog lifecycle

**Goal:** Make the browser's native `<dialog>` authoritative for open state, focus, dismissal, and stacking.

**Description:** Delivered by Plan: `modal-dialog-native-api`; includes service deletion, native close events, opt-in portal, and regression coverage.

**Status:** `DONE`

**Dependencies:**

- None.

### Phase: 2 — Dismissal controls

**Goal:** Give consumers explicit control over Escape and outside-click dismissal.

**Description:** Add `escapeDismisses` and `clickOutsideDismisses`, both defaulting to `true`, while keeping `sticky` unchanged.

**Status:** `DONE`

**Dependencies:**

- None beyond Phase 1 delivery.

### Phase: 3 — Appearance and demo cleanup

**Goal:** Restore visual presentation and migrate legacy demo call sites.

**Description:** Center the dialog, style its backdrop, wire an accessible name, correct size CSS, remove the obsolete `Close (immediate)` control, and migrate `QuitAppDialog`.

**Status:** `DONE`

**Dependencies:**

- None beyond Phase 1 delivery.

---

## Items:

| Phase | Resource / Record                                                                                           | Status     |
| ----- | ----------------------------------------------------------------------------------------------------------- | ---------- |
| 1     | Plan: `modal-dialog-native-api` `$PROJECT/_backlog/3-now/modal-dialog-native-api/plan.md`                   | `DONE`     |
| -     |                                                                                                             |            |
| 2     | Plan: `modal-dialog-dismissal-props` `$PROJECT/_backlog/3-now/modal-dialog-dismissal-props/plan.md`         | `PLANNING` |
| -     |                                                                                                             |            |
| 3     | Plan: `modal-dialog-appearance-and-demo` `$PROJECT/_backlog/3-now/modal-dialog-appearance-and-demo/plan.md` | `PLANNING` |

---

## Work

### Next

Plan the iterations of `modal-dialog-dismissal-props` to `READY` and delegate its first build iteration; plan `modal-dialog-appearance-and-demo` afterwards.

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

Run `npm run ci` from each scoped package; rebuild `$DEMO` and verify the playground route in the browser.

---

## Coordination

### Not In Scope

- **Sticky behaviour changes** — retained as implemented.
- **AnchoredPopover docs-page pattern** — legacy and being retired.

### Evidence

- **Native lifecycle delivered** — `/features/components/ModalDialog#main` opens, closes, and reopens without the connection error; four lifecycle screenshots recorded.
- **Dismissal props previewable** — Escape and outside-click opt-outs visible in the playground after Phase 2.
- **Appearance previewable** — centred dialog, visible backdrop, no ARIA warnings after Phase 3.
- **`npm run ci` passes** in all scoped packages.

### Findings

- Phase 1 established native `<dialog>` rendering through `Surface`, `showModal()` in `onMount`, and native `close`/`cancel` state sync.
- `onDiscard` has no producer in the current controller; `QuitAppDialog` still passes it.
- `focusable` is inert unless `trapFocus` is enabled.
- `QuitAppDialog`'s `<Show>` gate has no `onClose`, so ESC leaves its caller's `show` signal stale.
- No milestone record existed in `$PROJECT` before this one.

### Decisions

- **Three plans, one milestone** — no extra plan needed for demo call sites; `QuitAppDialog` is folded into the appearance plan's demo iteration.
- **New props use `build` commits** — `escapeDismisses` and `clickOutsideDismisses`.
- **Centering and backdrop use `build` commits** — the rest are `fix` commits.
- **`sticky` is unchanged** by explicit user decision.

### Knowledge to Update

- `$STANDARD_UI/README.md` — document the two dismissal props.
- `$PROJECT/reference/packages.md` — already updated to drop the modal-stack description.

### Follow Ups

- Regression tests in packages that currently report no test files.
- **Escape opt-out only suppresses one platform request** — corrective plan `escape-dismisses-keyboard-guard`.
- **Empty dialog surface treated as outside click** — corrective plan `click-outside-boundary`.

### Feedback

- None.
