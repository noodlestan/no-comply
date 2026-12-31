# Plan: Release No Comply Libraries

**ID:** `release-no-comply-libraries`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Publish the Solid Composables and Standard UI changes delivered by the signup-screen work, together with every published library that depends on them.

**Description:** Queue release notes, a real publish mechanism, version bumps with explicit dependency ranges, ordered publication, and post-release verification for `$PACKAGE_COMPOSABLES`, `$PACKAGE_STANDARD_UI`, and `$PACKAGE_DEV_TOOLS`.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable               | Resolved Path                                               | Purpose                                  |
| ---------------------- | ----------------------------------------------------------- | ---------------------------------------- |
| `$WORKSPACE`           | Current working directory                                   | Workspace root directory.                |
| `$DOMAINS`             | `$WORKSPACE/.agents/domains`                                | Agent context files.                     |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                            | Repository root.                         |
| `$PLAN`                | `$PROJECT/_backlog/4-next/plan-release-no-comply-libraries` | Plan, instructions, and reports.         |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                           | Changed library; first to publish.       |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                                 | Changed library; depends on composables. |
| `$PACKAGE_DEV_TOOLS`   | `$PROJECT/libs/solid-dev-tools`                             | Depends on both changed libraries.       |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                            | Private app; consumes published libs.    |

## Summary

The signup-screen plan changed published code in `@no-comply/solid-composables` and `@no-comply/standard-ui`. `@no-comply/solid-dev-tools` depends on both. This plan republishes that closure with changelogs, real publish tooling, explicit version ranges, and verification.

## Scope

### (Scope) Package: Solid Composables

**Record:** `$PACKAGE_COMPOSABLES/_records/package.art`

**Role:** — Changed library; must be published first.

**Changes:**

- Changelog entry for the form/field/pressable changes.
- Version bump and explicit dependency ranges.

**Dependencies:**

- None.

### (Scope) Package: Standard UI

**Record:** `$PACKAGE_STANDARD_UI/_records/package.art`

**Role:** — Changed library; depends on Solid Composables.

**Changes:**

- Changelog entry for the ModalDialog/demo-facing changes.
- Version bump pinned to the new composables version.

**Dependencies:**

- Solid Composables published.

### (Scope) Package: Solid Dev Tools

**Record:** `$PACKAGE_DEV_TOOLS/_records/package.art`

**Role:** — Unchanged consumer of both changed libraries.

**Changes:**

- Changelog entry noting the dependency refresh.
- Version bump pinned to new composables and standard-ui versions.

**Dependencies:**

- Standard UI published.

### (Scope) Application: Standard UI Demo

**Record:** `$APP_DEMO/_records/package.art`

**Role:** — Private verification surface; never published.

**Changes:**

- Verify against the published versions after release.

**Dependencies:**

- All libraries published.

---

## Execution Context

Execution occurs from `$WORKSPACE/`; versioned changes are made in `$PROJECT` on `main` after the signup-screen plan is integrated. Publishing uses the npm registry (`https://registry.npmjs.org`).

## Context

### Upstream Work

- Plan: `evolve-signup-screen-state` – `$PROJECT/_backlog/1-done/plan-evolve-signup-screen-state/plan.md` — source of the library changes.

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md` — Planning Work Item.
- `write-changelog` – `$WORKSPACE/.agents/skills/write-changelog/SKILL.md` — release notes.

### Domains

- Plans – `$DOMAINS/plans/index.md`
- Deployments – `$DOMAINS/deployments/index.md`
- Commits – `$DOMAINS/commits/index.md`

### Workflows

- Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Deploying – `$DOMAINS/deployments/workflows/deploying/workflow.art`

### Knowledge

- Guide – `$PROJECT/_guide.md` (Setting Up, Verifying Step, Verifying Completion)
- Guide – `$PACKAGE_COMPOSABLES/_guide.md`
- Guide – `$PACKAGE_STANDARD_UI/_guide.md`
- Guide – `$PACKAGE_DEV_TOOLS/_guide.md`
- Conventions – `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Writing Commit Message)

---

## Items:

| Iteration / Instructions                      | Status  |
| --------------------------------------------- | ------- |
| Iteration: Prepare Release Notes              | `DRAFT` |
| Iteration: Decide Publish Method and Versions | `DRAFT` |
| Iteration: Bump Versions and Manifests        | `DRAFT` |
| Iteration: Publish in Dependency Order        | `DRAFT` |
| Iteration: Verify Release                     | `DRAFT` |

### Iteration: Prepare Release Notes

**Id:** `prepare-release-notes`

**Status:** `DRAFT`

**Purpose:** Give each published package an accurate changelog for this release.

**Description:** Use the `write-changelog` skill for the three packages and refresh any README statements affected by the changes.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Summarise the signup-driven changes in `$PACKAGE_COMPOSABLES/CHANGELOG.md` and `$PACKAGE_STANDARD_UI/CHANGELOG.md` under a versioned heading.
- Add a dependency-refresh entry to `$PACKAGE_DEV_TOOLS/CHANGELOG.md`.
- Update README/dismissal and form docs where behaviour changed.
- Do not bump versions in this iteration.

**Dependencies:**

- Signup-screen plan integrated into `main`.

### Iteration: Decide Publish Method and Versions

**Id:** `decide-publish-method-and-versions`

**Status:** `DRAFT`

**Purpose:** Resolve how packages are published and which versions are released.

