---
id: kyn-table
type: component
title: Data Table
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: components/reusable/table
owner: Diana
last-reviewed: 2026-12-09
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-data-display-data-table--docs"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/data-display/data-tables#specs"
  figma: null
aliases: [data table, sortable table, selectable table, tabular records]
related: []
---

# Data Table

## Usage

### Purpose

Display records in rows with comparable fields in columns. Add sorting, selection, pagination, or disclosure when those interactions support the task.

### When to use

- Should use a Data Table when users need to scan or compare records across consistent columns, such as assets by status and last update.
- Should add selection when users can act on a set of records. Enable cross-page bulk selection only when the application can apply the action to the entire intended dataset.
- Should use stacked headers when adjacent columns share a meaningful category, such as Memory Used and Memory Available under Memory.

### When not to use

- Should use a list or cards when records are independent summaries and users rarely compare the same fields across items.
- Should use a chart when the main task is spotting a trend or distribution. Provide a table when users also need exact values.
- Should use a detail view for complex per-record interactions that would compete with scanning the table.

### Content rules

- Must give the table a descriptive visible title and label its data columns. Prefer "Last updated" over "Info".
- Should align comparable numeric values and their headers to the right.
- Must provide text or an accessible equivalent for meaningful status icons.
- Should use a contextual empty message such as "No assets match these filters" so users can tell why records are missing.

### Composition

- Must keep body cells in the same column order as their headers so values can be associated correctly.
- Must use stable, unique `rowId` values for selectable records so selection can be tracked across view changes.
- Should use `kyn-th-group` for stacked groups and place each group's leaf headers in its default slot.
- Should keep column-specific filters in `column-filter`. Use the Search & Action Bar pattern for table-wide search, filters, and actions. Its density and the sizing of its controls follow their own specs.
- Should use `kyn-tfoot` for values aligned with data columns, such as aggregates. Use `kyn-table-footer` for footer content around the table, such as a legend or pagination controls.
- Should keep headers visible when replacing loaded rows with `kyn-empty-tr`. Set `colSpan` to cover the intended displayed columns.
- Must use the default size or `dense` on the table. Must not emulate Figma Compact with CSS overrides.

### Behavior handled by the component

The component provides table structure, sortable header controls, row selection controls, the bulk selection menu, resize handles, and expandable row controls where configured. Use its documented settings, slots, and events. Application code supplies records and handles data operations such as server-side queries and batch actions. For cross-page selection, use the event's selection mode and exclusions to resolve which records the action targets.

- Must not rebuild or restyle the sort controls, selection controls, bulk menu, resize handles, or expansion controls.

### Accessibility

- Must give selection, filtering, disclosure, and icon-only actions accessible names that communicate their purpose.
- Must preserve keyboard access and visible focus for controls slotted into the table.
- Should use `visiblyHidden` when header text needs to remain available to assistive technology while hidden visually.
- Should provide useful resize handle text via `assistiveResizeText` when enabling column resizing.
- Must supply a visible title via `tableTitle`. The title does not programmatically name the table in the reviewed release. The supported accessible-name mechanism is a gap.

### Resolving the selection target

- Must listen for `on-all-rows-selection-change` directly on `kyn-table`.
- Must use `on-row-selection-change` for app-level changes to individual selection. Header and row events are lower-level signals.
- Must treat `select_visible_all` as explicit IDs and `clear_all` as an empty set. When `select_all` is active, use the application dataset and the exclusions, and confirm dataset scope and exclusion semantics before enabling cross-page bulk actions.
- Must not set `dimmed` on a selected row. `locked` retains current selection. `disabled` prevents row interaction and can coexist with selection. `unread` marks an unread row. `preventHighlight` suppresses row highlighting.

### Examples

#### Example: Basic table with a visible title

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/table";
```

```html
<kyn-table-toolbar tableTitle="Assets" tableSubtitle="Managed infrastructure"></kyn-table-toolbar>
<kyn-table-container>
  <kyn-table>
    <kyn-thead><kyn-header-tr><kyn-th>Asset</kyn-th></kyn-header-tr></kyn-thead>
    <kyn-tbody><kyn-tr rowId="asset-1"><kyn-td>Production API</kyn-td></kyn-tr></kyn-tbody>
  </kyn-table>
