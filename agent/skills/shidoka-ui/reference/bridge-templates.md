# Named Bridge templates (dashboard-default and siblings)

**Default for a named template: library-mount lane.** Call `get_shidoka_bridge_template({ templateId, framework })`, install the package, add the returned theme-bridge CSS, mount the element, and customize only through its props. Do not copy template source or call the lanes below. Use this reference **only for the eject lane** — when the user explicitly asks for editable source, to copy/re-implement the template, or editable React/Vue/Svelte components without the bridge-templates package.

Eject lane applies when the prompt names or closely matches a standalone Bridge template id/alias and asks for editable source.

## Time-first eject procedure (mandatory)

1. **Same primary agent session only** — do not spawn a parallel worker, subagent, or delegated agent for eject (Cursor, Copilot, Claude Code, Codex). One writer, one checkout.
2. **Write before polish** — payload → write `files[]` → build → ejectGate. No CE research between payload and first write.
3. **Shell short-circuit** — if `shell-glue.css` (with `workspace-switcher` + `shell-overlays`) and a shared shell/header module already exist, write body/CSS/data only; skip header-nav trio reload.
4. Prefer `emit: 'files'` (React first) over Lit `markupExamples` re-authorship.

## Required MCP lane (eject)

1. Call `get_workspace_ui_context` for framework, placement, and integration only.
2. Call `get_shidoka_prompt_template({ templateId, framework, emit: 'files' })`. Write every returned `files[]` entry immediately. Treat **Usage notes**, **Forbidden**, **Acceptance checks**, `generationGuidance`, `mainBodyRenderers`, emitted files / `markupExamples`, and `dataConstants` as pass/fail gates. Per-template band order and CSS details are in that payload — do not apply dashboard-default rules to another templateId.
3. Combined response includes a **shell appendix** (header-nav structure + shell-glue CSS as its own section/file). Header-nav trio listed in `composition.requires` is for repair / `emit=guidance` fallback only. Do **not** also load the generic full-page body trio.
4. Call `get_shidoka_pattern_context({ patternId: "workspaceSwitcher" })` only when repairing workspace switcher chrome.

Optional `sections` on `get_shidoka_prompt_template` (guidance mode): `gates`, `skeleton`, `css`, `data`, `assets`, `markup`, `renderer:<name>`, `shell`.

## CSS — copy, do not re-author (split delivery)

Shell-glue rides as its **own** manifesto file / payload section — never folded into page `<style>`. Page CSS stays page-only.

| Destination                                                  | Content                                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| **shell-glue.css** (shell appendix / `emit=files` shell kit) | workspace-switcher, `.ui-impl-switcher`, account trigger, panel `data-view` rules, shell-overlays |
| **Page-level CSS**                                           | `.bridge-page-chrome*`, panel/KPI/search-action-bar helpers from the payload                      |

**Forbidden:** duplicating the workspace-switcher block in both files.

## Main shell contract (`kyn-ui-shell`)

- Bare `<main>` inside `kyn-ui-shell` — gutter from `::slotted(main)`.
- No inline padding and no `width: 100%` on `<main>`.
- Page owns the outer `kd-grid` → full-span column → page chrome.

## Search action bar

Copy `renderSearchActionBar({ ... })` args from the selected template's ingested `.ts`, not from `name`. Compact sizes: `kyn-search size="sm"`, `kyn-dropdown size="sm"`, `kyn-button size="small"`, `kyn-side-drawer size="sm"`.

## Workspace switcher

Follow `workspace-switcher.pattern.json`: two panes, `data-view` root/detail on mobile only, 8px gap on `.workspace-trigger` between `.account-name` and `.account-chevron`, flat menu-name / menu-count / menu-icon row siblings.
