---
id: kyn-dropdown
type: component
title: Dropdown
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/dropdown"
owner: Diana
last-reviewed: 2026-12-18
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-form-inputs-dropdown--docs&args=size:xs"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/form-inputs/dropdown"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=4622-207928&t=cgG4j9xBBKX7iDqc-1"
aliases: [single select, multi-select dropdown, searchable dropdown, enhanced dropdown, grouped options, add new option]
related: []
---

# Dropdown

## Usage

### Purpose

Dropdown lets a user choose one or more values from a list in a form, filter or setting. Enhanced options add context to choices that are difficult to distinguish by name alone.

### When to use

- **Should** use standard options for self-explanatory choices and enhanced options when a description, tag or type affects the decision.
- **May** enable search for a long list, group related options under one level of headings or allow creation when the product accepts new values.
- **May** use inline single or multi-select for a compact choice without search. **Must** use the outlined field for search.
- **Should** pair Dropdown and Button at the same Component Size so their heights align. **Must not** use page density to size either control.
- **Should not** use Enhanced Dropdown at XS. **Should** choose S or larger for rich content, or standard options when XS is required.

### When not to use

- **Should** use Text Input when entering a known value is faster than finding it in a list.
- **Should** use Radio Buttons for a short set of mutually exclusive choices that must stay visible.
- **Must** use an action menu for commands that execute immediately.

### Content rules

- **Must** supply a meaningful field label. A placeholder can suggest a choice but disappears after selection.
- **Should** front-load distinguishing words in option titles and keep descriptions brief.
- **Should** keep unavailable choices visible and disabled when users need to know they exist.
- **Must** explain how to correct invalid input. **Should** reserve warnings for non-blocking guidance.

### Composition

- **Must** place option elements directly inside `kyn-dropdown`. **May** insert `kyn-dropdown-category` before each group as a sibling of its options.
- **Must** supply a stable, unique, nonempty string per choice. **Must not** use `selectAll` as a business value because the click handler reserves it.
- **Must** use `kyn-enhanced-dropdown-option` with a named `title` for rich choices. **Should** pair enhanced children with the parent enhanced mode so the built-in Select all row uses the matching variant.
- **Must** maintain the application option collection after add or remove requests and reconcile removed selections. **Must not** interpret an add request as a selection change.

### Behavior handled by the component

The published Dropdown manages opening, positioning, option highlighting, selection, tag display and validation. Single selection closes the list. Multi-selection supports tag removal and clearing while retaining disabled selections. Select all operates on the option collection, including matches hidden by local filtering.

Search normally highlights a prefix match. Local filtering hides nonmatching display text using a case-insensitive substring test. A positive threshold can activate search independently when the option count reaches the threshold.

**Must not rebuild or restyle: the trigger, chevron, search field, menu, selection indicators, tags, clear buttons, Add row, focus outline or validation messages.**

### Accessibility

The default trigger has `role="combobox"`, `aria-expanded`, `aria-controls="options"`, `aria-readonly` and a label reference derived from the field name. The list uses `role="listbox"` and the same label reference. Both option types reflect `role="option"` and `aria-selected`. The warning uses `role="alert"`. The component includes an assertive status region.

- **Must** supply a unique field name and descriptive label, including for inline and visually hidden labels.
- **Must** preserve the built-in keyboard handlers. In the open list, Up and Down navigate, Enter or Space selects a highlighted option, and Escape closes the menu. The list handler restores focus to search or the trigger. Escape inside search targets the trigger.
- **Must** provide a keyboard-operable, named control for any custom anchor and test its expanded state and focus return. The fallback combobox markup is replaced when the anchor slot is populated.
- **Must not** rely on color or an icon alone to distinguish choices.

### Examples

#### Example: inline multi-select without search

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/dropdown';

const field = document.createElement('kyn-dropdown');
field.name = 'channels';
field.label = 'Notification channels';
field.inline = true;
field.multiple = true;
field.value = [];
field.innerHTML = `
  <kyn-dropdown-option value="email">Email</kyn-dropdown-option>
  <kyn-dropdown-option value="chat">Chat</kyn-dropdown-option>`;
document.body.append(field);
```

#### Example: grouped single selection with a direct listener

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/dropdown';

const field = document.createElement('kyn-dropdown');
field.name = 'region';
field.label = 'Region';
field.placeholder = 'Choose a region';
field.size = 'sm';
field.innerHTML = `
  <kyn-dropdown-category>Americas</kyn-dropdown-category>
  <kyn-dropdown-option value="cr">Costa Rica</kyn-dropdown-option>
  <kyn-dropdown-option value="ca">Canada</kyn-dropdown-option>`;
let region = '';
field.addEventListener('on-change', e => { region = e.detail.value; });
document.body.append(field);
```

