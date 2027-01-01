# Plan: Cleanup Legacy Docs Pages

**ID:** `cleanup-legacy-docs-pages`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Remove the deprecated, unreachable demo documentation pages under `content/pages/` and any related dead weight, leaving the playground/docs-data routes as the sole demo surface.

**Description:** Provisional draft. The legacy pages are imported nowhere and reachable by no route; testing and documentation happen through `/features/components/{Component}` and `/playground` routes driven by extracted metadata, `STATIC_SCOPE`, and docs-data examples. First audit every reference, then delete the pages and any assets/examples only they consume, and verify the live surfaces still build and render. Iterations and instructions are to be defined when this draft is refined.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable     | Resolved Path                                             | Purpose                    |
| ------------ | --------------------------------------------------------- | -------------------------- |
| `$WORKSPACE` | Current working directory                                 | Workspace root directory.  |
| `$DOMAINS`   | `$WORKSPACE/.agents/domains`                              | Agent context files.       |
| `$PROJECT`   | `$WORKSPACE/checkouts/no-comply`                          | Repository root.           |
| `$PLAN`      | `$PROJECT/_backlog/6-plan/plan-cleanup-legacy-docs-pages` | Plan and instructions.     |
| `$APP_DEMO`  | `$PROJECT/apps/standard-ui-demo`                          | Owner of the legacy pages. |

## Summary

`$APP_DEMO/src/app/content/pages/` holds 39 files (Popover, AnchoredPopover, Menu, MenuItemAction trees at draft time) that no code imports and no route reaches — verified by grep for `content/pages` imports (none) and by the router shape (`FeaturesRoutes` generic `/:component` + `/:component/playground` routes only). Worker edits during Plan `pressable-keyboard-activation` landed in 11 of these files (commit `c4e3c64`) precisely because they look like the live examples; they are not. This plan deletes the dead tree and its orphans so the playground is unambiguously the only surface.

## Context

### Upstream Work

- User observation, 2026-12-31/2027-01-01: the `00-basic/` pages are not accessible via the router anymore; all testing should happen via playground routes.
- Plan: `pressable-keyboard-activation` – `$PROJECT/_backlog/1-done/plan-pressable-keyboard-activation/plan.md` — its audit iteration edited 11 of these files; recorded there as slated for this cleanup.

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
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Completion)
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Scope

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Owns the legacy pages and the live sandbox surfaces.

**Changes:**

- Delete `$APP_DEMO/src/app/content/pages/` after a reference audit proves nothing reachable imports it.
- Delete assets/examples consumed _only_ by those pages (audit-decided per file). `content/examples/` stays unless an item is proven orphaned — `ModalDialogDemo` there is live via `RenderExample/constants.ts` and must not be touched.

**Dependencies:**

- None.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified by `$APP_DEMO` build/CI and by loading playground routes in the browser.

---

## Items:

| Iteration / Instructions                                  | Status  |
| --------------------------------------------------------- | ------- |
| Iteration: Audit and Remove Legacy Docs Pages `./plan.md` | `DRAFT` |

### Iteration: Audit and Remove Legacy Docs Pages

**Id:** `audit-and-remove-legacy-docs-pages`

**Status:** `DRAFT`

**Purpose:** Prove the legacy pages unreachable, remove them and their orphans, and verify every live playground route still resolves.

**Description:** Provisional draft iteration. The planner defines the final inventory, reference-audit steps (imports, routes, `STATIC_SCOPE`, docs data, assets, string references), deletion list, and verification gate.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Inventory `content/pages/**` (files, assets, example-only modules) and grep the whole demo for references of every kind.
- Delete the proven-dead pages and orphaned related files only.
- Verify: `$APP_DEMO` `npm run ci` passes; sample playground routes (`Button`, `ModalDialog`, `ToggleButton`, `SegmentedButton`) render; signup screen at `/app/` intact.

**Dependencies:**

- None.

**Commits:**

To be defined when refined.

---

## Work

### Next

Refine the audit iteration with a complete inventory and reference checks before deleting anything.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from `$APP_DEMO`; spot-check playground routes in the browser.

---

## Coordination

### Not In Scope

- **Rewiring or resurrecting the legacy pages** — deletion is the decision; coverage gaps (e.g. live Popover/AnchoredPopover playground examples) are separate follow-up work.
- **`content/examples/` wholesale** — only proven orphans of the deleted pages go; live examples (`ModalDialogDemo`) stay.
- **Sandbox `STATIC_SCOPE`/docs-data restructuring** beyond what removal necessitates.

### Evidence

- No file under `content/pages/` remains; no dangling imports (build/typecheck pass).
- Playground routes for sampled components render as before; signup screen intact.

### Findings

- `content/pages/**` = 39 files / ~277K at draft time (Popover, AnchoredPopover, Menu, MenuItemAction trees); zero `content/pages` imports anywhere in `$APP_DEMO/src`.
- The only `content/examples` import in the demo is `ModalDialogDemo` (`RenderExample/constants.ts`) — that tree is live and distinct from `content/pages`.
- Live component pages are data-driven: generic `/:component` and `/:component/playground` routes resolve from extracted metadata + `STATIC_SCOPE` + docs-data examples; there is no per-component page registration to update.
- Plan `pressable-keyboard-activation` iteration 3 edited 11 of these dead files (`c4e3c64`) under the mistaken assumption they were live demo surfaces (`nativePress` trigger fixes) — this plan removes them.

### Decisions

- **Playground routes are the sole demo surface** — legacy per-component pages are deleted, not rewired (user direction, 2027-01-01).
- **Audit before deletion** — nothing is removed on assumption; every file slated for deletion needs a no-references proof, and every kept neighbour (notably `content/examples`) is named explicitly.

### Knowledge to Update

- None known; the planner records the audit table in the plan when refining.

### Follow Ups

- Add live Popover/AnchoredPopover/Menu examples to sandbox docs data if trigger coverage is wanted (also blocked on `CloseButton` `nativePress` exposure for content close buttons).

### Feedback

- None.