</kyn-table-container>
```

#### Example: Checkbox selection and selection target

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/table";

const table = document.querySelector('kyn-table');
// Run after rendering the table. Validate the dataset scope before using target().
let selectAll = false;      // true after mode === 'select_all'
let excluded = new Set();   // rowIds deselected while Select all is active
let explicit = new Set();   // rowIds selected individually

// Must listen on kyn-table: this event does not bubble.
table.addEventListener('on-all-rows-selection-change', (e) => {
  const { mode } = e.detail; // 'select_all' | 'select_visible_all' | 'clear_all'
  selectAll = mode === 'select_all';
  excluded = new Set();
  explicit = mode === 'select_visible_all'
    ? new Set(e.detail.selectedRows.map((r) => r.rowId))
    : new Set();
});

table.addEventListener('on-row-selection-change', (e) => {
  if (selectAll) {
    excluded = new Set(e.detail.excludedRowIds ?? []);
  } else {
    explicit = new Set(e.detail.selectedRows.map((r) => r.rowId));
  }
  // OPEN: document which values `mode` takes for this event.
});

// The bulk action targets the whole dataset minus exclusions, or the explicit set.
const target = () =>
  selectAll ? { scope: 'all', exclude: [...excluded] } : { scope: 'ids', ids: [...explicit] };
```

```html
<kyn-table-toolbar tableTitle="Assets" tableSubtitle="Managed infrastructure"></kyn-table-toolbar>
<kyn-table-container>
  <kyn-table checkboxSelection enableBulkSelection>
    <kyn-thead><kyn-header-tr><kyn-th>Asset</kyn-th></kyn-header-tr></kyn-thead>
    <kyn-tbody><kyn-tr rowId="asset-1"><kyn-td>Production API</kyn-td></kyn-tr></kyn-tbody>
  </kyn-table>
</kyn-table-container>
```

The snippet resolves selection state. Cross-page action scope remains a gap.

#### Example: Sortable column and app data handling

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/table";

const header = document.querySelector("kyn-th[sortKey]");
header.addEventListener("on-sort-changed", ({ detail }) => {
  const { sortKey, sortDirection } = detail;
  // Pass sortKey and sortDirection to the application query.
});
```

```html
<kyn-table-toolbar tableTitle="Assets" tableSubtitle="Managed infrastructure"></kyn-table-toolbar>
<kyn-table-container>
  <kyn-table>
    <kyn-thead><kyn-header-tr><kyn-th sortable sortKey="asset" sortDirection="asc">Asset</kyn-th></kyn-header-tr></kyn-thead>
    <kyn-tbody><kyn-tr rowId="asset-1"><kyn-td>Production API</kyn-td></kyn-tr></kyn-tbody>
  </kyn-table>
</kyn-table-container>
```

Attach the handler after the header renders.

#### Example: Sticky header in a bounded scroll container

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/table";
```

```html
<kyn-table-toolbar tableTitle="Assets" tableSubtitle="Managed infrastructure"></kyn-table-toolbar>
<kyn-table-container style="max-height: 20rem">
  <kyn-table stickyHeader>
    <kyn-thead><kyn-header-tr><kyn-th>Asset</kyn-th></kyn-header-tr></kyn-thead>
    <kyn-tbody><kyn-tr rowId="asset-1"><kyn-td>Production API</kyn-td></kyn-tr></kyn-tbody>
  </kyn-table>
</kyn-table-container>
```

Render enough rows to overflow the container. The max-height applies to the scroll container.

#### Example: Empty state spanning the displayed data columns

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/table";
```

```html
<kyn-table-toolbar tableTitle="Assets" tableSubtitle="Managed infrastructure"></kyn-table-toolbar>
<kyn-table-container>
  <kyn-table>
    <kyn-thead><kyn-header-tr><kyn-th>Asset</kyn-th></kyn-header-tr></kyn-thead>
    <kyn-tbody><kyn-empty-tr colspan="1">No assets match these filters.</kyn-empty-tr></kyn-tbody>
  </kyn-table>
</kyn-table-container>
```

The example has one data column and no selection or expansion column. The span for tables with utility columns is a gap.

#### Example: Stacked column headers

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/table";
```

```html
<kyn-table-toolbar tableTitle="Assets" tableSubtitle="Managed infrastructure"></kyn-table-toolbar>
<kyn-table-container>
  <kyn-table>
    <kyn-thead><kyn-header-tr><kyn-th-group label="Memory"><kyn-th>Used</kyn-th><kyn-th>Available</kyn-th></kyn-th-group></kyn-header-tr></kyn-thead>
    <kyn-tbody><kyn-tr rowId="asset-1"><kyn-td>6 GB</kyn-td><kyn-td>2 GB</kyn-td></kyn-tr></kyn-tbody>
  </kyn-table>
</kyn-table-container>
```

