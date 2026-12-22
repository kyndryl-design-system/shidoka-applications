---
id: kyn-split-btn
type: component
title: Split Button
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/splitButton"
owner: Diana
last-reviewed: 2026-12-22
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-buttons-actions-split-button--docs&args=size:small"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/buttons-and-actions/split-buttons"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=21003-166369&t=IDwgoafk49HKSzog-1"
aliases: [Split buttons, Split action, Button with dropdown, Primary action menu, kyn-splitbutton-option]
related: [kyn-button, kyn-dropdown]
---

# Split Button

## Usage

### Purpose

A split button runs a frequent action immediately and exposes related alternatives through a separate trigger.

### When to use

- **Should** use a split button when one action is the clear default and at least one alternative is available, such as sending a message now or scheduling it.
- **May** use destructive styling for actions that remove data or cannot be undone.

### When not to use

- **Should** use a single Button when no alternative is available.
- **Should** use a Button Group for equally important visible commands or a Dropdown for choosing a stored value.
- **Must** provide an accessible alternative such as separate buttons when keyboard activation of menu actions cannot be verified in the deployed build.

### Content rules

- **Must** label the primary action with the command it performs immediately.
- **Should** use short, distinct verb phrases for alternatives. A trigger description such as "More send actions" distinguishes it from "Send".

### Composition

- **Must** supply direct option children with distinct, nonempty string values and visible text. Options represent commands and must not contain links or nested controls.
- **May** include one decorative icon alongside the primary label. The component supplies the chevron.
- **Must** route action events once on the host. The app owns command execution, pending feedback and failure recovery.
- **Must** choose a supported Component Size independently of page density. Menu items inherit the trigger's Component Size by design. The current implementation does not propagate size to options.
- **Must** follow Button destructive styling and obtain confirmation before executing a destructive command. The app owns confirmation.

#### Split Button variant selection

| Design style | Host `kind` | Host `destructive` | Status |
| --- | --- | --- | --- |
| Primary | `primary-app` | `false` | figma |
| Secondary | `secondary` | `false` | figma |
| Content | `primary-web` | `false` | figma |
| Destructive Primary | `primary-app` | `true` | figma |
| Destructive Outline | `secondary` | `true` | figma |
| Additional implementation combination without a distinct design variant | `primary-web` | `true` | verified |

**Should** use the five design mappings for new work. **Must not** pass standalone Button kind strings to Split Button.

### Behavior handled by the component

The primary action closes the menu and emits a command. The chevron toggles the menu without executing a command. An enabled option closes the menu and emits its own value through the host. An outside click closes the menu. Opening scrolls the first selected option into view if present and checks viewport placement. Choosing an alternative does not replace the primary label or persist a selection.

**Must not rebuild or restyle: the two buttons, join, chevron, option rows, popup positioning, focus outlines or state colors.**

### Accessibility

| Part | Implementation in Applications `2.124.2` | Status |
| --- | --- | --- |
| Primary | Native `button` with `type="button"` and visible label. Both buttons receive native disabled state. | verified |
| Trigger | Native `button` with `aria-label` and `title` from `description`, `aria-haspopup="true"` and static `aria-expanded="false"` even when open. | verified |
| Popup | `role="listbox"`, `tabindex="0"` and `aria-labelledby` referencing the wrapper ID. List `aria-expanded` tracks `open` and `aria-hidden` tracks its inverse. | verified |
| Option | `role="option"`, `aria-selected` and `aria-disabled`. Highlight is a separate internal state. | verified |
| Trigger keyboard | `Space`, `Enter`, `ArrowUp` and `ArrowDown` enter the open branch. No explicit focus transfer to the list. Native `Enter` click may also toggle. | verified |
| Navigation | Arrows wrap and skip at most one disabled candidate. `Escape` closes and focuses the trigger. The list allows native `Tab`. | verified |
| Activation | List keydown prevents default except for `Tab`. Neither `Enter` nor `Space` dispatches a highlighted option command in that handler. | verified |

- **Must** supply a meaningful visible label, a distinct trigger description and a stable name per instance.
- **Must** test keyboard-only completion and screen reader announcements before release. Highlight alone does not establish activation.

### Examples

#### Example: Route primary and alternative commands once

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/splitButton';

