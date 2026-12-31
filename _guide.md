# Guide: No Comply

> Host and manage the No Comply project roadmap, the packages, and the docs and demo applications.

Monorepo containing the No Comply roadmap, library packages, CLI tools to extract codebase matadata, docs and demo applications, and theior backlogs, and architecture and patterns knowledge.

Uses Workflow: Planning Work with one backlog per package, coordinating with Workflow: Roadmapping from one project-wide roadmap.

## Recommended Reading

Agents SHOULD scan these files for definitions and resource locations when faced with uncertainty or ambiguity that may result from missing resources.

- `_guide.md` — this file: system overview, layout, records, workflows, and operating instructions.
- `_records/project.art` — the project record.
- `_records/repository.art` — the repository record.
- `reference/` — glossary, packages, conventions, and patterns.

## Repository Layout

```
_backlog/           — plans, instructions, reports
_records/           — project, repository, namespace, and license records
reference/          — glossary, packages, conventions, and patterns
cli/                — CLI packages
libs/               — library packages
apps/               — application packages
```

## Projects

| Project             | Guide                                | Backlog     |
| ------------------- | ------------------------------------ | ----------- |
| No Comply (root)    | `_guide.md`                          | `_backlog/` |
| Solid Primitives    | `libs/solid-primitives/_guide.md`    | `NONE`      |
| Solid Accessibility | `libs/solid-accessibility/_guide.md` | `NONE`      |
| Solid Contexts      | `libs/solid-contexts/_guide.md`      | `NONE`      |
| Solid Composables   | `libs/solid-composables/_guide.md`   | `NONE`      |
| Standard UI         | `libs/standard-ui/_guide.md`         | `NONE`      |
| Solid Dev Tools     | `libs/solid-dev-tools/_guide.md`     | `NONE`      |
| Meta                | `libs/meta/_guide.md`                | `NONE`      |
| Meta Extract        | `cli/meta-extract/_guide.md`         | `NONE`      |
| Standard UI Demo    | `apps/standard-ui-demo/_guide.md`    | `NONE`      |

## Records Management

Records are co-located with the resources they describe in `_records/` directories:

- **Project:** `_records/project.art`
- **Repository:** `_records/repository.art`
- **Namespace:** `_records/namespace.art`
- **License:** `_records/license.art`
- **Packages:** `{package-path}/_records/package.art`
- **NPM Deployments:** `{package-path}/_records/npm-deployment.art`
- **Deployments:** `{app-path}/_records/static-web-deployment.art`

## Knowledge References

This repository maintains reference material at `reference/`:

- `reference/glossary.md` — glossary of terms.
- `reference/packages.md` — package overview.
- `reference/conventions/` — conventions for components, composition, and SolidJS.
- `reference/patterns/` — component patterns.

## Conventions

This repository follows strict conventions.

Read the convention indexes listed below and follow them when planning and executing work.

The following conventions apply to all packages in this repository:

- `./node_modules/@noodlestan/conventions-typescript/art/index.md` — TypeScript conventions.
- `./node_modules/@noodlestan/conventions-unit-tests/art/index.md` — Unit Test conventions.

In case of ambiguity or conflict applying conventions, follow links from the convention indexes to extended convention files and read the examples there for what to follow and what to avoid.

## Workflows

Projects in this repository use the following workflows:

| Workflow / Path                                                            | Purpose                                                                                           |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Planning Work** `$DOMAINS/work/workflows/planning-work/workflow.art`     | Create and manage work item lifecycles, collecting operational instructions according to context. |
| **Delegating Work** `$DOMAINS/work/workflows/delegating-work/workflow.art` | Organize work delegation to sub-agents with validation, execution, and verification.              |
| **Executing Work** `$DOMAINS/work/workflows/executing-work/workflow.art`   | Organize work execution by sub-agents to produce completed, verified outcomes and feedback.       |
| **Deploying** `$DOMAINS/deployments/workflows/deploying/workflow.art`      | Organizes deployment of artefacts in operations.                                                  |

### Planning Work

This repository maintains one repository level backlog:

- The backlog lives at `_backlog/` with subdirectories such as `/3-now` and `/4-next/`.
- The short-term focus is captured in `_backlog/_parking-lot.md`.

## Spec Templates

Spec templates available in this repo, one section per template.
Resolved by Routine: Read Spec Instructions for every `write-spec` command.

### Spec Template: No Comply New Entity Spec

- **Path:** `./knowledge/specs/no-comply-new-entity-spec-template.md`
- **Type:** `add`
- **Entity Kinds:** component, mixin, provider, service
- **Fields:** why, example-usage, identity, responsibility, accessibility, composes, accepts-props, computes, styles, exposes-api, component, props, parts, renders
- **Knowledge:** `./reference/conventions/components.md` (Identity, Responsibility, Component, Props, Parts, Renders); `./reference/conventions/composition.md` (Composes, Accepts Props, Computes, Exposes API); `./reference/patterns/components.md` (Component, Parts, Renders); `./reference/glossary.md` (Identity)
- **Usage:** New entity with no existing counterpart.

### Spec Template: No Comply Modify Entity Spec

- **Path:** `./knowledge/specs/no-comply-mod-entity-spec-template.md`
- **Type:** `modify`
- **Entity Kinds:** component, mixin, provider, service, removal, refactor
- **Fields:** why, example-usage, identity, responsibility, impact, changes, accessibility, responsibilities, changes-to-props, changes-to-computations, changes-to-composition, changes-to-styles, changes-to-api, other-changes
- **Knowledge:** `./reference/conventions/components.md` (Identity, Responsibility, Impact, Component); `./reference/conventions/composition.md` (Changes to Composition, Changes to Computations, Changes to API); `./reference/patterns/components.md` (Changes to Props, Changes to Styles)
- **Usage:** Modification, removal or refactor of an existing entity.

---

### Operating Instructions: Verifying Completion

**Instructions:**

Run from the repository root (monorepo):

```bash
npm run ci # lint, build and test
npm run peer:check # enforces Noodlestan commons conventions
```