#### Example: searchable multi-select with limited visible tags

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/dropdown';

const field = document.createElement('kyn-dropdown');
field.name = 'environments';
field.label = 'Environments';
field.multiple = true;
field.value = ['test'];
field.searchable = true;
field.filterSearch = true;
field.limitCount = 1;
field.innerHTML = `
  <kyn-dropdown-option value="test">Test</kyn-dropdown-option>
  <kyn-dropdown-option value="prod">Production</kyn-dropdown-option>`;
let environments = [...field.value];
field.addEventListener('on-change', e => { environments = [...e.detail.value]; });
document.body.append(field);
```

#### Example: enhanced titles in a scrollable context

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/dropdown';

const field = document.createElement('kyn-dropdown');
field.name = 'plan';
field.label = 'Support plan';
field.enhanced = true;
field.fixedPosition = true;
field.innerHTML = `
  <kyn-enhanced-dropdown-option value="standard">
    <span slot="title">Standard</span>
    <span slot="description">Business hours</span>
  </kyn-enhanced-dropdown-option>
  <kyn-enhanced-dropdown-option value="priority">
    <span slot="title">Priority</span>
    <span slot="description">Around the clock</span>
  </kyn-enhanced-dropdown-option>`;
document.body.append(field);
```

#### Example: app-owned creation and removal with plain text

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/dropdown';

const field = document.createElement('kyn-dropdown');
field.name = 'labels';
field.label = 'Labels';
field.multiple = true;
field.value = [];
field.allowAddOption = true;
const choices = new Map();
function addChoice(value) {
  if (!value || value === 'selectAll' || choices.has(value)) return;
  const option = document.createElement('kyn-dropdown-option');
  option.value = value;
  option.textContent = value;
  option.removable = true;
  choices.set(value, option);
  field.append(option);
}
addChoice('Operations');
field.addEventListener('on-add-option', e => addChoice(e.detail.value));
field.addEventListener('on-remove-option', e => {
  const { value } = e.detail;
  choices.get(value)?.remove();
  choices.delete(value);
  field.value = field.value.filter(item => item !== value);
});
document.body.append(field);
```

### Common mistakes

| Common mistake | Correct usage | Status |
| --- | --- | --- |
| Listening for selection on the document | **Must** listen for `on-change` on `kyn-dropdown`. | verified |
| Passing an array as an HTML attribute | **Must** assign an array to the multi-select JavaScript property `value`. | verified |
| Treating a tag limit as a selection cap | **Must** enforce any business limit separately from `limitCount`. | verified |
| Treating AI styling as a recommendation service | **Must** supply choices from the application. | verified |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/dropdown';
```

The attached manifest matches the four Dropdown declarations in Applications `2.124.2`. The package entry point registers all four elements. Runtime details come from the published modules and FormMixin. Attribute names use lowercase HTML spelling. Boolean attributes are true by presence.

