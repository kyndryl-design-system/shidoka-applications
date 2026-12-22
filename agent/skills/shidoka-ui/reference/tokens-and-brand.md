# Tokens and brand

## Semantic color tokens

For semantic color decisions (surfaces, text levels, borders, icons, button states), use `get_shidoka_design_tokens`. A no-argument call returns the curated intent-to-token role map plus a group index; pass a `group` argument for the full long-tail catalog of a group. Every role maps to a real `var(--kd-color-*)` token, so reference the token rather than a raw hex when writing component CSS in a consuming app.

The same no-argument call also lists curated Foundation spacing, type, and chrome names. Do not invent a 1-unit spacing token (use `--kd-spacing-2`), a `-mono` font family (use `--kd-font-family-code-view`), or a truncated page-background name (use `--kd-color-background-page-default`).

## Density

Shidoka has three density modes: `comfort` (the default), `compact` and `dense`. For a Compact or Dense page, set `data-kd-density="compact"` or `data-kd-density="dense"` on `<html>`. Comfort omits the attribute. Scopes nest and the nearest one wins; a Comfort region inside a Compact or Dense one sets `data-kd-density="comfort"` on that region's wrapper. A region that must differ from the document uses a wrapper around that region. Bridge templates have no `density` property: do not set the attribute on a `<bridge-*>` host. Never override `padding`, `gap`, `--kd-spacing-*` or `--kd-density-*` on Shidoka components to make a UI denser, and never change a component `size` for it. `kd-grid--compact` is a single-grid gutter modifier, not a density mode.

For the density tokens and their value in each mode, call `get_shidoka_design_tokens` with `group: "density"`.

## Brand snapshot and contrast (DESIGN.md)

For brand-level questions (primary color, typography scale, spacing, radius, WCAG contrast) request the `design-md` support-doc section: `get_shidoka_support_docs({ sections: ['design-md'] })`. This returns the packaged DESIGN.md snapshot.

DESIGN.md is a portable, light-theme brand snapshot:

- It is useful for brand grounding, prototyping in unfamiliar tools, and theming, and it ships standalone as `DESIGN.md` (also reachable at `node_modules/Shidoka Studio/DESIGN.md`).
- A dark-theme companion, `DESIGN.dark.md`, ships alongside it (same scales resolved to Shidoka's dark surfaces, with WCAG AA-verified component pairs). Use it when grounding dark-mode UI; pair the two files when supporting both themes.
- It is **not** authority for page composition, shell structure, or any `kyn-*` component contract. For production work, prefer the canonical MCP payloads and the existing component library over re-implementing components from the snapshot.
- Framework-neutral token exports (`design-tokens/shidoka.tailwind.json`, `design-tokens/shidoka.tokens.json`) are generated from the same source for Tailwind, Style Dictionary, and Figma tooling.

## Charts

`kd-chart` series colors come from `options.colorPalette` using a supported Shidoka palette name (default `categorical`), never from `var(--kd-color-*)` tokens or ad hoc CSS variable arrays.