export function mountSend(container, sendNow, schedule) {
  container.innerHTML = `
    <kyn-split-btn name="message-send" label="Send" description="More send actions" size="small">
      <kyn-splitbutton-option value="schedule">Schedule send</kyn-splitbutton-option>
      <kyn-splitbutton-option value="draft" disabled>Save draft</kyn-splitbutton-option>
    </kyn-split-btn>`;
  const control = container.querySelector('kyn-split-btn');
  control.addEventListener('on-click', ({ detail }) => {
    if (detail.value === 1) sendNow();
    if (detail.value === 'schedule') schedule();
  });
}
```

#### Example: Add an optional icon and disable both buttons while pending

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/splitButton';

export function mountExport(container, icon, exportFile) {
  container.innerHTML = `
    <kyn-split-btn name="report-export" label="Export CSV" description="More export formats"
      kind="secondary" iconPosition="right">
      <kyn-splitbutton-option value="pdf">Export PDF</kyn-splitbutton-option>
    </kyn-split-btn>`;
  const control = container.querySelector('kyn-split-btn');
  icon.slot = 'icon';
  icon.setAttribute('aria-hidden', 'true');
  control.append(icon);
  control.addEventListener('on-click', async ({ detail }) => {
    if (control.disabled) return;
    control.disabled = true;
    try {
      await exportFile(detail.value === 1 ? 'csv' : detail.value);
    } finally {
      control.disabled = false;
    }
  });
}
```

### Common mistakes

| Common mistake | Correct usage | Status |
| --- | --- | --- |
| Comparing all commands as strings | **Must** distinguish primary number `1` from option string `"1"`. | verified |
| Handling both option and host events | **Must** handle `on-click` directly on `kyn-split-btn` once. | verified |
| Treating an option click as a new default | **Must** keep command routing explicit. The component does not update `selected` or `label` on click. | verified |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/splitButton';
```

### `kyn-split-btn` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `description` | `string` | `''` | `description` | No | verified | Accessible name and title of the trigger only. |
| `name` | `string` | `''` | `name` | No | verified | Primary button name and list name. Forms wrapper ID `label-<name>`. |
| `kind` | `SPLIT_BTN_KINDS` `primary-app`, `primary-web`, `secondary` | `'primary-app'` | `kind` | No | verified | Visual kind. |
| `size` | `SPLIT_BTN_SIZES` `medium`, `large`, `small` | `'medium'` | `size` | No | verified | Size of both buttons. |
| `iconPosition` | `SPLIIT_BTN_ICON_POSITION` `left`, `right` | `'left'` | `iconPosition` | No | verified | Optional icon position relative to the label. |
| `label` | `string` | `''` | `label` | No | verified | Required visible primary text. |
| `disabled` | `boolean` | `false` | `disabled` | Yes | verified | Disables both native buttons. |
| `destructive` | `boolean` | `false` | `destructive` | Yes | verified | Applies destructive treatment to both buttons. |
| `menuMinWidth` | `string` | `'initial'` | `menuMinWidth` | No | verified | CSS minimum width of the list. |
| `open` | `boolean` | `false` | `open` | No | verified | Controls popup visibility. |

### `kyn-split-btn` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Direct `kyn-splitbutton-option` children. | verified |
| `icon` | Optional primary icon. | verified |

### `kyn-splitbutton-option` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `value` | `string` | `''` | `value` | No | verified | Command identifier returned as a string. |
| `selected` | `boolean` | `false` | `selected` | Yes | verified | Exposes selection and supports scrolling on open. |
| `disabled` | `boolean` | `false` | `disabled` | No | verified | Suppresses option activation. |

### `kyn-splitbutton-option` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Option text. | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-split-btn` | `on-click` | `{ origEvent: Event, value: 1 }` | No / No | Primary button click | Host directly | verified |
| `kyn-split-btn` | `on-click` | `{ value: string, text: string }` | No / No | Enabled option action forwarded by host | Host directly | verified |
| `kyn-splitbutton-option` | `on-action-click` | `{ value: string, text: string, origEvent: Event }` | Yes / Yes | Enabled option click | Host handles internally | verified |
| `kyn-splitbutton-option` | `on-blur` | `{ origEvent: Event }` | Yes / Yes | Internal list item blur | Host handles internally | verified |

**Must** use the host command event for app actions. Property changes alone emit no command. A dispatched click reaching the same handler follows the same event path.

### Properties on multiple elements

