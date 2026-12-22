# Components index

**Source of truth: `custom-elements.json`.** This index is generated from the
CEM-derived component API — the same data the Shidoka Studio MCP server serves —
by `src/scripts/generate-skill-reference.js`. Do not hand-edit; run
`npm run generate:skill-reference` (or `npm run build`).

> **Version stamp** — generated from these installed Shidoka packages:
>
> - `@kyndryl-design-system/shidoka-applications@2.128.2`
> - `@kyndryl-design-system/shidoka-charts@2.15.1`
> - `@kyndryl-design-system/shidoka-foundation@2.9.3`
> - `@kyndryl-design-system/shidoka-icons@2.29.1`
>
> Snapshot taken: `2026-12-22T13:24:21.781Z`. If the consuming app's installed
> `@kyndryl-design-system/*` versions differ from these, this snapshot may be
> stale — prefer the live MCP output or each package's `custom-elements.json`,
> and note the mismatch in your Phase 5 report.

These 122 `kyn-*` tags (from `shidoka-applications`) are the ONLY
application components that exist. Charts use `<kd-chart>` from `shidoka-charts`
(see `reference/patterns-and-audit.md`); never invent a tag or use `<button>`,
`<my-button>`, etc. For a component's import path, attributes, slots, and events
(Rung D), read its entry in the packaged `component-registry.md` /
`component-api.json`, or the package's `custom-elements.json`, or call the MCP
design-context tool.

## Components

