# Plan: Fix Dev-Server meta.json Crashes

**ID:** `fix-dev-server-meta-json`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Stop the demo dev server crashing or requiring restarts whenever agent/tooling cycles (clean, extract, CI, pre-commit) temporarily delete or regenerate `meta.json` files.

**Description:** Provisional draft. Loading the extracted entity metadata is currently a hard requirement on the demo's build/dev path: restarting required because a `meta.json` file temporarily disappears while agents run `npm run ci`, pre-commit hooks, or `build:clean`. The direction is to make the meta files non-essential at load time (e.g. loaded asynchronously with retry/fallback) so a missing or half-written file degrades instead of crashing. A reference pattern exists in `$WORKSPACE/checkouts/artificials-web`, an Astro SSG site consuming similar meta files — useful pointers, though its SSG nature differs from this live dev server. Iterations and the concrete solution are to be defined after investigation.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                            | Purpose                                 |
| ---------------------- | -------------------------------------------------------- | --------------------------------------- |
| `$WORKSPACE`           | Current working directory                                | Workspace root directory.               |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                             | Agent context files.                    |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                         | Repository root.                        |
| `$PLAN`                | `$PROJECT/_backlog/6-plan/plan-fix-dev-server-meta-json` | Plan and instructions.                  |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                         | Dev server that crashes; main consumer. |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                              | Largest `dist/meta.json` producer.      |
| `$PACKAGE_META`        | `$PROJECT/libs/meta`                                     | Meta entity model/tooling.              |

## Summary

The demo resolves component pages from extracted metadata (`dist/meta.json` per package, loaded via the meta provider; a missing/stale file renders the not-found page or breaks the dev server outright). The pre-commit/CI cycle deletes `dist/` (`build:clean`) and regenerates metadata (`extract`) constantly — every agent commit runs clean → extract → peer → ci — so during those windows the file the dev server imported vanishes, Vite HMR/imports fail, and the server needs restarting. This plan makes meta loading resilient to the file's absence: the app must keep serving (with a degraded/empty registry or retry) and pick the metadata up when it reappears, without a restart.

## Context

### Upstream Work

- Parking lot (`$PROJECT/_backlog/_parking-lot.md`, ACTIONABLE): "Fix demo dev-server crashes … a `meta.json` file temporarily disappears (likely because agents run `npm run ci`, or pre-commit hooks, or something else that cause `build:clean`) … maybe they should be requested asynchronously … inspiration … `checkouts/artificials-web` … Astro website, entirely SSG, maybe still some valid pointer with how the meta files are loaded."
- Plan: `pressable-keyboard-activation` iteration 3 and Plan `field-feedback` iteration 2 both had to regenerate `dist/meta.json` (`npm run extract`) before component pages resolved locally — same fragility from the other side.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.
- `render-template` – `$WORKSPACE/.agents/skills/render-template/SKILL.md` — rendering work-item files.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Work – `$DOMAINS/work/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$APP_DEMO/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Reference – `$WORKSPACE/checkouts/artificials-web` — Astro SSG consumer of similar meta files (loading pattern inspiration; note SSG vs live-server difference).
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Scope

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Consumer that crashes; primary fix surface likely here (meta provider/loader, Vite config/watch ignores).

**Changes:**

- Make meta loading degrade/retry instead of hard-failing when `meta.json` is momentarily absent (exact mechanism TBD by investigation).

**Dependencies:**

- None.

### (Scope) Meta Tooling / Packages

**Record:** `$PACKAGE_META/_records/package.art`

**Role:** — Producers of `dist/meta.json` (extract scripts); consumers of the same resilience contract may exist in `$PACKAGE_STANDARD_UI`.

**Changes:**

- Only if investigation proves the fix belongs producer-side (e.g. atomic write, stable output location, watcher-friendly generation). No producer change is pre-decided.

**Dependencies:**

- Investigation outcome.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; work is performed in `$PROJECT`, verified with the demo dev server running through full clean/extract/CI cycles without restart.

---

## Items:

| Iteration / Instructions                                               | Status  |
| ---------------------------------------------------------------------- | ------- |
| Iteration: Investigate meta Loading and Dev-Server Crashes `./plan.md` | `DRAFT` |

### Iteration: Investigate meta Loading and Dev-Server Crashes

**Id:** `investigate-meta-loading-and-dev-server-crashes`

**Status:** `DRAFT`

**Purpose:** Reproduce the crash, map every `meta.json` load path, and decide where resilience belongs before any fix is written.

**Description:** Provisional draft iteration. The planner defines reproduction steps (dev server up, run `build:clean`/`extract`/root `ci` cycles, observe failure mode), the loading-path inventory (static imports vs dynamic/fetch, Vite handling of `dist/` watch events), and the artificials-web comparison. Solution iterations follow its findings.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Reproduce: start `npm run dev` in `$APP_DEMO`, run clean/extract/CI cycles, capture the exact failure (import error, crash, stale not-found page).
- Inventory: every place demo (and packages) read `meta.json`, how absence currently propagates, and which files `build:clean` deletes mid-flight.
- Compare with `$WORKSPACE/checkouts/artificials-web` meta loading; extract transferable patterns, noting SSG differences.
- Recommend the fix layer (consumer async/retry load, watcher exclusion, atomic producer writes, or combination) with trade-offs.

**Dependencies:**

- None.

**Commits:**

To be defined when refined.

---

## Work

### Next

Refine the investigation iteration (reproduction protocol + loading inventory) before designing the fix.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Completion

Run `npm run ci` from `$APP_DEMO`; verify the dev server survives a full clean/extract cycle without restart and playground routes resolve afterwards.

---

## Coordination

### Not In Scope

- **Removing the extract step or generated metadata** — the component pages need the registry; the goal is resilience to its absence, not eliminating it.
- **Changing pre-commit hook order** (clean → extract → peer → ci) unless investigation proves it is the only viable lever — and even then it is a decision for the user, recorded here as a risk, not assumed.

### Evidence

- Demo dev server stays up through `build:clean` + `extract` + root `ci` cycles with no restart and no import-error crash.
- Component/playground pages render (or degrade gracefully and recover) while metadata is temporarily absent, and resolve correctly once regenerated.

### Findings

- Pre-commit cycle on every commit runs `build:clean` (deletes every package `dist/`) then `extract` (regenerates `dist/meta.json`, git-ignored) then full CI — meta files vanish and reappear constantly during agent work.
- Component pages resolve entities by name from extracted metadata (meta provider over `@no-comply/meta` entities incl. `standard-ui/dist/meta.json`); a stale/missing file renders the not-found page (seen in Plan `field-feedback`).
- Workers repeatedly hit dev-server fragility: port fallbacks, stale `meta.json` requiring manual `npm run extract`, and crash/restart cycles during CI runs (parking-lot item, 2026-12-31).
- `$WORKSPACE/checkouts/artificials-web` consumes similar meta files as an Astro SSG site — build-time consumption may still hold transferable loading patterns, but its lifecycle differs from a long-running Vite dev server.

### Decisions

- **Resilience over removal** — `meta.json` must stop being a hard load-time requirement; absence degrades and recovers, never crashes (user direction via parking lot).
- **Investigation before solution** — no fix layer is pre-decided; the first iteration reproduces and inventories, then recommends.

### Knowledge to Update

- Demo `_guide.md` dev-server notes if the loading contract changes (recorded by the planner when refining).

### Follow Ups

- The parking-lot ACTIONABLE item for this issue is superseded by this plan once it leaves `6-plan`.

### Feedback

- None.