**Must** disable the host for both buttons and each unavailable option individually. Host disabled state does not propagate to option properties. **Must** close an open popup before disabling the host. **Must** set size on the host only. Options expose no size input.

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Host density API | None exposed | No switch | No switch | No switch | verified |
| Both segments | Button Component Size | Explicit size | Explicit size | Explicit size | figma |
| Option height | Trigger Component Size | Matches trigger | Matches trigger | Matches trigger | figma |

**Must** compare the same explicit button size across surrounding layouts. **Must not** infer an automatic size change or introduce density overrides.

### Layout and spacing

| Part | Source | Dimensions or behavior | Status |
| --- | --- | --- | --- |
| `large` | Host CSS | `56px` height and trigger width, `16px` vertical and horizontal padding | verified |
| `medium` | Host CSS | `48px` height and trigger width, `12px` vertical and `16px` horizontal padding | verified |
| `small` | Host CSS | `32px` height and declared trigger width, `4px` vertical and `16px` horizontal padding | verified |
| Label and icon | Host CSS and icon import | `96px` label minimum width, `8px` slotted icon margin, `16px` chevron asset | verified |
| Join | Host CSS | `2px` wrapper gap, `4px` outer and square inner corners. Destructive secondary applies `-3px` left margin to both halves. | verified |
| Left and right | `Split Button Group Left` and `Split Button Group Right` | Outer `Radius/radius-XS` (`4px`), inner `0px`. `border-width-1` except right segment left edge `0px`. | figma |
| Primary sample | Figma capture 4 | `170px` by `56px` in the selected frame only | observed |
| Popup | Host CSS | `100%` width, `4px` top margin, `280px` maximum height with vertical scrolling. `--kyn-split-btn-menu-max-width` falls back to `calc(100vw - 16px)`. | verified |
| Placement | Host source | Opens upward if wrapper top exceeds `60%` of viewport height. Aligns right if left plus menu width exceeds client width minus `8px`. | verified |
| Options | Option CSS | `16px` padding on all sides, `1px` border, single-line ellipsis. No fixed row height. | verified |

**Must not** set explicit dimensions from the sample or override library spacing.

#### Split Button design targets from Button

Diana confirmed Button sizing for both segments. Padding and gap refer to the text action. The trigger uses the split geometry. Menu rows inherit the trigger's Component Size as in Dropdown. The Height column applies to both button segments and each menu row. `XS` is a design target only. **Must not** pass `extra-small` to the current Split Button.

| Mode | Height | Horizontal / vertical padding | Gap | Icon | Font / line height | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `L` | `56px` | `16px` / `16px` | `8px` | `16px` | `16px` / `24px` | figma |
| `M` | `48px` | `16px` / `12px` | `8px` | `16px` | `16px` / `24px` | figma |
| `S` | `32px` | `8px` / `4px` | `4px` | `14px` | `14px` / `18px` | figma |
| `XS` | `24px` | `4px` / `2px` | `4px` | `14px` | `12px` / `16px` | figma |

#### Split Button sizing discrepancies

| Scope | Design target | Applications `2.124.2` | Status |
| --- | --- | --- | --- |
| `XS` | `24px` high | Supported on Button only. Split Button has no `XS` enum. | gap |
| `S` label padding | `8px` per side | Both Button and Split Button use `16px` per side. | gap |
| `S` icon spacing and size | `4px` gap and `14px` icon | Split Button uses an `8px` gap and `16px` chevron asset. Slotted artwork dimensions depend on the supplied asset. | gap |
| `L` and `M` type | `16px` / `24px` | Split Button uses `0.875rem` / `1.125rem`, equivalent to `14px` / `18px` at a `16px` root. | gap |
| Menu items | `L` `56px`, `M` `48px`, `S` `32px`, `XS` `24px` | Option CSS uses `16px` padding on all sides with no trigger-dependent height. | gap |

### Typography

| Scope | CSS source | Result | Status |
| --- | --- | --- | --- |
| All label sizes | `--kd-font-family-secondary` and `--kd-font-weight-medium` | `Roboto` with fallbacks at `500` | verified |
| All label sizes | Utility 2 size and line height in Foundation `2.8.21` | `0.875rem` / `1.125rem` across breakpoints. No size-specific override. | verified |
| Option text | Option stylesheet | No explicit font size or line height on the option text. | verified |

### States and tokens

#### Split Button design aliases

