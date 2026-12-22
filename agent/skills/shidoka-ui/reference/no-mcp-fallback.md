# Standalone mode — running the skill without live MCP

The skill works in three MCP states (see the Authority model in SKILL.md). This file
covers **state B** (misconfiguration to fix) and **state C** (the legitimate standalone
path). Do not conflate them.

## State B — configured/enabled but tools not callable this session

This is a fault to repair, **not** a licence to improvise:

1. Confirm the server is configured and enabled in the host UI. If it is enabled but its
   tools are not callable in the current chat, it is "configured but not discoverable/callable
   in this session" — reload the host editor and start a fresh chat. Empty MCP resource or
   template lists alone do NOT mean access is missing.
2. For full-page / UI-shell work, **stop and report the missing capability** rather than
   emitting generic fallback markup. A required canonical tool that 404s mid-task is an
   error to surface, not to route around.

## State C — no MCP configured (skills-only install)

This is a first-class path, not degraded guidance. The `skills` install profile ships this
skill without the server on purpose; every hard rule and gate in SKILL.md still applies.
Your authorities, in order:

1. **`reference/` (this directory)** — `components-index.md` (component surface),
   `tokens-and-brand.md` (tokens), `canonical-shell.md` (shell structure + acceptance
   checklist), `patterns-and-audit.md` (compositions + audit rules). These are generated from
   the same `custom-elements.json` the server uses and are **version-stamped** — check the
   stamp against the consuming app's installed `@kyndryl-design-system/*` versions and note any
   mismatch in your Phase 5 report (a mismatch means the snapshot may be stale; regenerate or
   prefer the manifest).
2. **`node_modules/@kyndryl-design-system/*/custom-elements.json`** — the machine-truth API for
   every component (tags, attributes/properties, slots, events, cssProperties, cssParts). This
   is Rung D's source of truth in standalone mode: read the component's entry before use.
3. **Packaged Studio context** (present when the `shidoka-studio` package is installed):
   `node_modules/Shidoka Studio/context/` mirrors the canonical templates, recipes,
   snippets, considerations, and pattern guidance as static files; `DESIGN.md` / `DESIGN.dark.md`
   are the portable brand/token/contrast snapshots.

Keep output canonical exactly as in MCP mode: only registered `kyn-*`/`kd-chart` elements,
approved `shidoka-icons`, Foundation tokens for all values, the `kyn-ui-shell` → `kyn-header` /
`main` / `kyn-footer` structure, and every side-effect import present.
For a Compact or Dense request, set `data-kd-density="compact"` or `"dense"` on the page or
region root (see Density in `tokens-and-brand.md`); never fake it with `padding`, `gap`,
`--kd-spacing-*` / `--kd-density-*` overrides or smaller component `size` values. Run the standalone
validator (`npx shidoka-studio-audit`) in Phase 4. Note in Phase 5 that the result was produced from the
packaged snapshot rather than live MCP, so version-sensitive details should be spot-checked
against `custom-elements.json`.