### `kyn-dropdown` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | `string` | `''` | `label` | No | verified | Field label |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | `size` | No | verified | Trigger size |
| `kind` | `'ai' \| 'default'` | `'default'` | `kind` | No | verified | Visual treatment only |
| `inline` | `boolean` | `false` | `inline` | No | verified | Transparent at rest, visually hidden label |
| `caption` | `string` | `''` | `caption` | No | verified | Supporting copy |
| `placeholder` | `string` | `''` | `placeholder` | No | verified | First render replaces an empty hint with `Search`, `Select items` or `Select an option` according to mode |
| `open` | `boolean` | `false` | `open` | Yes | verified | Menu visibility |
| `searchable` | `boolean` | `false` | `searchable` | No | verified | Enables search at zero threshold |
| `searchThreshold` | `number` | `0` | `searchthreshold` | No | verified | Positive count gates search and enables it at the threshold even without `searchable` |
| `enhanced` | `boolean` | `false` | `enhanced` | No | verified | Uses enhanced Select all markup |
| `readonly` | `boolean` | `false` | `readonly` | Yes | verified | Prevents editing and user opening |
| `filterSearch` | `boolean` | `false` | `filtersearch` | No | verified | Hides nonmatches instead of prefix highlighting |
| `multiple` | `boolean` | `false` | `multiple` | No | verified | Enables array selection |
| `required` | `boolean` | `false` | `required` | No | verified | Validates an empty selection unless read-only |
| `hideLabel` | `boolean` | `false` | `hidelabel` | No | verified | Keeps the label visually hidden |
| `disabled` | `boolean` | `false` | `disabled` | No | verified | Blocks interaction |
| `hideTags` | `boolean` | `false` | `hidetags` | No | verified | Suppresses selected tag list |
| `limitCount` | `number` | `0` | `limitcount` | No | verified | Positive number limits visible tags, zero disables limiting |
| `selectAll` | `boolean` | `false` | `selectall` | No | verified | Adds bulk choice in multiple mode |
| `selectAllText` | `string` | `'Select all'` | `selectalltext` | No | verified | Bulk choice label |
| `menuMinWidth` | `string` | `'120px'` | `menuminwidth` | No | verified | CSS minimum menu width |
| `openDirection` | `'auto' \| 'up' \| 'down'` | `'auto'` | `opendirection` | No | verified | Menu placement preference |
| `textStrings` | `object` | `{ title: 'Dropdown', selectedOptions: 'List of selected options', requiredText: 'Required', errorText: 'Error', clearAll: 'Clear all', clear: 'Clear', addItem: 'Add item...', add: 'Add', duplicateOption: 'Duplicate option. Please select a unique option.', addOptionInvalid: 'Please check this value and try again.', showAll: 'Show all', showLess: 'Show less', warning: 'Warning', }` | `textstrings` | No | verified | Merged with built-in strings |
| `allowAddOption` | `boolean` | `false` | `allowaddoption` | No | verified | Enables option creation |
| `fixedPosition` | `boolean` | `false` | `fixedposition` | No | verified | Viewport-relative menu positioning |
| `preventDuplicateAddOption` | `boolean` | `true` | `preventduplicateaddoption` | No | verified | Checks new entries for duplicates |
| `allowDuplicateSelections` | `boolean` | `true` | `allowduplicateselections` | No | verified | Allows repeated values in multi-selection |
| `searchText` | `string` | `''` | `searchtext` | No | verified | Search input text |
| `value` | `string \| string[]` | `''` | `value` | No | verified | FormMixin starts with an empty string. **Must** initialize multiple selection with a JavaScript array. |
| `name` | `string` | `''` | `name` | No | verified | Form key and internal label ID suffix |
| `invalidText` | `string` | `''` | `invalidtext` | No | verified | Custom validity error |
| `warnText` | `string` | `''` | `warntext` | No | verified | Non-blocking warning |

### `kyn-dropdown` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Slot for dropdown options. | verified |
| `tooltip` | Slot for tooltip. | verified |
| `anchor` | Slot for custom dropdown anchor element. If not provided, defaults to standard input-style anchor. | verified |
| `add-option-input` | Slot for providing a custom "Add new option" input. | verified |
| `add-option-button` | Slot for providing a custom "Add new option" button. | verified |

### `kyn-dropdown-category` properties

None.

### `kyn-dropdown-category` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Slot for category title text. | verified |

### `kyn-dropdown-option` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `value` | `string` | `''` | `value` | No | verified | Choice identifier |
| `disabled` | `boolean` | `false` | `disabled` | No | verified | Blocks this choice |
| `allowAddOption` | `boolean` | `false` | `allowaddoption` | No | verified | Parent-controlled creation mode |
| `removable` | `boolean` | `false` | `removable` | No | verified | Allows removal in creation mode unless the single-selection check takes precedence |
| `indeterminate` | `boolean` | `false` | `indeterminate` | Yes | verified | Partial selection indicator |
| `readonly` | `boolean` | `false` | `readonly` | Yes | verified | Parent-controlled read-only state |
| `role` | `string` | `'option'` | `role` | Yes | verified | Component-managed option role |
| `ariaSelected` | `string` | `'false'` | `aria-selected` | Yes | verified | Component-managed selection state |

### `kyn-dropdown-option` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Slot for option text. | verified |
| `icon` | Slot for option icon. Icon size should be `16px` only. | verified |