- `<kyn-accordion>` — Accordion component.
- `<kyn-accordion-item>` — Accordion Item component. \*
- `<kyn-ai-launch-btn>` — AI Assistant Launch Button.
- `<kyn-ai-loader>` — AI Loader (pure CSS/SVG).
- `<kyn-ai-sources-feedback>` — AISourcesFeedback Component.
- `<kyn-avatar>` — User avatar.
- `<kyn-badge>` — Badge.
- `<kyn-block-code-view>` — `<kyn-block-code-view>` component to display `<code>` snippets as standalone single-/multi-line block elements.
- `<kyn-breadcrumbs>` — Breadcrumbs Component.
- `<kyn-button>` — Button component.
- `<kyn-button-float-container>` — Floating Container.
- `<kyn-button-group>` — ButtonGroup component.
- `<kyn-card>` — Card.
- `<kyn-checkbox>` — Checkbox.
- `<kyn-checkbox-group>` — Checkbox group container.
- `<kyn-checkbox-subgroup>` — Checkbox subgroup
- `<kyn-color-input>` — Color input.
- `<kyn-date-picker>` — Datepicker: uses Flatpickr's datetime picker library -- `https://flatpickr.js.org`
- `<kyn-date-range-picker>` — Date Range Picker: uses Flatpickr library, range picker implementation -- `https://flatpickr.js.org/examples/#range-calendar`
- `<kyn-divider>` — Divider Component.
- `<kyn-dropdown>` — Dropdown.
- `<kyn-dropdown-category>` — Dropdown category.
- `<kyn-dropdown-option>` — Dropdown option.
- `<kyn-empty-tr>` — `kyn-empty-tr` Web Component. Designed to display an empty state row in a table.
- `<kyn-enhanced-dropdown-option>` — Enhanced Dropdown option with rich content support.
- `<kyn-error-block>` — Error block.
- `<kyn-expanded-tr>` — `kyn-expanded-tr` Web Component. Designed to display additional details for a row in a table. The row is expandable and can be expanded/collapsed by toggling the plus/minus icons.
- `<kyn-file-uploader>` — File Uploader.
- `<kyn-file-uploader-list-container>` — File Uploader List Container
- `<kyn-footer>` — The global Footer component.
- `<kyn-global-filter>` — DEPRECATED. See [Patterns/Search & Action Bar](/docs/patterns-search-action-bar--docs).
- `<kyn-header>` — The global Header component.
- `<kyn-header-categories>` — Header categories wrapper for mega menu.
- `<kyn-header-category>` — Header link category
- `<kyn-header-divider>` — Header divider
- `<kyn-header-flyout>` — Component for header flyout items.
- `<kyn-header-flyouts>` — Container for header-flyout components.
- `<kyn-header-link>` — Component for navigation links within the Header.
- `<kyn-header-nav>` — Container for header navigation links.
- `<kyn-header-notification-panel>` — Component for notification panel within the Header.
- `<kyn-header-panel-link>` — Header fly-out panel link.
- `<kyn-header-tr>` — `kyn-header-tr` Web Component. The `<kyn-header-tr>` component is designed to function as the header row within a table that's part of Shidoka's design system.
- `<kyn-header-user-profile>` — Header user profile.
- `<kyn-health-indicator>` — Health Indicator. Compact status meter for service or resource health.
- `<kyn-icon-selector>` — Icon Selector - A checkbox-style toggle using icons for visual states. Primarily designed for favorite/unfavorite functionality.
- `<kyn-icon-selector-group>` — Icon Selector Group - A container for managing multiple icon selectors with multi-select functionality.
- `<kyn-info-card-skeleton>` — `kyn-info-card-skeleton` Web Component. A skeleton loading state for the informational card component that mirrors its structure.
- `<kyn-inline-code-view>` — `<kyn-inline-code-view>` component to display code snippets inline within HTML content.
- `<kyn-inline-confirm>` — InlineConfirm component.
- `<kyn-link>` — Component for navigation links.
- `<kyn-loader>` — Loader.
- `<kyn-loader-inline>` — Inline Loader.
- `<kyn-local-nav>` — The global Side Navigation component.
- `<kyn-local-nav-divider>` — Local Nav divider
- `<kyn-local-nav-link>` — Link component for use in the global Side Navigation component.
- `<kyn-meta-data>` — MetaData component.
- `<kyn-modal>` — Modal.
- `<kyn-multi-input-field>` — Multi-input field component.
- `<kyn-notification>` — Notification component.
- `<kyn-notification-container>` — Notification container component for Toast notification. Usage is limited for <kyn-notification type="toast">..</kyn-notification>
- `<kyn-number-input>` — Number input. Integers outside `Number.MAX_SAFE_INTEGER` (±9007199254740991) are not exact in JavaScript. The typed digits are kept, but the field is marked invalid because the emitted `Number` no longer matches. Set `min`/`max` for native range validation of application limits. Set `integer` to block decimal separators and exponential notation; remaining decimals still use native `step` / `badInput` validation.
- `<kyn-overflow-menu>` — Overflow Menu. Nested selections notify this menu with a new `on-click` event sharing `detail.origEvent`. Its `composedPath()` excludes the selected item. Listen on individual items to identify selections; stopping their event propagation prevents menu notification and automatic closure.
- `<kyn-overflow-menu-item>` — Overflow Menu Item. Nested `on-click` events are stopped at the submenu slot and relayed to the menu, skipping ancestor item bubble-phase listeners, but not capture listeners.
- `<kyn-page-title>` — Page Title If the contextual variant is used to trigger navigation, consider using anchor elements instead, as buttons do not convey destination information to assistive technology users.
- `<kyn-pagetitle-option>` — Page title contextual dropdown option.
- `<kyn-pagination>` — `kyn-pagination` Web Component. A component that provides pagination functionality, enabling the user to navigate through large datasets by splitting them into discrete chunks. Integrates with other utility components like items range display, page size dropdown, and navigation buttons.
- `<kyn-pagination-items-range>` — `kyn-pagination-items-range` Web Component. This component is responsible for displaying the range of items being displayed in the context of pagination. It shows which items (by number) are currently visible and the total number of items.
- `<kyn-pagination-navigation-buttons>` — `kyn-pagination-navigation-buttons` Web Component. This component provides navigational controls for pagination. It includes back and next buttons, along with displaying the current page and total pages.
- `<kyn-pagination-page-size-dropdown>` — `kyn-pagination-page-size-dropdown` Web Component. This component provides a dropdown to select the page size for pagination. It emits events when the selected page size changes.
- `<kyn-pagination-skeleton>` — `kyn-pagination-skeleton` Web Component.
- `<kyn-popover>` — Popover component. Two positioning modes are available: - anchor: positioned relative to an anchor slot element - floating: manually positioned via top/left/bottom/right properties For anchor mode, the popover will be positioned relative to the anchor element based on the direction property. The position can be fixed or absolute. For floating (manual) mode, set triggerType="none" and use top/left/bottom/right properties to position the popover.
- `<kyn-progress-bar>` — Progress bar component.
- `<kyn-qb-group>` — Query Builder Group component. Represents a group of rules with a combinator (AND/OR).
- `<kyn-qb-rule>` — Query Builder Rule component. Represents a single condition in the query (field + operator + value).
- `<kyn-query-builder>` — Query Builder component. A visual query builder for constructing complex filter conditions.
- `<kyn-radio-button>` — Radio button.
- `<kyn-radio-button-group>` — Radio button group container.
- `<kyn-search>` — Search
- `<kyn-segmented-control>` — Segmented control. Shows up to five options in one track. Each segment is as wide as the longest label. Use `multiple` to allow more than one selected segment.
- `<kyn-segmented-control-item>` — One option inside `kyn-segmented-control`.
- `<kyn-side-drawer>` — Side Drawer.
- `<kyn-skeleton>` — No description in manifest.
- `<kyn-slider-input>` — Slider Input.
- `<kyn-spinner>` — Spinner component - tag: <kyn-spinner> - variant: 'ai' (CSS/SVG spinner) or 'inline' (lottie indeterminate animation) - status: for inline variant -> 'active' | 'inactive' | 'success' | 'error' - size: for ai variant -> 'default' | 'mini' Colors can be set via properties: primaryColor, secondaryColor, trackColor which set CSS variables on the host (--loader-primary, --loader-secondary, --loader-track).
- `<kyn-split-btn>` — Split Button
- `<kyn-split-view>` — Split View — resizable multi-pane layout. Slot content into `start`, the default (primary), and optionally `end` panes. Three-pane mode activates automatically when the `end` slot has content. At narrow container widths the layout collapses to a tabbed compact view using `kyn-tabs`.
- `<kyn-splitbutton-option>` — Split button option.
- `<kyn-state-indicator>` — State Indicator. Communicates a contextual state (error, no access, empty, no results, sleep/idle) with an illustration, header, description, and call(s) to action. Replaces the deprecated `kyn-error-block` and Empty State guidance.
- `<kyn-status-btn>` — Status Button.
- `<kyn-stepper>` — Stepper
- `<kyn-stepper-item>` — Stepper Item.
- `<kyn-stepper-item-child>` — Stepper Item child.
- `<kyn-tab>` — No description in manifest.
- `<kyn-tab-panel>` — Tabs.
- `<kyn-table>` — `kyn-table` Web Component. This component provides a table with sorting, pagination, and selection capabilities. It is designed to be used with the `kyn-table-toolbar` and `kyn-table-container` components.
- `<kyn-table-container>` — `kyn-table-container` Web Component. Provides a container for Shidoka's design system tables. It's designed to encapsulate and apply styles uniformly across the table elements.
- `<kyn-table-footer>` — Table Footer Intended to contain Legend and Pagination.
- `<kyn-table-legend>` — Table Legend
- `<kyn-table-legend-item>` — Table Legend Item
- `<kyn-table-skeleton>` — `kyn-table-skeleton` Web Component. A skeleton loading state for the table component that mirrors its structure.
- `<kyn-table-toolbar>` — `kyn-table-toolbar` Web Component. This component provides a toolbar for tables, primarily featuring a title and additional content. The title is rendered prominently, while the slot can be used for controls, buttons, or other interactive elements.
- `<kyn-tabs>` — Tabs.
- `<kyn-tag>` — Tag.
- `<kyn-tag-group>` — Tag & Tag Group
- `<kyn-tag-skeleton>` — No description in manifest.
- `<kyn-tbody>` — `kyn-tbody` Web Component. Represents the body section of Shidoka's design system tables. Designed to provide a consistent look and feel, and can offer striped rows for enhanced readability.
- `<kyn-td>` — `kyn-td` Web Component. Represents a table cell (data cell) within Shidoka's design system tables. Allows customization of alignment and can reflect the sort direction when used within sortable columns.
- `<kyn-text-area>` — Text area.
- `<kyn-text-input>` — Text input.
- `<kyn-tfoot>` — `kyn-tfoot` Web Component. Represents a custom table foot (`<tfoot>`) for Shidoka's design system tables. Designed to contain and style table footer rows (`<tr>`) and footer cells (`<td>`).
- `<kyn-th>` — `kyn-th` Web Component. Represents a custom table header cell (`<th>`) for Shidoka's design system tables. Provides sorting functionality when enabled and allows alignment customization.
- `<kyn-th-group>` — `kyn-th-group` Web Component. Represents a stacked/grouped header that spans multiple columns. Uses `display: contents` so it is invisible to the CSS table layout, allowing its child `kyn-th` elements to participate directly as table-cells. The group label is passed to children, which render it above their content.
- `<kyn-thead>` — `kyn-thead` Web Component. Represents a custom table head (`<thead>`) for Shidoka's design system tables. Designed to contain and style table header rows (`<tr>`) and header cells (`<th>`).
- `<kyn-time-picker>` — Timepicker: uses Flatpickr library,time picker implementation -- `https://flatpickr.js.org/examples/#time-picker`
- `<kyn-toggle-button>` — Toggle Button.
- `<kyn-tooltip>` — Tooltip.
- `<kyn-tr>` — `kyn-tr` Web Component. Represents a table row (`<tr>`) equivalent for custom tables created with Shidoka's design system. It primarily acts as a container for individual table cells and behaves similarly to a native `<tr>` element.
- `<kyn-ui-shell>` — Container to help with positioning and padding of the global elements such as: adds padding for the fixed Header and Local Nav, adds main content gutters, and makes Footer sticky. This takes the onus off of the consuming app to configure these values.
- `<kyn-vital-card-skeleton>` — `kyn-vital-card-skeleton` Web Component. A skeleton loading state for the vital card component that mirrors its structure.
- `<kyn-widget>` — Widget.
- `<kyn-widget-drag-handle>` — Widget drag handle.
- `<kyn-widget-gridstack>` — GridStack wrapper that includes Shidoka default config and styles.