#### Example: Expanded detail row markup

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/table";
```

```html
<kyn-table-toolbar tableTitle="Assets" tableSubtitle="Managed infrastructure"></kyn-table-toolbar>
<kyn-table-container>
  <kyn-table>
    <kyn-thead><kyn-header-tr><kyn-th>Asset</kyn-th></kyn-header-tr></kyn-thead>
    <kyn-tbody><kyn-tr rowId="asset-1" expandable expanded><kyn-td>Production API</kyn-td></kyn-tr>
      <kyn-expanded-tr expanded>Asset details</kyn-expanded-tr></kyn-tbody>
  </kyn-table>
</kyn-table-container>
```

The markup shows the expanded state. Interactive synchronization and the expansion-column span need verification before copying this into an interactive table.

### Common mistakes

| Common mistake | Correct usage | Status |
| --- | --- | --- |
| Enable sticky headers in an unbounded container. | Set a height or max-height on `kyn-table-container`. | verified |
| Read `selectedRows` as the dataset-wide target. | Resolve the bulk mode and exclusions against the application dataset. | verified |

## API

### Import

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/table";
```

The Applications manifest from `main` supplies declarations. Will's `2.124.2` review provides release-specific findings. Missing metadata is marked `gap`.

### `kyn-tbody` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `striped` | `boolean` | `false` | `striped` | gap | verified | Determines if the rows in the table body should be striped. |

### `kyn-tbody` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The content slot for adding rows (`<kyn-tr>`) within the table body. | verified |

### `kyn-td` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `dense` | `boolean` | `false` | `dense` | gap | verified | — |
| `align` | `TABLE_CELL_ALIGN` | not documented | `align` | gap | verified | Supported values `left`, `center`, `right`, `inherit`, `justify`. |
| `width` | `string` | `''` | `width` | gap | verified | Sets a fixed width for the cell.
Accepts standard CSS width values (e.g., '150px', '50%'). |
| `maxWidth` | `string` | `''` | `maxWidth` | gap | verified | Sets a maximum width for the cell.
Accepts standard CSS width values (e.g., '150px', '50%'). |
| `minWidth` | `string` | `''` | `minWidth` | gap | verified | Sets a minimum width for the cell;
Accepts standard CSS width values (e.g., '150px', '50%'). |
| `disabled` | `boolean` | `false` | `disabled` | gap | verified | Disables the cell. |
| `dimmed` | `boolean` | `false` | `dimmed` | gap | verified | Dim the cell. |

### `kyn-td` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The content slot for adding table data inside the cell. | verified |

### `kyn-table-container` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `tabIndex` | `number` | `0` | `tabIndex` | gap | verified | — |

### `kyn-table-container` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The content slot for adding table and related elements. | verified |

### `kyn-empty-tr` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `colSpan` | `number` | `1` | `colspan` | yes | verified | The number of columns that the expanded row should span.
Reflects the `colspan` attribute. |

### `kyn-empty-tr` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The slot for adding content to the empty section. | verified |

### `kyn-expanded-tr` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `colSpan` | `number` | `1` | `colspan` | yes | verified | The number of columns that the expanded row should span.
Reflects the `colspan` attribute. |
| `expanded` | `boolean` | `false` | `expanded` | gap | verified | `true` if the table row should be expanded. |

### `kyn-expanded-tr` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The slot for adding content to the expandable details section. | verified |

### `kyn-tfoot` properties

None.

### `kyn-tfoot` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The content slot for adding table foot rows. | verified |

### `kyn-table-footer` properties

None.

### `kyn-table-footer` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | Default slot. | verified |

### `kyn-thead` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `stickyHeader` | `boolean` | `false` | `stickyHeader` | gap | verified | — |

### `kyn-thead` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The content slot for adding table header rows (`<kyn-header-tr>`). | verified |

### `kyn-th-group` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | `string` | `''` | `label` | gap | verified | The label/title displayed in the stacked (parent) header row. |
| `align` | `TABLE_CELL_ALIGN` | not documented | `align` | gap | verified | Supported values `left`, `center`, `right`, `inherit`, `justify`. |

