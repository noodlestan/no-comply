# Instructions: `audit-demo-pressable-surfaces`

**Plan:** `pressable-keyboard-activation`

**Iteration Id:** `audit-demo-pressable-surfaces`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/audit-demo-pressable-surfaces__report.md`. No separate delegation record is created. **The report MUST contain the completed per-surface audit table from Step 1** — it is the primary deliverable of this iteration.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `audit-demo-pressable-surfaces`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable               | Resolved Path                                                 | Purpose                                                   |
| ---------------------- | ------------------------------------------------------------- | --------------------------------------------------------- |
| `$WORKSPACE`           | Current working directory                                     | Workspace root directory.                                 |
| `$PROJECT`             | `$WORKSPACE/checkouts/no-comply`                              | Repository root for all code changes.                     |
| `$PLAN`                | `$PROJECT/_backlog/1-done/plan-pressable-keyboard-activation` | Plan, specification, and instructions.                    |
| `$PACKAGE_COMPOSABLES` | `$PROJECT/libs/solid-composables`                             | Source-only audit (`createPressable` consumers).          |
| `$PACKAGE_STANDARD_UI` | `$PROJECT/libs/standard-ui`                                   | Source-only audit (button/link/segmented/menu factories). |
| `$APP_DEMO`            | `$PROJECT/apps/standard-ui-demo`                              | Audit surfaces; the only package this iteration may edit. |

## Working Agreements

The plan workflow (see the entry point guide → Planning Work → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail, including the audit table. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `audit-demo-pressable-surfaces`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Prove, surface by surface, that every demo/sandbox pressable behaves correctly after iterations 1–2 (`nativePress` in `createPressable` + the three opt-ins): for each surface, identify its activation path (handled `onPress` vs native click), whether it needs the `nativePress` prop, and the observed Enter/Space/click result with exactly-once counting. Fix demo call sites **only** where the audit proves need (rule in Step 2); otherwise this iteration is a verified no-op with the audit table as its evidence. Library code (`$PACKAGE_COMPOSABLES`, `$PACKAGE_STANDARD_UI`, `$PACKAGE_ACCESSIBILITY`) must not be edited in this iteration.

## Mandatory Reading

::READ `$PROJECT/_guide.md` (Guide) — Repository overview and operating instructions.

::READ `$APP_DEMO/_guide.md` (Guide) — Demo setup and operating instructions.

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Conventions) — Commit types, scopes and message rules (only if Step 2 produces a demo fix).

- Spec: `$PLAN/specifications/controller-composable-pressable-native-press.md` — Contract table + consumer disposition table; these define "expected" for every audit row.
- Previous iterations (must be present): `nativePress` plumbing in `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/` and the three opt-ins in `createForm.ts`, `createLink.ts`, `createSegmentedButtonItem.ts`. If absent, REPORT A BLOCKER.
- Source-audit anchors (read, do not edit): `$PACKAGE_COMPOSABLES/src/action/controllers/Pressable/createPressable.ts`; `.../ExtendedPressable/createExtendedPressable.ts`; `.../menu/private/controllers/BaseMenuItem/createBaseMenuItem.ts`; `$PACKAGE_STANDARD_UI/src/action/components/Button/createButton.ts`, `.../IconButton/createIconButton.ts`, `.../ToggleButton/createToggleButton.tsx`, `.../ExpandButton/createExpandButton.tsx`, `.../CloseButton/createCloseButton.tsx`, `$PACKAGE_STANDARD_UI/src/input/components/ListInputBoxItem/ListInputBoxItem.tsx`, `$PACKAGE_STANDARD_UI/src/input/components/SegmentedButtonItem/createSegmentedButtonItem.ts`, `$PACKAGE_STANDARD_UI/src/navigation/components/{Link,NavLink,SkipLink}/`.
- Demo anchors (read before driving): `$APP_DEMO/src/app/screens/AppHomeScreen/forms/SignupForm/SignupForm.tsx` (submit), `$APP_DEMO/src/app/content/examples/ModalDialogDemo/ModalDialogDemo.tsx` + ModalDialog examples in `$APP_DEMO/src/app/screens/ComponentsScreen/providers/ComponentExamplesProvider/private/fetchComponentDocsData.tsx` (Confirm/Cancel `onPress={() => dialog.context.close()}`), `$APP_DEMO/src/app/dialogs/QuitApp/QuitAppDialog.tsx` and HomeScreen Quit buttons, `$APP_DEMO/src/app/content/pages/components/{Popover,AnchoredPopover,Menu,MenuItemAction}/`, `$APP_DEMO/src/app/controllers/RenderExample/constants.ts` (`STATIC_SCOPE` — sandbox registration), `$APP_DEMO/src/app/navigation/components/MainHeader/parts/MainNav/MainNav.tsx`, `$APP_DEMO/src/app/App.tsx` (`SkipLink`).

**Expected disposition per surface (verify, don't assume — record CONFIRMED or the actual):**

| Surface                                                                                       | Activation path                                                        | Prop needed?                                                                          |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Signup Submit (`form.$submitButton`)                                                          | Native `type=submit`                                                   | Already opted in (iteration 2) — verify only                                          |
| ModalDialog Open / Confirm / Cancel; Quit Confirm/Cancel                                      | `onPress` (handled)                                                    | No — `15a836e` exactly-once regression surface                                        |
| Popover / AnchoredPopover example triggers                                                    | Whatever factory the trigger is (usually `Button` `onPress`)           | No, unless a trigger proves to be a native-channel element — then Step 2 rule applies |
| Sandbox `Button`, `IconButton`, `ToggleButton`, `ExpandButton`, `CloseButton` pages           | `onPress` via `Button` chain                                           | No                                                                                    |
| `Link` / `NavLink` / `SkipLink` (MainNav, SidebarNav, App)                                    | Native `href`; focus-only `onPress` (`handleNavLink`/`handleSkipLink`) | Already opted in via `createLink` (iteration 2) — verify only                         |
| `SegmentedButton` sandbox                                                                     | Native radio `onInput`                                                 | Already opted in internally (iteration 2) — verify only                               |
| Menu / MenuItemAction examples                                                                | `onPress` via `BaseMenuItem` (static `menuitem`)                       | No                                                                                    |
| ListInputBox POC (if a page exists)                                                           | `onPress` onto `<div role=option>`                                     | No (no native click semantics on a `div`)                                             |
| TreeList / TreeListItemDetails (if a page exists)                                             | `ExtendedPressable` (handled pressable + own key timing)               | No                                                                                    |
| Sandbox shell buttons (PlaygroundResetButton, ToggleGroupProps/ToggleShowDocs, prop controls) | `Button` `onPress`                                                     | No                                                                                    |

**Prerequisites:** if iterations 1–2 changes are absent, REPORT A BLOCKER. If a listed demo surface (page/component) does not exist, that is **not** a blocker — record "no page — source-only audit" with the grep evidence (see Step 1).

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Operating Instructions: Setting Up

Run from the `$PROJECT` root:

```bash
npm ci # to install dependencies.
```

Then start the demo from `$APP_DEMO` (`npm run dev`) for Step 1. Packages resolve from source, so a reload picks up iterations 1–2 without a package build.

### Operating Instructions: Writing Commit Message

Commit message pattern: `{Type}({Scope}): {Description}.` max 120 chars, optionally followed by up 3 bullet points, max 100 chars each. (Only needed if Step 2 changes a demo file.)

Allowed values for commit Type, Scope, and valid Type–Scope associations are defined in `$WORKSPACE/knowledge/conventions/writing-commit-message.art`, along with examples, and rules.

RULE: Do not invent commit types or scopes or assume a combination is valid. Always read the "Writing Commit Message" guide first.

### Operating Instructions: Verifying Completion

Run from `$APP_DEMO` (and re-run in `$PACKAGE_COMPOSABLES`/`$PACKAGE_STANDARD_UI` only if you suspect stray edits — there should be none):

```bash
npm run ci # lint, build and test
```

Browser method: **trusted** keyboard input only — headless-Chrome CDP `Input.dispatchKeyEvent` (Enter/Space keydown+keyup) is the reference; a manual hardware-keyboard pass is acceptable only if CDP is unavailable, and the report must state the method. Synthetic `KeyboardEvent` dispatch does not generate native click behaviour and does not count. Focus targets by keyboard or CDP `element.focus()` followed by trusted keys — never by clicking the target. Reload/refill fresh between trials.

**Exactly-once counting:** prefer surfaces with observable single effects (dialog closes, route changes, log text, `console.log("!")` sandbox Button). Where the effect is not countable as-is, temporary `console.count('<label>')` instrumentation in a demo handler is allowed for the trial and **must be reverted** afterwards (prove with `git -C $PROJECT diff -- $APP_DEMO` before Step 3). CDP `Runtime.consoleAPICalled` counting is an alternative that needs no edits.

---

## Changes

- Step 1 / 3 — Run the per-surface audit (source path + trusted Enter/Space/click) and fill the audit table
- Step 2 / 3 — Fix demo call sites only where the audit proves need (otherwise no-op)
- Step 3 / 3 — Commit `audit-demo-pressable-surfaces` (`NOCOMMIT`: stage only, do not commit; stage nothing if Step 2 was a no-op)

## Steps

### Step `1 / 3` — Audit every surface

For **each** row of the expected-disposition table in Mandatory Reading, do both halves:

1. **Source path:** name the factory/component chain and the activation channel (`onPress` handled vs native click), citing file paths from the anchors. Confirm or correct the expected "prop needed?" cell.
2. **Keyboard result:** drive the live surface with trusted Enter, trusted Space, and mouse click (fresh state per trial; valid signup data where required). Record per channel: effect observed, count (exactly once / zero / double), and PASS/FAIL against the spec Contract (native-mode rows: submit/link Enter navigates-or-submits once with `onPress` once; link Space = no navigation, `onPress` once at keydown, scroll not prevented; segmented Space selects once, Enter = record actuals — native radio does not activate on Enter; handled rows: `onPress` once per channel, no native side-effect).

Surface locations (verify each; sandbox pages follow `/features/components/:component`):

- Signup: `/app/` → `SignupForm` Submit (valid + invalid trials).
- ModalDialog: sandbox ModalDialog examples in `fetchComponentDocsData.tsx` (Open via `ModalDialogDemo`, Confirm/Cancel closing) — every variant shown there is acceptable; cover at least one Confirm and one Cancel.
- Quit: Home screen Quit button → Quit dialog Confirm/Cancel (`QuitAppDialog.tsx`, plus the inline HomeScreen copy) — at least one Confirm and one Cancel.
- Popover / AnchoredPopover: `$APP_DEMO/src/app/content/pages/components/{Popover,AnchoredPopover}/` examples — identify the trigger factory in source before driving it.
- Button / IconButton / ToggleButton / ExpandButton / CloseButton / SegmentedButton: sandbox pages via `STATIC_SCOPE` registration (`RenderExample/constants.ts`); e.g. sandbox `Button` example logs `"!"` on press; SegmentedButton example items are `top`/`middle`/`bottom` with `onValueChange` logging.
- Link/NavLink/SkipLink: `MainNav` links, a `SidebarNav` NavLink, and the `SkipLink` in `App.tsx` (Enter should navigate / move focus to main exactly once; focus-only `onPress` once).
- Menu: `$APP_DEMO/src/app/content/pages/components/Menu/` + `MenuItemAction` examples (open menu by keyboard, activate an item — record actuals; if the menu needs pointer interaction to open, record that and verify item activation path from source + click trial).
- ListInputBox POC / TreeList: search `$APP_DEMO/src` for a page rendering `ListInputBox`/`ListInputBoxItem` or `TreeList`/`TreeListItemDetails`. If none exists, record "no page — source-only audit" with the search command + output; still confirm from source that both stay handled (ListInputBoxItem passes only `onPress`; TreeListItemDetails composes `ExtendedPressable` without `nativePress`).
- Sandbox shell: one `PlaygroundResetButton` press (Reset example) as the handled-mode spot check.

Write the completed table into your report with columns: `Surface | Activation path (source) | Prop needed? | Enter result | Space result | Click result | Verdict`. A row whose live surface cannot be reached after a genuine search is recorded as "not reachable — evidence: <commands tried>" and counts as a deferred finding for the delegator, **not** a silent pass; it is a BLOCKER only if the surface is the signup submit, a ModalDialog Confirm/Cancel, or a NavLink.

### Step `2 / 3` — Fix demo call sites only on proof (otherwise no-op)

Apply this rule mechanically:

- **Fix allowed** only when the audit proves a demo surface's intended action rides the native channel (submit / `href` navigation / radio selection) while handled mode suppresses it, **or** an opted-in surface's demo `onPress` duplicates the native action. The fix is then the smallest demo-side change: for a link-style surface, `nativePress={false}` on the component if its action is routed through `onPress`, or removal/retargeting of the duplicating `onPress` prop if its action is native; for a button-style surface whose action rides a native attribute (e.g. a Popover trigger `<Button popoverTarget=...>` with no `onPress`, where handled-mode `preventDefault` suppresses the native click that opens the popover), `nativePress={true}` on that demo component. Keep the spec XOR contract: never leave the action in both channels.
- **Not allowed:** any edit under `$PACKAGE_COMPOSABLES`, `$PACKAGE_STANDARD_UI`, or `$PACKAGE_ACCESSIBILITY`; inventing new demo pages; "fixing" recorded-but-accepted behaviours (link Space scroll/no-nav, segmented Enter no-op, programmatic `.click()` `onPress` edge) — those are documented accepted edges, recorded for the delegator.
- If a needed fix exceeds the rule above (needs library redesign), STOP and REPORT A BLOCKER with the audit row evidence.

If you make a fix: re-run that surface's Enter/Space/click trials (all PASS), revert any instrumentation, and run `npm run ci` from `$APP_DEMO`. If no fix is needed, state that explicitly in the report ("Step 2 no-op: audit proved no demo call site needs `nativePress`") — that is a successful outcome for this iteration, not a gap.

### Step `3 / 3` — Commit

---

#### Commit: `audit-demo-pressable-surfaces`

**Policy:** NOCOMMIT — Agent MUST stage the changes, MUST NOT execute the commit, MUST NOT push, and proceed to Final Verification / reporting (this plan's stage-and-stop reading of `NOCOMMIT`).

**Message:**

```
fix(standard-ui-demo): Align demo pressable surfaces with `nativePress` contract.

