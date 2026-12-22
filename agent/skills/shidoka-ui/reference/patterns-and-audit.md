# Patterns and auditing

## Named Bridge templates

When the prompt names `dashboard-default` or another standalone Bridge template id/alias, read [bridge-templates.md](bridge-templates.md) for **lane routing and CSS split** (page CSS from the prompt-template payload; workspace-switcher shell-glue from header-nav snippets). Per-template CTA/widget/band/chrome fidelity comes from MCP `gates`, `generationGuidance`, and `markupExamples` — not from that reference file.

## Named patterns

For composite patterns whose composition is not fully encoded by component metadata, call `get_shidoka_pattern_catalog` to discover the pattern id, then `get_shidoka_pattern_context` for that id before composing the region. Known patterns include:

- `widgetGrid`: dashboard widget grids (static `kd-grid` default; gridstack only when interactive).
- `workspaceSwitcher`: the `.workspace-switcher` BEM composition inside the workspace `kyn-header-flyout`. There is no `<kyn-workspace-switcher>` element; build the canonical two-pane structure with the CURRENT account-meta block.
- `localNav`: shell-level `kyn-local-nav` with canonical icon + label link structure.
- `pageHeader`: breadcrumbs, `kyn-page-title`, page actions and optional `kyn-tabs` at the top of the page.
- AI surfaces (`aiInputQuery`, `aiChat`, `aiAnswers`, `aiResponse`, `aiPrompts`, `aiInfo`): AI/chat/assistant UI must use Shidoka AI components and pattern contracts, not generic or native chat UI.

When the user names a pattern that already exists in the repo, extend the existing implementation in place and preserve its slot contract and grouping; otherwise the MCP pattern context is the authority for new composition.

## Auditing existing usage

- `get_shidoka_audit_rules`: structured Shidoka auditor rule catalog (categories, severities, source references).
- `audit_shidoka_usage`: readonly-first audit for misuse and policy findings across a repo or specific files; returns a findings summary with safe-autofix metadata.

Use the audit lane to check or repair Shidoka usage rather than re-deriving rules; treat the rule catalog as authoritative over ad hoc judgment.