### `kyn-th-group` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | Slot for child `kyn-th` elements that belong to this group. | verified |

### `kyn-header-tr` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `expandableColumnWidth` | `string` | `'64px'` | `expandableColumnWidth` | gap | verified | expandableColumnWidth: The width of the expandable column. |
| `multiSelectColumnWidth` | `string` | `'64px'` | `multiSelectColumnWidth` | gap | verified | multiSelectColumnWidth: The width of the multi-select column. |
| `selectAllItemsText` | `string` | `'Select all items'` | `selectAllItemsText` | gap | verified | Text for "Select all items" option in the bulk selection menu. |
| `selectAllTooltipText` | `string` | `''` | `selectAllTooltipText` | gap | verified | Tooltip text for "Select all items" option in the bulk selection menu. |
| `selectAllAssistiveText` | `string` | `'Select all options'` | `selectAllAssistiveText` | gap | verified | Assistive text for the bulk selection menu trigger. |
| `clearSelectionText` | `string` | `'Clear selection'` | `clearSelectionText` | gap | verified | Text for "Clear selection" option in the bulk selection menu. |
| `disableClearSelection` | `boolean` | `false` | `disableClearSelection` | gap | verified | "Clear selection" option state in the bulk selection menu. |
| `rowId` | `string` | `''` | `rowId` | gap | verified | rowId: String - Unique identifier for the row. |
| `selected` | `boolean` | `false` | `selected` | gap | verified | selected: Boolean indicating whether the row is selected.
Reflects the `selected` attribute. |
| `checkboxSelection` | `boolean` | `false` | `checkboxSelection` | gap | verified | checkboxSelection: Boolean indicating whether rows should be
selectable using checkboxes. |
| `dense` | `boolean` | `false` | `dense` | gap | verified | dense: Boolean indicating whether the table should be displayed
in dense mode. |
| `unread` | `boolean` | `false` | `unread` | gap | verified | Unread row state. |
| `locked` | `boolean` | `false` | `locked` | gap | verified | locked: Boolean indicating whether the row is locked.
If a row is selected before it is locked, it remains selected even after being locked.
A row can be selected and disabled/locked simultaneously. |
| `expandable` | `boolean` | `false` | `expandable` | gap | verified | expandable: Boolean indicating whether the row is expandable. |
| `expanded` | `boolean` | `false` | `expanded` | gap | verified | expanded: Boolean indicating whether the row is expanded. |
| `disabled` | `boolean` | `false` | `disabled` | gap | verified | disabled: Boolean indicating whether the row is disabled.
A disabled row is not allowed to have any user interactions.
A row can be selected and disabled/locked simultaneously. |
| `preventHighlight` | `boolean` | `false` | `preventHighlight` | gap | verified | preventHighlight: Boolean indicating whether the row should not be highlighted. |
| `dimmed` | `boolean` | `false` | `dimmed` | gap | verified | dimmed: Boolean indicating whether the row is dimmed.
A row should not be selected and dimmed simultaneously. |
| `textStrings` | gap | `_defaultTextStrings` | `textStrings` | gap | verified | Localization strings `{ expanded: 'Expanded', collapsed: 'Collapsed' }`. |

### `kyn-header-tr` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The content slot for adding table cells (`kyn-td` or other relevant cells). | verified |
| `expand-placeholder` | Slot for expand placeholder content (like `kyn-td` or other relevant cells). | verified |