Diana confirmed that Destructive Primary and Destructive Outline follow the corresponding Button states on both segments. Shared `Error: Primary` and `Error: Outline` aliases include Status Buttons references from Button itself. The shared aliases are design evidence, not CSS bindings. Figma captures 4–13 identify the Button Type modes for the two segments. Each row lists exported background, border, label and icon aliases in that order. **Must not** infer an exposed selected button state or equate selected with open. **Must not** hard-code hex values.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| `Primary` / Default | `Background/Button/Primary/State/Default` · `Background/Button/Primary/State/Default` · `Text/Button/Dark/Primary` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Primary` / Hover | `Background/Button/Primary/State/Hover` · `Background/Page/Default` · `Text/Button/Dark/Primary` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Primary` / Focused | `Background/Button/Primary/State/Focused` · `Background/Button/Primary/State/Focused` · `Text/Button/Dark/Primary` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Primary` / Pressed | `Background/Button/Primary/State/Pressed` · `Background/Button/Primary/State/Pressed` · `Text/Button/Dark/Primary` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Primary` / Disabled | `Background/UI/Default/Disabled` · `Opacity/Light/0` · `Text/Level/Disabled` · `Icon/Disabled` | No direct CSS binding verified | — | figma |
| `Primary` / Selected | `Background/Button/Primary/State/Selected` · `Background/Button/Primary/State/Selected` · `Text/Button/Dark/Primary` · `Icon/Light` | No direct CSS binding verified | — | figma |

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| `Secondary` / Default | `Background/Button/Secondary/State/Default` · `Background/Button/Secondary/State/Default` · `Text/Button/Light/Primary` · `Icon/Primary` | No direct CSS binding verified | — | figma |
| `Secondary` / Hover | `Background/Button/Secondary/State/Hover` · `Background/Page/Default` · `Text/Button/Light/Primary` · `Icon/Primary` | No direct CSS binding verified | — | figma |
| `Secondary` / Focused | `Background/Button/Secondary/State/Focused` · `Border/Button/Secondary/State/Focused` · `Text/Button/Dark/Primary` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Secondary` / Pressed | `Background/Button/Secondary/State/Pressed` · `Border/Button/Secondary/State/Pressed` · `Text/Button/Dark/Secondary` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Secondary` / Disabled | `Background/UI/Default/Disabled` · `Opacity/Light/0` · `Text/Level/Disabled` · `Icon/Disabled` | No direct CSS binding verified | — | figma |
| `Secondary` / Selected | `Background/Button/Secondary/State/Selected` · `Background/Button/Secondary/State/Selected` · `Text/Button/Dark/Secondary` · `Icon/Light` | No direct CSS binding verified | — | figma |

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| `Content` / Default | `Background/Button/Web/Default` · `Background/Button/Web/Default` · `Text/Level/Light` · `Icon/Primary` | No direct CSS binding verified | — | figma |
| `Content` / Hover | `Background/Button/Web/Hover` · `Background/Page/Default` · `Text/Level/Light` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Content` / Focused | `Background/Button/Web/Focused` · `Border/Button/Web/Focused` · `Text/Level/Light` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Content` / Pressed | `Background/Button/Web/Pressed` · `Border/Button/Web/Pressed` · `Text/Level/Light` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Content` / Disabled | `Background/UI/Default/Disabled` · `Border/UI/Disabled` · `Text/Level/Disabled` · `Icon/Primary` | No direct CSS binding verified | — | figma |
| `Content` / Selected | `Background/Button/Web/Selected` · `Border/Button/Web/Selected` · `Text/Level/Light` · `Icon/Light` | No direct CSS binding verified | — | figma |

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| `Error: Primary` / Default | `Background/Button/Primary/Destructive/Default` · `Background/Button/Primary/Destructive/Default` · `Text/Button/Dark/Primary` · `Text/Status Buttons/Error/Enabled` | No direct CSS binding verified | — | figma |
| `Error: Primary` / Hover | `Background/Button/Primary/Destructive/Hover` · `Background/Page/Default` · `Text/Button/Dark/Primary` · `Text/Status Buttons/Error/Hover` | No direct CSS binding verified | — | figma |
| `Error: Primary` / Focused | `Background/Button/Primary/Destructive/Focused` · `Border/Button/Primary/Destructive/Focused` · `Text/Button/Dark/Primary` · `Text/Status Buttons/Error/Focused` | No direct CSS binding verified | — | figma |
| `Error: Primary` / Pressed | `Background/Button/Primary/Destructive/Pressed` · `Border/Button/Primary/Destructive/Pressed` · `Text/Button/Dark/Primary` · `Icon/Light` | No direct CSS binding verified | — | figma |
| `Error: Primary` / Disabled | `Background/UI/Default/Disabled` · `Opacity/Light/0` · `Text/Level/Disabled` · `Text/Status Buttons/Error/Disabled` | No direct CSS binding verified | — | figma |
| `Error: Primary` / Selected | `Background/Button/Primary/Destructive/Selected` · `Border/Button/Primary/Destructive/Selected` · `Text/Button/Dark/Primary` · `Text/Status Buttons/Error/Selected` | No direct CSS binding verified | — | figma |

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| `Error: Outline` / Default | `Opacity/Light/0` · `Border/Status Buttons/Error/Enabled` · `Text/Status Buttons/Error/Enabled` · `Icon/Status Buttons/Error/Enabled` | No direct CSS binding verified | — | figma |
| `Error: Outline` / Hover | `Background/Button/Secondary/Destructive/Hover` · `Border/Status Buttons/Error/Hover` · `Text/Status Buttons/Error/Hover` · `Icon/Status Buttons/Error/Hover` | No direct CSS binding verified | — | figma |
| `Error: Outline` / Focused | `Background/Status Buttons/Error/Focused` · `Border/Status Buttons/Error/Focused` · `Text/Status Buttons/Error/Focused` · `Icon/Status Buttons/Error/Focused` | No direct CSS binding verified | — | figma |
| `Error: Outline` / Pressed | `Background/Status Buttons/Error/Pressed` · `Border/Status Buttons/Error/Pressed` · `Text/Status Buttons/Error/Pressed` · `Icon/Status Buttons/Error/Pressed` | No direct CSS binding verified | — | figma |
| `Error: Outline` / Disabled | `Opacity/Light/0` · `Border/UI/Disabled` · `Text/Status Buttons/Error/Disabled` · `Icon/Status Buttons/Error/Disabled` | No direct CSS binding verified | — | figma |
| `Error: Outline` / Selected | `Background/Status Buttons/Error/Selected` · `Border/Status Buttons/Error/Selected` · `Text/Level/Light` · `Icon/Light` | No direct CSS binding verified | — | figma |

#### Split Button implementation tokens

Source is the compiled host and option CSS. Rows describe declarations independently of Figma mode names. Focus uses an outline unless a border is also identified. Hover and pressed fills may be overlays.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Primary app / default | — | `--kd-color-background-button-primary-state-default`, `--kd-color-text-button-dark-primary` | — | verified |
| Primary app / hover | — | `--kd-color-background-button-primary-state-hover` | — | verified |
| Primary app / pressed | — | `--kd-color-background-button-primary-state-pressed` | — | verified |
| Primary app / focus | — | `--kd-color-background-button-primary-state-focused` | — | verified |
| Primary web / default | — | `--kd-color-background-button-web-default`, `--kd-color-text-button-dark-primary` | — | verified |
| Primary web / hover | — | `--kd-color-background-button-web-hover` | — | verified |
| Primary web / pressed | — | `--kd-color-background-button-web-pressed` | — | verified |
| Primary web / focus | — | `--kd-color-border-variants-focus` | — | verified |
| Secondary / default | — | `--kd-color-background-button-secondary-state-default`, `--kd-color-text-button-light-primary`, `--kd-color-border-button-secondary-state-default` | — | verified |
| Secondary / hover | — | `--kd-color-background-button-secondary-state-hover` | — | verified |
| Secondary / pressed | — | `--kd-color-background-button-secondary-state-pressed`, `--kd-color-border-button-secondary-state-pressed`, `--kd-color-text-button-dark-secondary` | — | verified |
| Secondary / focus | — | `--kd-color-border-button-secondary-state-focused` | — | verified |
| Both destructive primaries / default | — | `--kd-color-background-button-primary-destructive-default`, `--kd-color-text-button-dark-destructive` | — | verified |
| Both destructive primaries / hover | — | `--kd-color-background-button-primary-destructive-hover` | — | verified |
| Both destructive primaries / pressed | — | `--kd-color-background-button-primary-destructive-pressed` | — | verified |
| Both destructive primaries / focus | — | `--kd-color-background-button-primary-destructive-focused` | — | verified |
| Destructive secondary / default | — | `--kd-color-border-button-secondary-destructive-default`, `--kd-color-text-button-light-destructive` | — | verified |
| Destructive secondary / hover | — | `--kd-color-border-button-secondary-destructive-hover` | — | verified |
| Destructive secondary / pressed | — | `--kd-color-border-button-secondary-destructive-pressed` | — | verified |
| Destructive secondary / focused | — | `--kd-color-border-button-secondary-destructive-focused`, `--kd-color-border-button-primary-destructive-default` | — | verified |
| Standard kinds / disabled | — | `--kd-color-background-ui-default-disabled`, `--kd-color-text-level-disabled` | — | verified |
| Destructive kinds / disabled, transparent fill | — | `--kd-color-border-ui-disabled`, `--kd-color-text-level-disabled` | — | verified |
| Popup / open | — | `--kd-color-background-container-default` | — | verified |
| Option / default | — | `--kd-color-background-menu-state-default`, `--kd-color-text-level-primary` | — | verified |
| Option / hover | — | `--kd-color-background-menu-state-hover`, `--kd-color-text-level-light` | — | verified |
| Option / selected | — | `--kd-color-background-menu-state-open`, `--kd-color-text-level-primary` | — | verified |
| Option / pressed or highlighted | — | `--kd-color-background-menu-state-pressed`, `--kd-color-text-level-light` | — | verified |
| Option / focused | — | `--kd-color-background-menu-state-focused`, `--kd-color-text-level-primary`, `--kd-color-border-variants-focus` | — | verified |
| Option / disabled | — | `--kd-color-background-menu-state-default`, `--kd-color-text-level-disabled` | — | verified |

## Library maintainer notes

- **Should** align trigger expansion and popup semantics with the rendered list. **Should** verify keyboard activation, focus transfer, disabled runs and empty lists. The current opening path indexes a possibly missing option.
- **Should** review listener cleanup. Disconnect adds option listeners again and removes the document listener with a different function reference. Reconnecting a host risks duplicate commands.
- **Should** align the manifest event descriptions with the two host payloads and the actual child event fields. The option dispatch does not spread additional attributes.
- **Should** size menu rows from the trigger as in Dropdown, implement Button size parity and check split join geometry against the segment variables.
- **Should** compare both segments against standalone Button for each destructive interaction. The comparison uses `components/reusable/button/button.js` and `components/reusable/splitButton/splitButton.js` in Applications `2.124.2`.

| Interaction | Standalone Button CSS | Split Button CSS | Status |
| --- | --- | --- | --- |
| Destructive Primary disabled | Solid disabled fill `--kd-color-background-ui-default-disabled` | Transparent fill with `--kd-color-border-ui-disabled` | verified |
| Destructive Primary focus | `--kd-color-border-button-primary-destructive-focused` outline | `--kd-color-background-button-primary-destructive-focused` outline | verified |
| Destructive Outline hover and press | Destructive secondary fills with `--kd-color-text-level-primary` and primary destructive borders | Transparent fill with secondary destructive border changes and unchanged destructive text | verified |
| Destructive Outline focus | Focused primary destructive border and outline | Focused secondary destructive border and default primary destructive outline | verified |

## Acceptance criteria

#### Primary and alternative actions

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Enabled primary action | The primary button is clicked | Menu closes and the host emits `on-click` with numeric `1` and the original event. | verified |
| One enabled alternative with value `"1"` | The option is clicked | Menu closes and the host emits string `"1"` with text. The primary label stays unchanged. | verified |
| Disabled option | The option is clicked | No option command is dispatched. | verified |
| Closed disabled host | Either button is activated by the user | Neither button opens the list or issues a command. | verified |
| No alternatives | The app renders the action | A single button is available. Empty split menu handling remains unsafe. | gap |
| App request pending or failed | The app changes its request state | Pending and failure feedback are external. No built-in loading or error presentation is assumed. | gap |

#### Popup and keyboard

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Closed menu | The chevron is clicked | List appears and chevron rotates without a command. Trigger still reports `aria-expanded="false"`. | verified |
| Open menu | A click occurs outside the host | Menu closes. | verified |
| Open menu with enabled items | Arrow navigation crosses an end | Highlight wraps to the opposite end. | verified |
| Trigger or list has focus | `Escape` is pressed | List closes and trigger has focus. | verified |
| Highlighted enabled option with list focus | `Enter` or `Space` is pressed | The current handler issues no command. Keyboard completion remains unresolved. | verified |
| Same host removed and reattached | An option is clicked once | Exactly one app command is required. Reconnection needs regression testing. | gap |

#### Split Button visual QA

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Standard size variants | Size changes from `small` to `medium` to `large` | Both button heights follow `32px`, `48px` and `56px`. | verified |
| Optional icon | Position changes from `left` to `right` | Icon moves across the label. Chevron remains in the trigger. | verified |
| Right edge overflow or low viewport position | The list opens | The affected axis changes to right alignment or upward opening. | verified |
| Light and dark designs | Closed, open and disabled samples are compared | Joined corners stay square and outer corners remain rounded. | figma |

#### Split Button design parity

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Fixed Component Size | Page density changes | Both segments retain the chosen size. Menu row height stays equal to the trigger height. | figma |
| Standard menu items | Trigger Component Size changes | Each row matches the trigger height at `L` (`56px`), `M` (`48px`), `S` (`32px`) and, when supported, `XS` (`24px`). | figma |
| Button and Split Button at the same size | Label typography, padding and icon spacing are compared | Both follow the same Component Size targets, including `XS` when available. | figma |
| Destructive Primary or Destructive Outline | Either segment is compared with the corresponding Button in default, hover, focus, pressed or disabled state | State treatment matches Button while split corners and the join remain intact. Disabled Primary is filled and disabled Outline has a transparent fill and disabled border. | figma |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| SB-01 | Trigger expansion is static. Popup semantics, focus transfer and keyboard activation need review. | **Must** use separate accessible buttons if keyboard or assistive technology checks fail. **Must not** patch shadow DOM. | gap | Library |
| SB-02 | Empty lists and consecutive disabled options are unsafe for navigation. | **Must** use a single button without usable alternatives. **Should** omit unavailable alternatives where navigation fails. | gap | Library |
| SB-03 | Duplicate events are possible after reconnect. | **Should** keep a stable mounted host and check command counts before reuse. | gap | Library |
| SB-04 | Button size parity is incomplete for `XS`, Small spacing and icons, and Medium/Large type. Option rows do not inherit trigger size. | **Must** use supported sizes and native rows without CSS emulation. **Should** choose a supported layout size when `XS` is unavailable. | gap | Library |
| SB-05 | The CSS join differs from the exported edges. Destructive focus, Primary disabled and Outline hover/pressed treatments differ from Button. | **Must** use the approved kind and destructive flag combinations without token overrides. **Must not** treat destructive Content as a separate design variant. | gap | Library |
| SB-06 | Event descriptions omit payload differences and imply extra fields. | **Must** branch on the typed host value and use only fields present on that branch. | gap | Library |
| SB-07 | No dedicated pending or error API. | **Must** manage pending feedback, errors and retries in the app. **Must not** use destructive styling to signal a failed request. | gap | App |

## References

- [Applications 2.124.2](https://registry.npmjs.org/@kyndryl-design-system/shidoka-applications/-/shidoka-applications-2.124.2.tgz) — `components/reusable/splitButton/`, including `defs.js`, both element modules, embedded styles and source maps. All four split button manifest modules match `custom-elements(20261222-144207).json`.
- [Foundation 2.8.21](https://registry.npmjs.org/@kyndryl-design-system/shidoka-foundation/-/shidoka-foundation-2.8.21.tgz) — `css/root.css`. Both package versions are the reference versions from the generation prompt.
- [Storybook](https://shidoka-applications.netlify.app/?path=/docs/components-buttons-actions-split-button--docs&args=size:small) — supplied captures 1–8 in `Split button screens.zip` for usage, controls and examples. No live runtime test.
- [GitBook](https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/buttons-and-actions/split-buttons) — action intent, sizes and variations.
- [Figma](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=21003-166369&t=IDwgoafk49HKSzog-1) — supplied captures 1–13 and exports `Button Type(1).zip`, `Button Variations(1).zip`, `Component Size(3).zip`, `Size(4).zip` and `Themes(20261222-144227).zip`. Live node bindings unverified.
- Diana's design decisions, 2026-12-22, and the `kyn-button.md` and `kyn-dropdown.md` specifications establish Button parity, density independence, menu rows that inherit trigger size and variant correspondence.