### `kyn-enhanced-dropdown-option` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `value` | `string` | `''` | `value` | No | verified | Choice identifier |
| `disabled` | `boolean` | `false` | `disabled` | No | verified | Blocks this choice |
| `readonly` | `boolean` | `false` | `readonly` | Yes | verified | Parent-controlled read-only state |
| `allowAddOption` | `boolean` | `false` | `allowaddoption` | No | verified | Parent-controlled creation mode |
| `removable` | `boolean` | `false` | `removable` | No | verified | Allows removal in creation mode unless the single-selection check takes precedence |
| `indeterminate` | `boolean` | `false` | `indeterminate` | Yes | verified | Partial selection indicator |
| `role` | `string` | `'option'` | `role` | Yes | verified | Component-managed option role |
| `ariaSelected` | `string` | `'false'` | `aria-selected` | Yes | verified | Component-managed selection state |
| `kind` | `'ai' \| 'default'` | `'default'` | None | No | verified | Internal state synchronized from parent, no public attribute |

### `kyn-enhanced-dropdown-option` slots

| Slot | Content | Status |
| --- | --- | --- |
| `icon` | Slot for option icon. Icon size should be `16px` only. | verified |
| `title` | Slot for option title text. | verified |
| `tag` | Inline tag beside the title, omitted while selected. | verified |
| `description` | Slot for option description text. | verified |
| `optionType` | Slot for option type label. | verified |
| Default (unnamed) | Manifest lists fallback text, but the render template has no unnamed slot. **Must** use `title`. | gap |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-dropdown` | `on-change` | `{ value: string \| string[] }` | No / No | Option activation, list selection, tag removal, bulk selection or clearing. Direct assignment does not emit. Search-input Enter has a separate path without explicit dispatch. | `kyn-dropdown` | verified |
| `kyn-dropdown` | `on-search` | `{ searchText: string }` | No / No | Search input or search clear, not property assignment | `kyn-dropdown` | verified |
| `kyn-dropdown` | `on-clear-all` | `{ value: string[] }` | No / No | Multi-select clear after `on-change`, including retained disabled values | `kyn-dropdown` | verified |
| `kyn-dropdown` | `on-add-option` | `{ value: string }` | No / No | Valid nonempty trimmed addition by button or Enter | `kyn-dropdown` | verified |
| `kyn-dropdown` | `kind-changed` | `'ai' \| 'default'` | Yes / Yes | Reactive kind update, including initialization | Parent for appearance only | verified |
| `kyn-dropdown-option` | `on-click` | `{ selected: boolean, value: string, origEvent: Event }` | Yes / Yes | User activation by pointer or keyboard | Parent handles internally. **Must** use parent `on-change` for selection. | verified |
| `kyn-dropdown-option` | `on-remove-option` | `{ value: string }` | Yes / Yes | User activates removal | `kyn-dropdown` for application removal | verified |
| `kyn-dropdown-option` | `on-blur` | `{ origEvent: FocusEvent }` | Yes / Yes | Option loses focus, including programmatic focus moves | Option for focus observation only | verified |
| `kyn-enhanced-dropdown-option` | `on-click` | `{ selected: boolean, value: string, origEvent: Event }` | Yes / Yes | User activation by pointer or keyboard | Parent handles internally. **Must** use parent `on-change` for selection. | verified |
| `kyn-enhanced-dropdown-option` | `on-remove-option` | `{ value: string }` | Yes / Yes | User activates removal | `kyn-dropdown` for application removal | verified |
| `kyn-enhanced-dropdown-option` | `on-blur` | `{ origEvent: FocusEvent }` | Yes / Yes | Option loses focus, including programmatic focus moves | Option for focus observation only | verified |
| `document` | `kyn-dropdown-open` | `{ source: Dropdown }` | No / No | Internal request to close peers, including search opening | `document` internally only | verified |

### Properties on multiple elements

| Property | Ownership and propagation | Status |
| --- | --- | --- |
| `value` | **Must** set selection on the parent and identifiers on children. The parent derives selected states. | verified |
| `multiple`, `readonly`, `allowAddOption` | **Must** set on the parent. It updates both option types. Child `multiple` is internal. | verified |
| `disabled` | **Must** set on the parent for the whole field or on individual unavailable choices. Parent disabling does not rewrite option flags. | verified |
| `kind` | **Must** set on the parent. Both option types synchronize through `kind-changed`. | verified |
| `size` | **Must** set on the parent. Neither option type exposes a matching size property. | verified |
| `role`, `ariaSelected`, `indeterminate` | **Must** leave option semantics and bulk partial selection under component control. | verified |

### Dropdown form and focus methods

| Element | Member | Effect | Status |
| --- | --- | --- | --- |
| `kyn-dropdown` | `checkValidity()` | Returns validity through ElementInternals | verified |
| `kyn-dropdown` | `reportValidity()` | Reports validity and returns the result | verified |
| `kyn-dropdown` | `validity` | Read-only validity state | verified |
| `kyn-dropdown` | `validationMessage` | Read-only validation message | verified |
| Both option types | `focus(options?)` | Forwards focus to the internal menu item | verified |

## Visual QA reference

### Density

**Must** evaluate the trigger, label, caption, label-to-field gap and field-to-caption gap by Component Size. Standard options inherit the trigger size. Enhanced rows keep their own layout. Density controls surrounding layout and group spacing. **Must not** resize a field when only page density changes.

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Field proportions | `Component Size` | Chosen size | Chosen size | Chosen size | figma |
| Dropdown density switch | None in the published API | None | None | None | verified |

### Layout and spacing

**Must not** set explicit heights or override component padding. Dimensions describe design targets or published CSS declarations. Figma input-base bindings come from captures 1-8. Component Size exports supply the four modes.

| Element | Source | L · `lg` | M · `md` | S · `sm` | XS · `xs` | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Trigger height | `Component Size / Height` | `56px` | `48px` | `32px` | `24px` | figma |
| Trigger height | Published CSS | `56px` | `48px` | `32px` | `26px` | verified |
| Button height | Published Button CSS | `56px` | `48px` | `32px` | `24px` | verified |
| Standard option height | Inherits trigger design size | `56px` | `48px` | `32px` | `24px` | figma |
| Standard option height | Published option CSS | `48px` | `48px` | `48px` | `48px` | verified |
| Input-base gap | `Component Size / Gap` | `8px` | `8px` | `4px` | `4px` | figma |
| Vertical padding | `Component Size / Vertical Padding` | `16px` | `12px` | `4px` | `2px` | figma |
| Chevron | `Component Size / Icon` | `16px` | `16px` | `14px` | `14px` | figma |
| Horizontal inset | `Spacing / spacer-16` | `16px` | `16px` | `16px` | `16px` | figma |
| Corner radius | `Size / Radius/radius-XS` | `4px` | `4px` | `4px` | `4px` | figma |

| Part | Source and check | Status |
| --- | --- | --- |
| Trigger | CSS radius `4px`, minimum width `95px`, left padding `16px`, right reserve `48px` or `80px` for search or invalid state. Chevron inset `16px`. | verified |
| Input-base example | Capture 2 shows `376px` width. **Must not** impose a fixed width. | observed |
| Clear control | Capture 9 shows an XS ghost instance. Scope across variants is unverified. | observed |
| Standard row | CSS height `48px`, padding `16px`, gap `8px`. No trigger-size switch in option CSS. | verified |
| Enhanced row | CSS minimum height `74px`, padding `16px`. Content can increase height. | verified |
| Category and menu | Category padding `16px` vertical and `12px` horizontal. Menu maximum height `280px`. | verified |
| Add row | CSS padding `12px` vertical and `16px` horizontal, gap `12px`. Fallback button uses `small`. Fallback input has no explicit size. | verified |
| Enhanced sizing | Retains its existing content-driven layout at every trigger size. XS use is discouraged. | figma |
| Label and caption spacing | Both distances to the field follow Component Size. Exact layer aliases have not been verified. | figma |

#### Add new option sizing

**Must** check both nested controls manually in Figma after a trigger size change. The current Figma setup cannot apply the two size groups automatically. The mapping is a confirmed requirement independent of density.

| Dropdown | Text Input | Add button | Source | Status |
| --- | --- | --- | --- | --- |
| L or M | M | M | Design target | figma |
| S or XS | S | S | Design target | figma |
| All sizes | M (`md` by default) | S (`small`) | Published fallback controls | verified |
| L or M | Matches M | S instead of M | Button mismatch | gap |
| S or XS | M instead of S | Matches S | Input mismatch | gap |

### Typography

| Element | Source | L · `lg` | M · `md` | S · `sm` | XS · `xs` | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Input text | `Component Size / Font` | `16px` | `16px` | `14px` | `12px` | figma |
| Input line height | `Component Size / Line Height` | `24px` | `24px` | `18px` | `16px` | figma |
| Trigger font size | Published CSS | `16px` | `16px` | `14px` | `12px` | verified |
| Trigger line height | Published CSS | `18px` | `24px` | `18px` | `18px` | verified |

| Element | Typography source | Status |
| --- | --- | --- |
| Input | Figma captures 6-7 show Roboto Regular with size and line-height bindings. | figma |
| Optional text | Capture 10 shows Roboto `400` at `16px` / `24px`. **Must not** infer a scale from one instance. | observed |
| Label and caption | CSS uses responsive utility families `--kd-font-size-utility-2-sm` and `--kd-font-size-utility-3-sm` at the smallest breakpoint. | verified |
| Label and caption by field size | Typography follows Component Size, independent of Density. Individual style aliases are unverified. | figma |
| Label and caption implementation | Published rules use viewport breakpoints without a corresponding field-size switch. | gap |

### States and tokens

**Must** compare light and dark themes. **Must not** hard-code hex values. CSS rows identify published declarations, not proof of a matching Figma layer binding. The six additional Figma inspections confirm the shared standard and enhanced option colors for the default theme treatment. The selected fill uses the variable named `Open`. This describes selection at rest, separate from opening the menu. Trigger, focus and AI bindings require separate evidence.

#### Standard and enhanced option design colors

| Option state | Background | Text | Check icon | Status |
| --- | --- | --- | --- | --- |
| Default | `Background/Menu/State/Default` | `Text/Level/Primary` | Absent | figma |
| Hover | `Background/Menu/State/Hover` | `Text/Level/Light` | Not inspected | figma |
| Pressed | `Background/Menu/State/Pressed` | `Text/Level/Light` | Not inspected | figma |
| Selected at rest | `Background/Menu/State/Open` | `Text/Level/Primary` | `Icon/Primary` | figma |
| Disabled | `Background/UI/Default/Disabled` | `Text/Level/Disabled` | Not inspected | figma |

#### Dropdown CSS declarations and Figma bindings

**Must** compare the default and enhanced rows in both themes. A verified CSS declaration does not establish the final computed color across overlapping selectors.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Trigger fill | Not isolated | `--kd-color-background-forms-default` | — | verified |
| Trigger border | Not isolated | `--kd-color-border-forms-default` | — | verified |
| Trigger text | Not isolated | `--kd-color-text-forms-input-field-text` | — | verified |
| Label | Not isolated | `--kd-color-text-forms-label-primary` | — | verified |
| Caption | Not isolated | `--kd-color-text-forms-label-secondary` | — | verified |
| Placeholder | Not isolated | `--kd-color-text-variant-placeholder` | — | verified |
| Trigger hover border | Not isolated | `--kd-color-border-ui-hover` | — | verified |
| Trigger and option focus outline | Not isolated | `--kd-color-border-variants-focus` | — | verified |
| Read-only and disabled fill | Not isolated | `--kd-color-background-forms-disabled` | — | verified |
| Read-only and disabled border | Not isolated | `--kd-color-border-ui-disabled` | — | verified |
| Disabled text | Not isolated | `--kd-color-text-level-disabled` | — | verified |
| Disabled icon and read-only chevron | Not isolated | `--kd-color-icon-disabled` | — | verified |
| Invalid border | Not isolated | `--kd-color-border-variants-destructive` | — | verified |
| Error text | Not isolated | `--kd-color-text-variant-destructive` | — | verified |
| Error icon | Not isolated | `--kd-color-icon-destructive` | — | verified |
| Warning icon | Not isolated | `--kd-color-status-warning-dark` | — | verified |
| List and resting option | `Background/Menu/State/Default` | `--kd-color-background-menu-state-default` | — | verified |
| Option text | `Text/Level/Primary` | `--kd-color-text-level-primary` | — | verified |
| Option check | `Icon/Primary` | `--kd-color-icon-primary` | — | verified |
| Option hover | `Background/Menu/State/Hover` | `--kd-color-background-menu-state-hover` | — | verified |
| Option hover text | `Text/Level/Light` | `--kd-color-text-level-light` | — | verified |
| Option focus without hover | Not isolated | `--kd-color-background-menu-state-focused` | — | verified |
| Option pressed or highlighted | `Background/Menu/State/Pressed` | `--kd-color-background-menu-state-pressed` | — | verified |
| Selected enabled option at rest, shared rule | `Background/Menu/State/Open` | `--kd-color-background-menu-state-open` | — | verified |
| Selected option text | `Text/Level/Primary` | `--kd-color-text-level-primary` | — | verified |
| Pressed option text | `Text/Level/Light` | `--kd-color-text-level-light` | — | verified |
| Disabled option text | `Text/Level/Disabled` | `--kd-color-text-level-disabled` | — | verified |
| Disabled option fill in both option modules | `Background/UI/Default/Disabled` | Published rule uses `--kd-color-background-menu-state-default` | — | gap |
| AI list and option | Not isolated | `--kd-color-background-menu-state-ai-default` | — | verified |
| AI option hover | Not isolated | `--kd-color-background-menu-state-ai-hover` | — | verified |
| AI option focus | Not isolated | `--kd-color-background-menu-state-ai-focused` | — | verified |
| AI option pressed | Not isolated | `--kd-color-background-menu-state-ai-pressed` | — | verified |
| Input-base sample text | `Text/Level/Primary` | Binding parity unconfirmed | — | figma |
| Optional text sample | `Text/Level/Primary` | Binding parity unconfirmed | — | figma |
| Standard selected option | `Background/Menu/State/Open` | Additional `.option[selected]` rule uses `--kd-color-background-menu-state-ai-active`. Computed priority needs QA. | — | gap |

## Library maintainer notes

- **Must** align XS Dropdown height with XS Button and correct L and XS trigger line heights against Component Size. **Should** verify the S and XS chevron renders at `14px` because the template imports a `16px` asset.
- **Must** propagate trigger sizing to standard rows and preserve the existing enhanced layout. **Must** size both nested Add controls M for L/M and S for S/XS.
- **Must** check disabled fills in both option modules against `Background/UI/Default/Disabled`. The Foundation variable `--kd-color-background-ui-default-disabled` exists, but both option modules declare the default menu background.
- **Should** update GitBook to include inline multi-select and XS. Inline search remains excluded. **Should** cover inline multi-select in Storybook with keyboard and tag-removal tests.
- **Should** align enhanced option slot documentation with the rendered template and correct removal payload documentation. The standard option also dispatches `on-blur` despite its omission from the manifest.
- **Should** test Enter in the search input against pointer selection for exactly one change notification. The search handler updates selection without directly calling `emitValue()`.
- **Should** test multiple disabled neighbors, filtered bulk selection, enhanced Select all text, custom anchor focus return and screen-reader naming for search. The combobox references the options wrapper, and the inner listbox has no explicit `aria-multiselectable`.
- **Should** inspect computed selected fills in both themes before treating an AI token in a lower-specificity selector as a visible defect.

## Acceptance criteria

#### Single selection and availability

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| No choices and creation off | The list opens | No selectable option is present. | verified |
| One enabled choice | The user selects it | The label is displayed, the list closes and the parent emits its string value. | verified |
| A disabled choice | The user clicks it | Selection is unchanged. | verified |
| Disabled field | The user clicks the trigger | The menu stays closed. | verified |
| Read-only field with a value | The user focuses and activates the trigger | The value remains visible and unchanged. The menu stays closed. | verified |
| An app loading choices with the field disabled | A user tries to open it | Selection stays unavailable. Loading feedback belongs to the app. | verified |
| A nonempty custom error | Rendering completes | The error message is visible and validity reports a custom error. | verified |
| Only a warning is set on an otherwise valid field | Rendering completes | Warning text appears without a custom validation error. | verified |

#### Search and keyboard interaction

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Open list with enabled options | The user moves with arrows and presses Enter on a highlighted item | The highlighted choice becomes selected. | verified |
| Open non-searchable list | The user presses Escape | The menu closes and focus returns to the trigger. | verified |
| A positive search threshold | The option count reaches the threshold on render | Search is visible even without the searchable flag. | verified |
| Local filtering enabled | The user types text absent from every title | No matching option remains visible. Clearing search restores the choices. | verified |
| A highlighted search result | Enter commits a new choice in the search input | The field value and application selection agree. Exact change-event parity awaits runtime testing. | gap |

#### Multi-selection and enhanced content

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Selections exceed a positive visible tag limit | The user expands and collapses the tags | The visible count changes without dropping selected values. | verified |
| A disabled selection and an enabled selection | The user clears all selections | The disabled value remains in both change and clear payloads. | verified |
| Filtered multi-select with bulk selection | The user selects all | Enabled options outside the visible filter are included. | verified |
| An enhanced option with a title and tag | The user selects it | The title remains and the inline option tag is omitted. | verified |
| An empty or whitespace-only addition | The user attempts to add it | No add request is emitted. | verified |
| A removable option with creation enabled | The user activates its remove control | The parent receives a bubbling request with the option value. The application owns deletion. | verified |

#### Dropdown visual QA

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| A fixed Component Size | Only surrounding density changes | Trigger proportions are unchanged. | figma |
| XS trigger | Design and published CSS are compared | The design target is `24px` and the published height declaration is `26px`. | gap |
| Same-size Button and Dropdown | Heights are compared at L, M, S and XS | Both controls target `56px`, `48px`, `32px` and `24px` respectively. | figma |
| A standard list | Trigger size changes | Each standard option follows the trigger size. | figma |
| An enhanced list | Trigger size changes | Enhanced rows retain their existing layout and accommodate the content. | figma |
| Add new option is visible | The trigger changes from M to S | Both nested controls change from M to S in the design target. | figma |
| Label and caption are visible | Component Size changes | Typography and both gaps follow the field size independently of density. | figma |
| Inline multi-select without search | Two choices are selected | Both values remain selected and can be removed individually. | figma |
| Standard and enhanced options | Default, hover, pressed, selected and disabled states are compared | Corresponding states use the same design colors. Disabled fill is `Background/UI/Default/Disabled`. | figma |
| A long enhanced description | The row grows | Content remains readable without a fixed standard-row height. | figma |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| DD-01 | XS Dropdown is `26px` versus XS Button at `24px`. Dropdown line height is `18px` at L and XS versus design targets of `24px` and `16px`. | **Must** use the published size API without CSS compensation. | gap | Library |
| DD-02 | Standard rows stay `48px` across sizes. The fallback Add button is too small for L/M and the fallback input is too large for S/XS. | **Must** use shipped controls without overriding row heights. **Must** check nested sizes manually in Figma. | gap | Library + design QA |
| DD-03 | Label and caption typography and spacing must follow Component Size. Exact bindings, clear-control sizing and rendered small chevron sizes need QA. | **Must** retain built-in controls and avoid density overrides. | gap | Library + QA |
| DD-04 | GitBook excludes design-approved inline multi-select and omits XS. Live inline multi-select behavior has not been tested. | **May** use inline multi-select without search. **Must** verify keyboard selection and removal before release. | gap | Documentation + QA |
| DD-05 | Enhanced unnamed fallback is absent in the template. Enhanced Select all supplies unnamed content. | **Must** use named titles and avoid enhanced Select all until its label is verified. | gap | Library |
| DD-06 | Search Enter notification parity is unverified. | **Must** read the current field value at submission. **Must not** synthesize duplicate change events. | gap | Library |
| DD-07 | Disabled options use the default menu fill in code. Selected-state cascade, trigger bindings and AI parity need separate QA. | **Must** use shipped theme styles and report mismatches without local overrides. | gap | Library + QA |
| DD-08 | Custom anchor and searchable accessibility need runtime validation. | **Must** test accessible name, keyboard navigation and return focus before release. **Should** prefer the built-in trigger. | gap | Library + QA |
| DD-09 | No dedicated loading or empty-message API in the manifest. | **Must** provide app-level feedback when needed. **Must not** add fake selectable rows. | gap | App |

## References

- [Applications 2.124.2](https://www.npmjs.com/package/@kyndryl-design-system/shidoka-applications/v/2.124.2) — `custom-elements.json`, `components/reusable/dropdown/*.js`, corresponding source maps and `common/mixins/form-input.js`. The supplied `custom-elements(20261218-173605).json` matches the Dropdown declarations.
- [Foundation 2.8.21](https://www.npmjs.com/package/@kyndryl-design-system/shidoka-foundation/v/2.8.21) — `css/root.css` for published CSS variable names.
- [Storybook Dropdown](https://shidoka-applications.netlify.app/?path=/docs/components-form-inputs-dropdown--docs&args=size:xs) and [Enhanced Dropdown](https://shidoka-applications.netlify.app/?path=/docs/components-form-inputs-dropdown-enhanced-dropdown--docs&args=size:xs) — supplied Storybook captures 1-13 document the standard import, examples and controls. Live stories were not exercised.
- [GitBook Dropdown](https://kyndryl.gitbook.io/shidoka-design-system/components/form-inputs/dropdown) — variant guidance, grouping, inline restrictions and content guidance. Diana confirmed inline multi-select despite the published restriction. The size list omits `xs`, which the published package supports.
- [Figma Dropdown](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=4622-207928&t=cgG4j9xBBKX7iDqc-1) — supplied Figma captures 1-10 for field details, 11-14 for option sets and 15-16 for variants. Live node bindings were not independently inspected.
- `Component Size(2).zip`, `Size(3).zip` and `Themes(20261218-173609).zip` — design exports. A variable's presence alone does not establish a layer binding.
- Diana, 2026-12-18, decisions A1-A7 and six Figma inspections from 11:57:29 to 11:57:58 AM — sizing, inline multi-select and shared option state bindings.
- Applications `2.124.2` — `components/reusable/button/button.js` for comparison heights and `kyn-text-input` in `custom-elements.json` for the nested input default.