### `kyn-th` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `dense` | `boolean` | `false` | `dense` | gap | verified | Determines if the cell should have a denser layout. |
| `align` | `TABLE_CELL_ALIGN` | not documented | `align` | gap | verified | Supported values `left`, `center`, `right`, `inherit`, `justify`. |
| `sortable` | `boolean` | `false` | `sortable` | gap | verified | Specifies if the column is sortable.
If set to true, an arrow icon will be displayed unpon hover,
allowing the user to toggle sort directions. |
| `sortDirection` | `SORT_DIRECTION` | not documented | `sortDirection` | gap | verified | Supported values `''`, `asc`, `desc`. |
| `headerLabel` | `string` | `''` | `headerLabel` | gap | verified | The textual content associated with this component.
Represents the primary content or label that will be displayed. |
| `sortKey` | `string` | `''` | `sortKey` | gap | verified | The unique identifier representing this column header.
Used to distinguish between different sortable columns and
to ensure that only one column is sorted at a time. |
| `visiblyHidden` | `boolean` | `false` | `visiblyHidden` | gap | verified | Determines whether the content should be hidden from visual view but remain accessible
to screen readers for accessibility purposes. When set to `true`, the content
will not be visibly shown, but its content can still be read by screen readers.
This is especially useful for providing additional context or information to
assistive technologies without cluttering the visual UI. |
| `width` | `string` | `''` | `width` | gap | verified | Sets a fixed width for the cell.
Accepts standard CSS width values (e.g., '150px', '50%'). |
| `maxWidth` | `string` | `''` | `maxWidth` | gap | verified | Sets a maximum width for the cell.
Accepts standard CSS width values (e.g., '150px', '50%'). |
| `minWidth` | `string` | `''` | `minWidth` | gap | verified | Sets a minimum width for the cell;
Accepts standard CSS width values (e.g., '150px', '50%'). |
| `resizable` | `boolean` | `false` | `resizable` | gap | verified | Enables resizing for this column.
When true, a resize handle appears on the right edge of the column. |
| `assistiveResizeText` | `string` | `'Column resize'` | `assistiveResizeText` | gap | verified | Assistive resize handle text for screen readers. |
| `resizeMinWidth` | `string` | `'0px'` | `resizeMinWidth` | gap | verified | Sets a resize minimum width for the cell(supports 'px'.e.g., '150px'); |
| `resizeMaxWidth` | `string` | `''` | `resizeMaxWidth` | gap | verified | Sets a resize maximum width for the cell (supports 'px'e.g., '150px'); |

### `kyn-th` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The content slot for adding header text or content. | verified |
| `column-filter` | slot for column filter. | verified |

### `kyn-table-legend-item` properties

None.

### `kyn-table-legend-item` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | Default slot for icon and text. | verified |

### `kyn-table-legend` properties

None.

### `kyn-table-legend` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | Default slot for Legend Items. | verified |

### `kyn-tr` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `rowId` | `string` | `''` | `rowId` | gap | verified | rowId: String - Unique identifier for the row. |
| `selected` | `boolean` | `false` | `selected` | gap | verified | selected: Boolean indicating whether the row is selected.
Reflects the `selected` attribute. |
| `checkboxSelection` | `boolean` | `false` | `checkboxSelection` | gap | verified | checkboxSelection: Boolean indicating whether rows should be
selectable using checkboxes. |
| `dense` | `boolean` | `false` | `dense` | gap | verified | dense: Boolean indicating whether the table should be displayed
in dense mode. |
| `unread` | `boolean` | `false` | `unread` | gap | verified | Unread row state. |
| `locked` | `boolean` | `false` | `locked` | gap | verified | locked: Boolean indicating whether the row is locked.
If a row is selected before it is locked, it remains selected even after being locked.
A row can be selected and disabled/locked simultaneously. |
| `expandable` | `boolean` | `false` | `expandable` | gap | verified | expandable: Boolean indicating whether the row is expandable. |
| `expanded` | `boolean` | `false` | `expanded` | gap | verified | expanded: Boolean indicating whether the row is expanded. |
| `disabled` | `boolean` | `false` | `disabled` | gap | verified | disabled: Boolean indicating whether the row is disabled.
A disabled row is not allowed to have any user interactions.
A row can be selected and disabled/locked simultaneously. |
| `preventHighlight` | `boolean` | `false` | `preventHighlight` | gap | verified | preventHighlight: Boolean indicating whether the row should not be highlighted. |
| `dimmed` | `boolean` | `false` | `dimmed` | gap | verified | dimmed: Boolean indicating whether the row is dimmed.
A row should not be selected and dimmed simultaneously. |
| `textStrings` | gap | `_defaultTextStrings` | `textStrings` | gap | verified | Localization strings `{ expanded: 'Expanded', collapsed: 'Collapsed' }`. |

### `kyn-tr` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The content slot for adding table cells (`kyn-td` or other relevant cells). | verified |
| `expand-placeholder` | Slot for expand placeholder content (like `kyn-td` or other relevant cells). | verified |

### `kyn-table-toolbar` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `tableTitle` | `string` | `''` | `tableTitle` | gap | verified | The title for the toolbar |
| `tableSubtitle` | `string` | `''` | `tableSubtitle` | gap | verified | The subtitle for the toolbar |

### `kyn-table-toolbar` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | The primary content slot for controls, buttons, or other toolbar content. | verified |

