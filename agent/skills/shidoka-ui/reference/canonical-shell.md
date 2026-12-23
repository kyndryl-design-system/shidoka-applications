# Canonical Shidoka shell

Quick map for the full-page and header lanes. The MCP payloads are authoritative; translate them exactly rather than re-deriving structure from local files.

## Shell structure

- Root is `kyn-ui-shell` containing `kyn-header` (with `kyn-header-nav` + `kyn-header-flyouts` including workspace + Notifications + Help + User), optional `kyn-local-nav`, `main`, and `kyn-footer` as **direct children in that order**. Do not wrap `main` or `kyn-footer` in an extra container (a React/layout `<div>` around `main` drops shell gutters and local-nav clearance). Do not emit a body-only page.
- Header brand lockup: keep the Bridge logo in `slot="logo"` constrained with `--kyn-header-logo-width: 120px;`. If `appTitle` is shown, keep it concise and product-level (default dashboard pages: `Dashboard`), and never use route/file suffix labels such as `Dashboard1`.
- **Single grid + shell contract** (generic pages and named Bridge templates share this shape — there is no second `<main>` recipe): bare `<main>` (no inline padding, no `width: 100%`) → page-owned `<div class="kd-grid">` → full-span `kd-grid__col--sm-4 kd-grid__col--md-8 kd-grid__col--lg-12`. Nested band grids MAY use `kd-grid--no-max`; the **outer** page grid MUST NOT. Do not wrap `{children}` in AppShell as `div.main-stack.kd-grid`. Named Bridge: slot `get_shidoka_prompt_template` into that full-span column. Import `@kyndryl-design-system/shidoka-foundation/css/grid.css`.
- Footer must include the mandatory copyright line and mirror the header logo. Local nav starts collapsed by default (no `pinned`). Do not add extra page-scoped left padding to `main` or `kyn-footer`; only if the user asked for a pinned nav does the shell reserve that clearance.
- **Footer copyright (required):** `kyn-footer` after `main` must include `<span slot="copyright">Copyright © [year] Kyndryl Inc. All rights reserved.</span>` (resolve the year in code).
- Do not add host-level `width`, `max-width`, or `margin: 0 auto` to `kyn-footer` in local-nav pages. Let `kyn-ui-shell` manage the slotted footer clearance and keep the component native gutters intact.
- Do not set `pinned` on `kyn-local-nav` unless the user asks. Do not invent a pin/collapse control — the rail already has one at the top. Put `slot="icon"` on a child `<span class="local-nav-icon">` that contains the 16×16 Shidoka SVG as its only child, never on `kyn-local-nav-link`. Mark the current route with `active`, never `selected`. Do not add extra flex, line-height, size, or fill CSS on that wrapper, and do not add page-scoped left padding on `main`/`kyn-footer` (`kyn-ui-shell` owns clearance).
- **Local-nav link structure must be canonical:** For each `kyn-local-nav-link`, keep one icon container in `slot="icon"` (for example `<span slot="icon" class="local-nav-icon">...</span>`) and render the route label as the link's direct text content. Do not wrap labels in `kyn-link`, native `a`, `button`, heading tags, or underline wrappers, and do not emit icon-only links.
- **Workspace switcher sizing and selectors:** Two-pane sizing is required for the workspace switcher: keep class `ui-impl-switcher` with desktop width 625px (minimum 625px), keep `--workspace-switcher-left-panel-width: 275px`, and keep `--workspace-switcher-max-height: 70vh` on the `.ui-impl-switcher` host. Mark the selected row with the `.workspace-switcher__menu-item--selected` class (and `aria-current="true"`) and keep exactly one selected row per list; omit the class entirely on non-selected rows. Inside `.workspace-switcher__left-header`, the CURRENT block has a `.workspace-switcher__account-meta-status` checkmark icon, `.workspace-switcher__account-meta-name`, the copyable account number rendered as a native `button.workspace-switcher__account-meta-action` wrapping a `<span>` for the number plus two `.workspace-switcher__account-meta-link-icon` spans (`data-copy-icon="idle"` holding the copy glyph and `data-copy-icon="copied"` holding the filled checkmark, toggled by `data-copy-state` in CSS, or one span whose icon is swapped by framework state, as in React), and a `.workspace-switcher__account-meta-item` country line.

## Tool lanes

- Full page / app shell: call all seven full-page tools (design context, full-page template + recipe + snippets, header-nav template + recipe + snippets) before generating.
- Header / nav only: call the header trio (header-nav template + recipe + snippets).
- Treat the template, recipe, and snippets as the source of truth when they overlap with higher-level design context.

## Multi-page decomposition

- Multiple routes, screens, modules, or a spec with distinct sections is a multi-route request by default. Generate one shared shell/layout that owns `kyn-ui-shell`, then routed page components rendered inside `main` (React Router `Routes`/`Route` + `<Outlet />`; Vue Router `<router-view />`).
- Include shell-level `kyn-local-nav` by default with one link per route. Shell navigation is the source of truth; suppress duplicate per-page cross-route link rows unless explicitly requested.
- Generate substantial shell chrome in a dedicated shared layout file and mount it from the framework entrypoint, rather than embedding all shell code in a page component.

## Widget grids

- Static dashboards default to the page `kd-grid` with `kyn-widget` cards; the gap is owned by the Foundation grid utility (`var(--kd-grid-gap)`). Do not hardcode or override it.
- Use `kyn-widget-gridstack` only when the user explicitly asks for interactive or auto-packed widgets; then follow the recipe `gridstackConfig` exactly and wrap each widget with `.grid-stack-item > .grid-stack-item-content > kyn-widget`. Default gridstack widgets are non-draggable and non-resizable.
- Chart widgets cannot be hollow: every requested chart widget needs a real `kd-chart` with non-empty `labels` and `datasets`. Use dataset objects with `label` + `data`; keep `options.colorPalette` on a supported Shidoka palette name.
- Overlay-in-card: dropdowns, menus, and popovers inside widgets or cards must render above and outside the container boundary for both mouse and keyboard, without clipping or changing the card height. Prefer the Studio shell overlay CSS bundle over per-page CSS hacks.
