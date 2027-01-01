# Milestone: Demo Infrastructure Reliability

**ID:** `demo-infrastructure-reliability`

**Status:** `PLANNING`

**Template:** `$DOMAINS/milestones/templates/milestone.tart`

**Has Context File:** `FALSE`

**Skill:** `write-milestone`

**Purpose:** Make the demo development loop reliable: the dev server survives clean/extract/CI cycles without crashing on missing `meta.json`, and the unreachable legacy docs pages are gone.

**Description:** Groups the two infrastructure plans that unblock all other demo work. Priority 1 is the `meta.json` crash fix (it currently interrupts testing mid-cycle); priority 2 is deleting the deprecated `content/pages/**` tree that misleads contributors and workers into editing dead surfaces. Created 2027-01-01 from the user's prioritized list.

## Mandatory Reading

::READ `$DOMAINS/milestones/structures/milestone.art` (Structure) — Defines the milestone structure and nested types.

---

## Path Variables

| Variable         | Resolved Path                                                       | Purpose                            |
| ---------------- | ------------------------------------------------------------------- | ---------------------------------- |
| `$WORKSPACE`     | Current working directory                                           | Workspace root directory.          |
| `$DOMAINS`       | `$WORKSPACE/.agents/domains`                                        | Agent context files.               |
| `$PROJECT`       | `$WORKSPACE/checkouts/no-comply`                                    | Repository root.                   |
| `$MILESTONE`     | `$PROJECT/_roadmap/3-now/milestone-demo-infrastructure-reliability` | Milestone record.                  |
| `$APP_DEMO`      | `$PROJECT/apps/standard-ui-demo`                                    | Dev server and legacy pages owner. |
| `$WORKSPACE_REF` | `$WORKSPACE/checkouts/artificials-web`                              | Astro SSG meta-loading reference.  |

## Summary

Every commit cycle runs clean → extract → peer → ci, deleting and regenerating each package's `dist/meta.json`. The demo dev server treats a momentarily missing meta file as fatal and needs restarts — workers hit this repeatedly (port fallbacks, manual `npm run extract`, not-found pages). Separately, 39 legacy files under `content/pages/` look like the demo docs but are imported nowhere and routed nowhere; the playground routes are the only live surface. This milestone fixes the crash first, then removes the dead tree.

## Scope

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Meta consumer and legacy pages owner.

**Changes:**

- Resilient meta loading (mechanism TBD by investigation).
- Delete `content/pages/**` and proven orphans only.

**Dependencies:**

- None.

### (Scope) Meta Tooling / Packages

**Record:** `$PROJECT/libs/meta/_records/package.art`

**Role:** — `meta.json` producers; producer-side changes only if investigation proves them necessary.

**Changes:**

- TBD by investigation outcome.

**Dependencies:**

- None.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified with the demo dev server running through full clean/extract/CI cycles without restart.

## Context

### Upstream Work

- Parking-lot ACTIONABLE item (2026-12-31), captured in Plan `fix-dev-server-meta-json`.
- User priorities, 2027-01-01: meta.json reliability is priority 1 overall.
- Plan: `pressable-keyboard-activation` iteration 3 — edited 11 dead `content/pages/` files, which surfaced the legacy-tree problem.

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
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Completion)
- Reference – `$WORKSPACE/checkouts/artificials-web` — meta-loading patterns (Astro SSG; note lifecycle difference).

---

## Phases

| Index | Name                      | Status     |
| ----- | ------------------------- | ---------- |
| 1     | Fix dev-server meta.json  | `PLANNING` |
| 2     | Cleanup legacy docs pages | `PLANNING` |

### Phase: 1 — Fix dev-server meta.json

**Goal:** Dev server survives clean/extract/CI cycles without restart; missing metadata degrades and recovers.

**Description:** Delivered by Plan `fix-dev-server-meta-json`: investigate load paths and crash reproduction first, then implement resilience at the indicted layer.

**Status:** `PLANNING`

**Dependencies:**

- None.

### Phase: 2 — Cleanup legacy docs pages

**Goal:** `content/pages/**` and its orphans removed; playground routes are the only demo docs surface.

**Description:** Delivered by Plan `cleanup-legacy-docs-pages`: reference audit, deletion, build + playground verification.

**Status:** `PLANNING`

**Dependencies:**

- None.

---

## Items:

| Phase | Resource / Record                                                                                   | Status  |
| ----- | --------------------------------------------------------------------------------------------------- | ------- |
| 1     | Plan: `fix-dev-server-meta-json` `$PROJECT/_backlog/6-plan/plan-fix-dev-server-meta-json/plan.md`   | `DRAFT` |
| -     |                                                                                                     |         |
| 2     | Plan: `cleanup-legacy-docs-pages` `$PROJECT/_backlog/6-plan/plan-cleanup-legacy-docs-pages/plan.md` | `DRAFT` |

---

## Work

### Next

Refine `fix-dev-server-meta-json` (investigation iteration first) — it is priority 1 and blocks reliable verification for the other milestones.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from `$APP_DEMO`; with the dev server running, cycle clean/extract/root CI and confirm no restart is needed and playground routes resolve.

---

## Coordination

### Not In Scope

- **Changing extract/pre-commit ordering** unless investigation proves it the only lever (user decision if proposed).
- **Rewiring legacy pages** — deletion, not resurrection.

### Evidence

- Dev server stays up through full clean/extract/CI cycles; playground pages recover without restart once metadata regenerates.
- `content/pages/**` gone; build/typecheck pass; sampled playground routes and signup screen intact.

### Findings

- Pre-commit runs `build:clean` (deletes all `dist/`) then `extract` on every commit — meta files vanish/reappear constantly during agent work.
- Component pages resolve by name from extracted metadata; stale/missing meta renders not-found or crashes the dev server (workers hit port fallbacks and manual re-extracts repeatedly).
- `content/pages/**`: 39 files, zero imports, no routes; the only live `content/examples` import is `ModalDialogDemo`.

### Decisions

- **Reliability before cleanup** — meta.json first (it interrupts testing today); legacy deletion second (it prevents false-surface edits).
- **Two plans, one milestone** — both are demo-infrastructure outcomes; independently verifiable.

### Knowledge to Update

- Demo `_guide.md` dev-server notes if the loading contract changes (recorded during downstream refinement).

### Follow Ups

- Decide the fate of `_backlog/7-backlog/` legacy drafts (untrusted; archive or delete) — separate decision, not in this milestone's phases.

### Feedback

- None.