### `kyn-table-skeleton` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `rows` | `number` | `5` | `rows` | gap | verified | Number of skeleton rows to display. |
| `showPagination` | `boolean` | `false` | `showPagination` | gap | verified | Shows/hides pagination skeleton. |
| `dense` | `boolean` | `false` | `dense` | gap | verified | Sets dense mode value. |
| `striped` | `boolean` | `false` | `striped` | gap | verified | Sets striped rows value. |
| `hideTableTitles` | `boolean` | `false` | `hideTableTitles` | gap | verified | Show/hide table header. |
| `fixedLayout` | `boolean` | `false` | `fixedLayout` | gap | verified | Fixed layout boolean. |
| `tableTitle` | `string` | `''` | `tableTitle` | gap | verified | Sets title to display in the table toolbar. |
| `tableSubtitle` | `string` | `''` | `tableSubtitle` | gap | verified | Sets subtitle to display in the table toolbar. |
| `showGlobalFilter` | `boolean` | `false` | `showGlobalFilter` | gap | verified | Shows/hides golbal filter skeleton. |

### `kyn-table-skeleton` slots

None.

### `kyn-table` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `checkboxSelection` | `boolean` | not documented | `checkboxSelection` | gap | verified | checkboxSelection: Boolean indicating whether rows should be
selectable using checkboxes. |
| `striped` | `boolean` | `false` | `striped` | gap | verified | striped: Boolean indicating whether rows should have alternate
coloring. |
| `stickyHeader` | `boolean` | `false` | `stickyHeader` | gap | verified | stickyHeader: Boolean indicating whether the table header should be sticky.
Must also set a height or max-height on kyn-table-container. |
| `dense` | `boolean` | `false` | `dense` | gap | verified | dense: Boolean indicating whether the table should be displayed
in dense mode. |
| `fixedLayout` | `boolean` | `false` | `fixedLayout` | gap | verified | fixedLayout: Boolean indicating whether the table should have a fixed layout.
This will set the table's layout to fixed, which means the table and column widths
will be determined by the width of the columns and not by the content of the cells.
This can be useful when you want to have a consistent column width across multiple tables. |
| `enableBulkSelection` | `boolean` | `false` | `enableBulkSelection` | gap | verified | enableBulkSelection: Boolean indicating whether to show the bulk selection menu in the header when checkboxSelection is enabled. |

### `kyn-table` slots

