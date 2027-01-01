# Plan: Fix Callout and Toast Colours

**ID:** `fix-callout-toast-colours`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Repair the broken variant colouring of `Callout` and `ToastMessage` so each variant (passive/info/warning/danger) renders in its semantic palette, using the same palette-composition approach as `Badge`.

**Description:** Provisional draft. Both components are structurally almost done (headless `ContentMessage` composition, sizes, lengths, close handling) but their variant colours don't render correctly. `Badge` solved the analogous problem by composing colour from palette + level variables (`ContentPaletteMixin` + `ComposeColorsMixin` + `set-palette`/`set-level`/`apply-color`); this plan audits where Callout/Toast colouring diverges from that machinery — including the unreachable `success` surface mapping — and aligns them. No plan existed for this before.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                             | Purpose                                   |
| ---------------------- | --------------------------------------------------------- | ----------------------------------------- |
| `$WORKSPACE`           | Current working directory                                 | Workspace root directory.                 |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                              | Agent context files.                      |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                          | Repository root.                          |
| `$PLAN`                | `$PROJECT/_backlog/6-plan/plan-fix-callout-toast-colours` | Plan and instructions.                    |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                               | Home of `Callout`/`ToastMessage`/`Badge`. |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                          | Playground verification surface.          |

## Summary

`Callout` (content) and `ToastMessage` (feedback) share the headless `ContentMessage` controller: variant becomes a `data-message` attribute, the surface stylesheet maps variants to palettes (`passive→primary`, `info→info`, `success→good`, `warning→meh`, `danger→bad`), and `SurfaceMixin` applies `__fg`/`__bg` colours. In practice the variant colouring renders broken — the components look washed-out/wrong per variant in the playground. `Badge` demonstrates the working pattern (palette variable + explicit levels applied via `apply-color`). This plan finds where the chain breaks (part-level overrides like title/icon `fg-muted`/`graphics` levels are suspects) and repairs composition at the owning layer, plus settles whether the TypeScript variant unions should gain `success` to match the surface map.

## Context

### Upstream Work

- User direction, 2027-01-01: "fixing Callout and Toasts — these components are almost done, but they currently have broken colouring and should use the same approach as Badge (no plan for this?)".
- Parking lot UNKNOWN: feedback variant vocabulary (`passive | info | success | warning | error` vs existing `danger`) — decided inside this plan's audit.
- Plan: `field-feedback` (`DONE`) — established the palette-composition approach (`bad` palette at `fg-saturated`) this plan generalizes.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Completion)
- Guide – `$PACKAGE_STANDARD_UI/_guide.md` (Verifying Step, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)
- Colour system – `$PACKAGE_STANDARD_UI/src/theme/mixins/color.scss`, `.../theme/styles/surfaces/surfaces.scss` (`[data-surface-message]` variant palettes), `.../content/mixins/Badge/` (working reference implementation).

---

## Scope

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — Owns `Callout`, `ToastMessage`, surfaces, and the colour mixins.

**Changes:**

- Align variant colour composition for `Callout`/`ToastMessage` with the Badge palette/level approach at the layer the audit indicts (component SCSS, part styles, surface stylesheet, or variant typing).

**Dependencies:**

- None.

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Playground pages are the verification surface.

**Changes:**

- None expected unless playground examples need variant coverage added to prove the fix.

**Dependencies:**

- Standard UI outcome.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified in `$PACKAGE_STANDARD_UI` CI and the demo playgrounds (`/features/components/Callout`, `/features/components/ToastMessage`) in light and (if supported) dark modes.

---

## Items:

| Iteration / Instructions                       | Status  |
| ---------------------------------------------- | ------- |
| Iteration: Audit Variant Colouring `./plan.md` | `DRAFT` |

### Iteration: Audit Variant Colouring

**Id:** `audit-variant-colouring`

**Status:** `DRAFT`

**Purpose:** Establish, per variant and per part (surface, title, icon, body), what colours actually render versus what the palette map intends, and where the chain breaks.

**Description:** Provisional draft iteration. The planner defines the inspection matrix (every variant × root/title/icon/body, computed styles in browser, token resolution `--__message-variant*` → palettes → levels) and the vocabulary decision (`success` in the TS unions or not, `danger` naming retained or renamed). Implementation iteration(s) follow.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Computed-style audit table per variant/part with screenshots; identify the broken layer(s) with file evidence.
- Decide variant vocabulary (`success` addition, `danger` retention) — escalate to user if product-facing renaming is proposed.
- Define the repair iteration(s) aligned to the Badge composition pattern.

**Dependencies:**

- None.

**Commits:**

To be defined when refined.

---

## Work

### Next

Refine the audit iteration (inspection matrix + vocabulary decision criteria).

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from `$PACKAGE_STANDARD_UI`; verify Callout/ToastMessage playgrounds per variant in the browser.

---

## Coordination

### Not In Scope

- **`FieldFeedback` colour work** — delivered (Plan `field-feedback`); this plan covers Callout/Toast only.
- **Renaming variants without user sign-off** — vocabulary changes are product-facing API changes; the audit may propose, the user decides.
- **Legacy `_backlog/7-backlog/` drafts** — untrusted legacy, not a requirements source.

### Evidence

- Audit table: intended vs computed colours per variant/part, with the broken layer identified.
- After repair: every variant renders its semantic palette on root, title, icon, and body in the playgrounds, matching the surface palette map (or a revised map the user approved).

### Findings

- Both components share `createContentMessage` (solid-composables): `variant` → `data-message` attribute; TS unions are `'passive' | 'info' | 'warning' | 'danger'` in both `CalloutProps` and `ToastMessageProps`.
- `surfaces.scss` already maps five variants incl. `success→good`, but `success` is unreachable through the public TS types today.
- All palettes exist in foundations (`primary`, `info`, `good`, `meh`, `bad` defined via `def-color-palette`), so broken rendering is a composition/application fault, not missing tokens — part-level styles (title `fg-muted`, icon `graphics`) and surface `__fg/__bg` application are the audit suspects.
- `Badge` is the working reference: `ContentPaletteMixin` selects palette, SCSS binds levels (`fg-saturated`/`bg-4`/`border-2`), `ComposeColorsMixin` applies via `apply-color`.

### Decisions

- **Badge machinery is the target pattern** — repair aligns Callout/Toast composition to palette+level `apply-color`, wherever the break is found.
- **Vocabulary decision inside the audit** — `success`/`danger` naming settled with evidence, user sign-off if renamed.

### Knowledge to Update

- Sandbox playground examples only if variant coverage is missing (planner records during refinement).

### Follow Ups

- None known beyond this plan.

### Feedback

- None.