- Record per-surface Enter/Space/click exactly-once audit results.
- Stage demo call-site fixes only where the audit proved need.
```

If Step 2 made demo changes: stage **only** those `$APP_DEMO` files in `$PROJECT` (never instrumentation, never library files), do NOT run `git commit`, do NOT push, and verify with `git -C $PROJECT diff --cached --stat`.
If Step 2 was a no-op: stage **nothing**, do not create an empty commit or an artificial change, and record in the report "no staged files — audit-only iteration (blueprint message above intentionally unexecuted)". The audit table in the report is this iteration's deliverable.

---

## Final Verification

**Instructions:**

- Verify that NO commit was created and nothing was pushed (`NOCOMMIT`); report the staged file list (or the explicit no-op statement from Step 3).
- Verify the report contains the completed audit table with every Mandatory Reading row present (surface | activation path | prop needed? | Enter | Space | Click | verdict), the trusted-key method used, and source citations per row.
- Verify no library files were modified: `git -C $PROJECT diff --stat` (unstaged) and `--cached --stat` (staged) touch only `$APP_DEMO` files you intentionally fixed in Step 2 — plus your report file if written inside the repo tree; nothing under `$PACKAGE_COMPOSABLES`, `$PACKAGE_STANDARD_UI`, or `$PACKAGE_ACCESSIBILITY`. Instrumentation fully reverted.
- Verify accepted-edge rows are recorded as actuals, not silently "fixed": link Space, segmented Enter, programmatic `.click()`.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section (`npm run ci` from `$APP_DEMO`; also from both library packages if Step 2 touched anything there — it must not have).
- Report according to the "How to Report Back to the Delegator" instructions.