None.

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-tbody` | `on-rows-change` | gap | gap / gap | Table body rows change. | `kyn-tbody` | verified |
| `kyn-header-tr` | `on-bulkselect-all` | gap | gap / gap | Lower-level signal. Exact trigger: gap. | `kyn-header-tr` | verified |
| `kyn-header-tr` | `on-header-checkbox-toggle` | gap | gap / gap | Lower-level signal. Exact trigger: gap. | `kyn-header-tr` | verified |
| `kyn-header-tr` | `on-row-select` | gap | gap / gap | Lower-level signal. Exact trigger: gap. | `kyn-header-tr` | verified |
| `kyn-header-tr` | `table-row-expando-beingtoggled` | gap | gap / gap | Lower-level signal. Exact trigger: gap. | `kyn-header-tr` | verified |
| `kyn-header-tr` | `table-row-expando-toggled` | gap | gap / gap | Lower-level signal. Exact trigger: gap. | `kyn-header-tr` | verified |
| `kyn-th` | `on-sort-changed` | `{ sortDirection: string, sortKey: string }` | gap / gap | Sort direction changes. | `kyn-th` | verified |
| `kyn-th` | `on-column-resize` | `{ columnIndex: number, newWidth: string }` | gap / gap | Column is resized. | `kyn-th` | verified |
| `kyn-tr` | `on-row-select` | gap | gap / gap | Lower-level signal. Exact trigger: gap. | `kyn-tr` | verified |
| `kyn-tr` | `table-row-expando-beingtoggled` | gap | gap / gap | Lower-level signal. Exact trigger: gap. | `kyn-tr` | verified |
| `kyn-tr` | `table-row-expando-toggled` | gap | gap / gap | Lower-level signal. Exact trigger: gap. | `kyn-tr` | verified |
| `kyn-table` | `on-row-selection-change` | `{ mode, selectedRow, selectedRows, excludedRowIds? }` | gap / gap | Individual selection changes. Mode values are a gap. | `kyn-table` | verified |
| `kyn-table` | `on-all-rows-selection-change` | `{ mode, selectedRows }` | `false` / `true` | Bulk selection changes. Modes `select_all`, `select_visible_all`, `clear_all`. | `kyn-table` | verified |

### Properties on multiple elements

- Must set `striped`, `stickyHeader`, `dense`, and `checkboxSelection` on `kyn-table` for table-wide behavior. Child properties also appear in the manifest. Exact inheritance and override precedence require source confirmation.
- Must set column alignment on the corresponding header and body cells. Must set each selectable record's `rowId` on its `kyn-tr`.

## Visual QA reference

### Density

Figma defines Comfort, Compact, and Dense. Runtime exposes default and `dense`. The December 9 density discussion set the design target for standard column header top and bottom padding. Comfort preserves the existing `16px` per edge reported by UI. The Figma binding update and runtime parity for Compact and Dense are pending verification.

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Standard column header padding, left and right, each | `density-M` | `16px` | `8px` | `4px` | figma |
| Standard column header padding, top and bottom, each | `density-M` | `16px` | `8px` | `4px` | figma |
| Stacked parent group label padding, top and bottom, each | `density-XS` | `8px` | `4px` | `4px` | figma |
| Column filter area padding around the slotted control | `density-XS` | `8px` | `4px` | `4px` | figma |
| Standard body cell padding, all four edges, each | `density-M` | `16px` | `8px` | `4px` | figma |

The stacked parent group label and column filter area retain `density-XS`. These values apply to the table’s filter area padding. Slotted controls use their own component sizing. See the supplied Storybook inspector captures for Stacked Header and Column Filtering.

### Layout and spacing

For nested controls, apply density only to properties intentionally bound to density tokens. The checkbox box-to-label gap follows component size (`8px` for L/M and `4px` for S/XS). Changing table density at a fixed checkbox size preserves that gap. Nested buttons and inputs also follow their component size.

Must size rows and headers to content. Must not set explicit row or header heights.

| Element | Observed height | Status |
| --- | --- | --- |
| Standard body cell | `56px` | observed |
| Column header | `46px` | observed |
| Stacked parent header | `32px` | observed |

### Typography

| Element | Figma style | Size / line height | Status |
| --- | --- | --- | --- |
| Column and stacked header labels | Body Compact Strong, `Ui-02-Md (500)` | `14px` / `18px` | figma |
| Body, aggregate and density-specific typography | gap | gap | gap |

### States and tokens

Must not hard-code hex values. Use built-in styling while CSS token mappings are open.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Standard column header fill | `Background/Container/Soft` | gap | `#191D21` | observed |
| Stacked parent header fill | `Background/Table/header` | gap | `#2C3236` | observed |
| Stacked parent header stroke | `Border/Level/Tertiary` | gap | `1px` inside stroke | observed |
| Odd row fill | `Table Row Odd Background` | gap | `#222527` | observed |
| Even row fill | `Table Row Even Background` | gap | `#1E2123` | observed |

#### Component Library row background bindings

| Component variable | No striping | Striping enabled | Hover | Status |
| --- | --- | --- | --- | --- |
| `Table Row Odd Background` | `Background/Table/row` | `Background/Table/row` | `Background/UI/Hollow/Hover` | figma |
| `Table Row Even Background` | `Background/Table/row` | `Background/Table/alt-row` | `Background/UI/Hollow/Hover` | figma |

#### Foundation theme aliases

| Semantic variable | Light alias | Dark alias | Status |
| --- | --- | --- | --- |
| `Background/Table/row` | `Cool Gray/3` | `Cool Gray/90` | figma |
| `Background/Table/alt-row` | `Cool Gray/7` | `Cool Gray/93` | figma |
| `Background/Table/header` | `Cool Gray/10` | `Interactive/105` | figma |
| `Background/Table/footer` | `Cool Gray/10` | `Interactive/105` | figma |
| `Background/Table/row-active` | `Interactive/10` | `Interactive/100` | figma |
| `Background/Table/row-active-nested` | `Cool Gray/3` | `Interactive/90` | figma |
| `Background/UI/Hollow/Hover` | `Interactive/10` | `Interactive/70` | figma |
| `Background/Container/Soft` | `Interactive/5` | `Interactive/113` | figma |

## Library maintainer notes