**Description:** `npm run workspace publish` currently resolves to a TODO stub in the workspace CLI, so the release needs a real, documented command and a semver decision.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Inspect `runPublish` in the workspace CLI checkout and confirm it is a stub; do not assume it publishes.
- Choose a concrete mechanism: per-package `npm publish --workspace {name}` from `$PROJECT`, or an equivalent documented script.
- Decide semver: these add props and internal fixes, so compare patch versus minor for each package and record the decision.
- Establish how the `"*"` workspace dependency ranges are written into the published manifest; if npm keeps `"*"`, replace with explicit `^` ranges before publishing.
- Record the decision in the plan before executing.

**Dependencies:**

- Prepare Release Notes.

### Iteration: Bump Versions and Manifests

**Id:** `bump-versions-and-manifests`

**Status:** `DRAFT`

**Purpose:** Set coherent versions and explicit cross-package ranges.

**Description:** Apply the decided versions to the three packages and ensure dependency ranges point at the versions about to be published.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Bump `$PACKAGE_COMPOSABLES`, then `$PACKAGE_STANDARD_UI`, then `$PACKAGE_DEV_TOOLS`.
- Replace `*` ranges for the released packages with explicit ranges matching the new versions.
- Run `npm ci` at `$PROJECT` and full CI to validate the manifest changes.

**Dependencies:**

- Decide Publish Method and Versions.

#### Commits:

| ID                      | Repository / Checkout / Branch  | Policy   | Hash  | Status     |
| ----------------------- | ------------------------------- | -------- | ----- | ---------- |
| `bump-release-versions` | No Comply / `$PROJECT` / `main` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: bump-release-versions

**Repository:** No Comply

**Message:**

release(no-comply): Bump library versions and pin dependency ranges.

### Iteration: Publish in Dependency Order

**Id:** `publish-in-dependency-order`

**Status:** `DRAFT`

**Purpose:** Publish the release closure without leaving packages pointing at unpublished versions.

**Description:** Execute the selected publish commands in order and stop on the first failure.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Publish `$PACKAGE_COMPOSABLES`, then `$PACKAGE_STANDARD_UI`, then `$PACKAGE_DEV_TOOLS`.
- After each publish, confirm the version in the npm registry before continuing.
- Stop and report if any publish fails; do not proceed to dependents.
- This is a deployment operation: it is not run autonomously without explicit user approval.

**Dependencies:**

- Bump Versions and Manifests.

### Iteration: Verify Release

**Id:** `verify-release`

**Status:** `DRAFT`

**Purpose:** Prove the published packages install and work, and keep records accurate.

**Description:** Registry checks, a clean install smoke test, deployment records, and demo verification.

**Instructions Mode:** `INSTRUCTIONS_INLINED_IN_ITERATION`

**Changes:**

- Verify each published version with `npm info {name} version`.
- Install the published `@no-comply/standard-ui` in a scratch directory and render a `ModalDialog` smoke test.
- Update the `npm-deployment.art` records if a version or status field is added.
- Rebuild `$APP_DEMO` against the published versions and verify the signup and ModalDialog flows.
- Record the released versions in the plan.

**Dependencies:**

- Publish in Dependency Order.

#### Commits:

| ID               | Repository / Checkout / Branch  | Policy   | Hash  | Status     |
| ---------------- | ------------------------------- | -------- | ----- | ---------- |
| `record-release` | No Comply / `$PROJECT` / `main` | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: record-release

**Repository:** No Comply

**Message:**

release(no-comply): Record published library versions.

---

## Work

### Next

Wait for the signup-screen plan to integrate into `main`, then plan this release's iterations to `READY`.

### Blockers

- Signup-screen plan is still executing; its branch must be integrated before release notes can be final.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from `$PROJECT`: `npm ci`.

### Operating Instructions: Writing Commit Message

Pattern `{Type}({Scope}): {Description}.`; read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` first.

### Operating Instructions: Verifying Step

Run `npm run ci` from the package being changed.

### Operating Instructions: Verifying Completion

Run `npm run ci` from `$PROJECT` and verify the registry and demo after publishing.

---

## Coordination

### Not In Scope

- **Publishing the private demo app** — it is never published.
- **Republishing unaffected packages** — `solid-primitives`, `solid-accessibility`, `solid-contexts`, `meta`, and `meta-extract` do not depend on the changed libraries.

### Evidence

- `npm info` reports the new versions for all three packages.
- A scratch install of Standard UI renders a ModalDialog.
- Demo works against the published versions.

### Findings

- Two commits on `temp/signup-screen` changed `$PACKAGE_COMPOSABLES` and `$PACKAGE_STANDARD_UI`.
- `$PACKAGE_DEV_TOOLS` depends on `solid-contexts`, `solid-accessibility`, `solid-primitives`, `solid-composables`, and `standard-ui`; it therefore needs republishing after both changed libraries.
- `$APP_DEMO` depends on all libraries but is private.
- All published packages are at `0.0.11` (except `solid-primitives` at `0.0.12`), so versions are not kept in lockstep.
- `npm run workspace publish` is currently a TODO stub in the workspace CLI.
- NPM deployment records carry no version field; `package.json` is the version source.

### Decisions

- **Release closure** is Solid Composables → Standard UI → Solid Dev Tools.
- **Release is queued**, not executed, until the signup plan is integrated.

### Knowledge to Update

- Package `CHANGELOG.md` files and affected README sections.

### Follow Ups

- None.

### Feedback

- None.
