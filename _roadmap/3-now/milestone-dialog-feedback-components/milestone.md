# Milestone: Dialog and Feedback Components

**ID:** `dialog-feedback-components`

**Status:** `PLANNING`

**Template:** `$DOMAINS/milestones/templates/milestone.tart`

**Has Context File:** `FALSE`

**Skill:** `write-milestone`

**Purpose:** Finish the dialog/feedback component family: repair Callout and ToastMessage variant colouring with the Badge palette approach, and build the Dialog composables layer on the native ModalDialog foundation.

**Description:** Groups two plans that complete how dialogs and feedback messages look and compose. `Callout`/`ToastMessage` are structurally almost done but render broken variant colours; the Dialog composables plan designs the layout/confirmation composition layer above `ModalDialog`. Created 2027-01-01 from the user's prioritized list (dialog composables + Callout/Toast colour fixes; no pre-existing milestone grouped them).

## Mandatory Reading

::READ `$DOMAINS/milestones/structures/milestone.art` (Structure) — Defines the milestone structure and nested types.

---

## Path Variables

| Variable               | Resolved Path                                                  | Purpose                                  |
| ---------------------- | -------------------------------------------------------------- | ---------------------------------------- |
| `$WORKSPACE`           | Current working directory                                      | Workspace root directory.                |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                                   | Agent context files.                     |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                               | Repository root.                         |
| `$MILESTONE`           | `$PROJECT/_roadmap/3-now/milestone-dialog-feedback-components` | Milestone record.                        |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                                    | Callout/ToastMessage/Dialog composables. |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                              | Headless content-message/dialog support. |
| `$PACKAGE_CONTEXTS`    | `$PROJECT/libs/solid-contexts`                                 | Modal context / size propagation.        |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                               | Playground verification.                 |

## Summary

Two halves of one surface: feedback messages that look right, and dialogs that compose consistently. The colour repair is diagnostic-then-surgical (audit computed styles per variant/part, align composition to Badge); the composables plan is design-first (API responsibilities, naming, slots, parent-size propagation decided before implementation). Neither blocks the other technically; grouping is by component family and shared verification surface (playgrounds).

## Scope

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — Callout/ToastMessage repair; Dialog composables home.

**Changes:**

- Variant colour composition aligned to Badge machinery (layer TBD by audit).
- Dialog layout/confirmation composables per the design plan's decisions (names TBD).

**Dependencies:**

- None.

### (Scope) Packages: Solid Composables + Solid Contexts

**Record:** `$PACKAGE_COMPOSABLES/_records/package.art`, `$PACKAGE_CONTEXTS/_records/package.art`

**Role:** — Headless support only if the respective designs prove it necessary.

**Changes:**

- TBD by downstream designs; no changes pre-decided.

**Dependencies:**

- None.

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Playground pages for Callout/ToastMessage/Dialog verification.

**Changes:**

- Variant/example coverage only where verification needs it.

**Dependencies:**

- None.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified in scoped package CI and demo playgrounds in the browser.

## Context

### Upstream Work

- User priorities, 2027-01-01: dialog composables; Callout/Toast colour repair "should use the same approach as Badge".
- Milestone: `dialog-native-api` (DONE, `_roadmap/1-done/`) — delivered the native ModalDialog foundation the composables build on.
- Plan: `field-feedback` (DONE) — established the palette-composition approach (semantic `bad` at `fg-saturated`) for feedback text.

### Required Skills

- `write-milestone` – `$WORKSPACE/.agents/skills/write-milestone/SKILL.md` — coordinating this milestone.
- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — refining downstream plans.

### Domains

- Milestones – `$DOMAINS/milestones/index.md`
- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Completion)
- Guide – `$PACKAGE_STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Completion)
- Colour system – `$PACKAGE_STANDARD_UI/src/theme/mixins/color.scss`, `.../theme/styles/surfaces/surfaces.scss`, `.../content/mixins/Badge/` (reference implementation).

---

## Phases

| Index | Name                      | Status     |
| ----- | ------------------------- | ---------- |
| 1     | Fix Callout/Toast colours | `PLANNING` |
| 2     | Dialog composables        | `PLANNING` |

### Phase: 1 — Fix Callout/Toast colours

**Goal:** Every variant renders its semantic palette on root, title, icon, and body.

**Description:** Delivered by Plan `fix-callout-toast-colours`: audit computed styles per variant/part, repair composition at the indicted layer, settle the `success` vocabulary question with evidence.

**Status:** `PLANNING`

**Dependencies:**

- None.

### Phase: 2 — Dialog composables

**Goal:** A designed, named composition layer (layout + confirm/cancel) on native ModalDialog, with size propagation decided explicitly.

**Description:** Delivered by Plan `dialog-composables` (existing draft): design iteration first (responsibilities, naming, slots, size propagation), implementation only after decisions.

**Status:** `PLANNING`

**Dependencies:**

- None.

---

## Items:

| Phase | Resource / Record                                                                                   | Status  |
| ----- | --------------------------------------------------------------------------------------------------- | ------- |
| 1     | Plan: `fix-callout-toast-colours` `$PROJECT/_backlog/6-plan/plan-fix-callout-toast-colours/plan.md` | `DRAFT` |
| -     |                                                                                                     |         |
| 2     | Plan: `dialog-composables` `$PROJECT/_backlog/6-plan/plan-dialog-composables/plan.md`               | `DRAFT` |

---

## Work

### Next

Refine `fix-callout-toast-colours` (audit iteration) and review `dialog-composables` design proposal.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from each scoped package; verify Callout/ToastMessage/Dialog playgrounds per variant in the browser.

---

## Coordination

### Not In Scope

- **Renaming variants without user sign-off** — vocabulary changes are product-facing; audit proposes, user decides.
- **Replacing native ModalDialog lifecycle** — composables compose on top of it (per `dialog-native-api` decisions).

### Evidence

- Callout/ToastMessage: every variant renders its semantic palette on all parts in playgrounds.
- Dialog composables: playground examples for layout and confirmation compositions, with size propagation behaviour demonstrated as designed.

### Findings

- Callout/ToastMessage variants are `'passive' | 'info' | 'warning' | 'danger'`; the surface map also defines `success→good`, unreachable via public types.
- All variant palettes exist in foundations; broken rendering is a composition/application fault (part-level `fg-muted`/`graphics` overrides are suspects), not missing tokens.
- `dialog-composables` draft already exists with design-first iterations; its upstream paths need refreshing to `1-done` locations when refined (known stale `3-now` refs from before the reorganization).

### Decisions

- **Colour repair before composables build** — feedback/dialog visuals should be correct before new compositions bake in assumptions.
- **Badge machinery is the target pattern** for colour composition in this milestone's scope.

### Knowledge to Update

- Playground variant coverage only where verification needs it (recorded downstream).

### Follow Ups

- Expose `nativePress` on `CloseButtonProps` so popover-content close buttons work from keyboard (from Plan `pressable-keyboard-activation` follow-ups) — candidate addition to this milestone when scheduled.

### Feedback

- None.