- Confirm a supported table and scroll region naming mechanism.
- Confirm whether Compact will receive a runtime setting.
- Confirm the proposed span calculation `dataColumns + (checkboxSelection ? 1 : 0) + (expandable ? 1 : 0)` for both empty and expanded rows. Confirm how expanded-row state synchronizes.
- Document flag propagation, exact event flags and selection semantics.

## Acceptance criteria

#### Table visual QA

| Given | When | Expected result |
| --- | --- | --- |
| A standard column header in Comfort | Inspect the target design | Top and bottom padding measure `16px` each. |
| A stacked parent group label or column filter area | Inspect its padding in Comfort, Compact, and Dense | Padding is `8px` in Comfort and `4px` in Compact and Dense. |
| A labeled checkbox nested in a table | Change table density while keeping checkbox size fixed | The box-to-label gap stays `8px` for L/M or `4px` for S/XS. |
| A standard column header and body cell in Comfort | Switch the target design to Compact | Header uses `8px` per edge. Body uses `8px` per edge. |
| The same header and body cell in Compact | Switch the target design to Dense | Header uses `4px` per edge. Body uses `4px` per edge. |
| A table uses the `DT - BG` row bindings | Enable striping | Odd rows use `Background/Table/row` and even rows use `Background/Table/alt-row`. |
| An eligible row receives hover | Apply the hover state | Both odd and even rows use `Background/UI/Hollow/Hover` in either theme. |

#### Header interactions

| Given | When | Expected result |
| --- | --- | --- |
| A bounded table container with `stickyHeader` enabled | Scroll the body vertically | The header remains visible. |
| A sortable header with a unique `sortKey` | Change sort direction | `on-sort-changed` includes that key and the new direction. The application uses the event to update the records when needed. |
| A column with `resizable` enabled and pixel resize bounds | Resize the column | The width respects the bounds and `on-column-resize` reports the column index and new width. |

#### Selection and row state

| Given | When | Expected result |
| --- | --- | --- |
| Checkbox selection is enabled and the bulk menu is active | Select all items | The table emits `on-all-rows-selection-change` with mode `select_all`. |
| Select all is active | Deselect an individual record | `on-row-selection-change` includes the deselected record's ID in `excludedRowIds`. |
| A selected row becomes locked | The row re-renders | Its selected state is retained. |

#### Empty table body

| Given | When | Expected result |
| --- | --- | --- |
| A filter leaves the table with zero results | Render the empty state | The headers remain visible and the empty-state row spans the intended columns. |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| DT-GAP-01 | The reviewed release has no separate Compact setting. Verify the Figma binding update and runtime header padding against the agreed `density-M` targets. | Must use default or `dense`. Must not emulate Compact with CSS overrides. | open | UI and Design |
| DT-GAP-02 | Code token mappings, exact state colors, footer aliases, and specialized density bindings are unverified. | Must use built-in styling and must not hard-code hex values. | open | UI and Design |
| DT-GAP-03 | Accessible naming for the table and scroll container is unconfirmed. | Must provide a visible title and verify an accessible naming mechanism before relying on it. | open | UI |
| DT-GAP-04 | Selection dataset scope, individual event modes, and exclusions across pages are unconfirmed. | Must confirm the contract before enabling dataset-wide bulk actions. | open | UI |
| DT-GAP-05 | Utility-column span and interactive expanded-row synchronization are unconfirmed. | Must verify utility-column spans before enabling selection or expansion with spanning rows. | open | UI |
| DT-GAP-06 | Child context precedence, attribute reflection, and event propagation beyond the bulk event are unconfirmed. | Must configure table-wide flags on the table and listen directly on emitters. | open | UI |

## References

- [Storybook Data Table](https://shidoka-applications.netlify.app/?path=/docs/components-data-display-data-table--docs). API transcribed from supplied screenshots and Basic story markup.
- [Shidoka GitBook Data Tables](https://kyndryl.gitbook.io/shidoka-design-system/components/data-display/data-tables#specs).
- Supplied Figma screenshots of Column Head, Stacked Header, standard Data cells, odd and even row fills, and Foundation density bindings.
- Applications `custom-elements.json` from `main`.
- Will's agent readability review for Applications `2.124.2`.
- December 9, 2026 Dashboard Density discussion with Will and Diana. Source for the standard column header padding decision and the nested checkbox size rule.
- Supplied December 9, 2026 Storybook inspector captures and design confirmation for stacked parent header and column filter padding.
