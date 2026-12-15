---
id: kyn-overflow-menu
type: component
title: Overflow Menu
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/overflowMenu"
owner: Diana
last-reviewed: 2026-12-15
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-overlays-floating-ui-overflow-menu--docs&args=open:!true;anchorRight:!true;fixed:!true&globals=theme:dark"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/overlays-and-floating-ui/overflow-menu"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=7192-126120&t=92ciebiMmsjnnQdv-1"
aliases: [more actions, ellipsis menu, kebab menu, row actions, nested actions]
related: []
---

# Overflow Menu

## Usage

### Purpose

An overflow menu groups secondary actions for a specific object or view behind one trigger.

### When to use

- Should group related actions when showing each action separately would crowd a row, card or toolbar.
- May group related destinations under a named submenu.

### When not to use

- Should keep a primary action visible as a button or link.
- Should use a selection control for a persistent form choice.
- Should use a direct action for a single command when space permits.

### Content rules

- Should start command labels with a verb and name link destinations clearly.
- Should place destructive actions last and state the consequence in plain language.
- Must provide a meaningful, localized return label for nested navigation.

### Composition

- Must retain a visible trigger icon. The built-in ellipsis satisfies this requirement. The trigger stays independent of page density.
- Must use the library menu as shipped. Component Size `S` is the design target across all densities. Must not pass invented size or density properties.

- Must place `kyn-overflow-menu-item` children in the default slot of `kyn-overflow-menu`. Each item needs visible text.
- Must use a direct child item with `slot="submenu"` for each nested choice. The parent item opens the group. Must not assign a destination to the group opener.
- Must bind each command once on its leaf item and allow its event to propagate. The menu receives a new event for nested selections, so its event path cannot identify the leaf.
- Should omit the trigger while no actions are available. The application owns permissions, loading, failures and recovery.

### Behavior handled by the component

The library toggles the panel, positions it, switches submenu levels and renders Back. A leaf selection closes the panel, clears navigation history and returns focus to the trigger. An outside click dismisses the panel. The application executes commands and handles their results.

Must not rebuild or restyle: trigger, ellipsis, panel, item states, focus indicators, submenu arrow or Back control.

### Accessibility

| Surface | Implemented behavior | Status |
| --- | --- | --- |
| Trigger | Native button with `aria-controls="menu"`, `aria-expanded`, `aria-label` and `title`. | verified |
| Panel and actions | Internal `div` with `id="menu"`, native buttons or anchors. No explicit `menu` or `menuitem` roles in the templates. | verified |
| Keyboard | `Enter` and `Space` toggle the trigger. With the panel open, `ArrowDown` from the trigger focuses the first available item. Item handlers support `ArrowUp` and `ArrowDown`. | verified |
| Dismissal | `Escape` closes the panel and focuses the trigger. | verified |
| Submenu | Opening a level targets Back. Returning targets Back at an intermediate level or the first available root item at the root. The arrow is hidden from assistive technology. | verified |

- Must give repeated triggers distinct accessible names that identify the object.
- Must omit the destination of an unavailable action. A disabled attribute on an anchor cannot guarantee keyboard blocking.
- Should supply a consequence description for a destructive action when its visible label needs clarification.

### Examples

#### Example: Row commands, navigation and open-state observation

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/overflowMenu";

export function mountReportActions(container, renameReport, observeOpen) {
  const menu = document.createElement("kyn-overflow-menu");
  menu.assistiveText = "More actions for May report";
  menu.anchorRight = true;
  menu.fixed = true;
  menu.innerHTML = `
    <kyn-overflow-menu-item>Rename</kyn-overflow-menu-item>
    <kyn-overflow-menu-item href="/reports/may">View report</kyn-overflow-menu-item>
    <kyn-overflow-menu-item disabled>Archive</kyn-overflow-menu-item>`;
  menu.firstElementChild.addEventListener("on-click", () => renameReport());
  menu.addEventListener("on-toggle", event => observeOpen(event.detail.open));
  container.append(menu);
}
```

#### Example: Nested leaf listeners and a destructive command

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/overflowMenu";

export function mountViewActions(container, exportView, requestDeletion) {
  const menu = document.createElement("kyn-overflow-menu");
  menu.assistiveText = "More actions for Errors view";
  menu.backButtonText = "Back";
  menu.innerHTML = `
    <kyn-overflow-menu-item>Export
      <kyn-overflow-menu-item slot="submenu">CSV</kyn-overflow-menu-item>
      <kyn-overflow-menu-item slot="submenu">JSON</kyn-overflow-menu-item>
    </kyn-overflow-menu-item>
    <kyn-overflow-menu-item destructive description="Removes the saved view only">
      Delete view
    </kyn-overflow-menu-item>`;
  const [csv, json] = menu.querySelectorAll('[slot="submenu"]');
  csv.addEventListener("on-click", () => exportView("csv"));
  json.addEventListener("on-click", () => exportView("json"));
  menu.lastElementChild.addEventListener("on-click", () => requestDeletion());
  container.append(menu);
}
```

### Common mistakes

| Common mistake | Correct usage |
| --- | --- |
| Inferring the selected nested item from the menu event target | Must attach the command handler to the leaf. |
| Stopping the leaf event to prevent duplicate work | Must remove duplicate command handlers and let the menu receive the event for closure. |
| Treating a destructive style as confirmation | Must handle confirmation in the application when the workflow requires it. |

## API

### Import

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/overflowMenu";
```

### `kyn-overflow-menu` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `open` | `boolean` | `false` | `open` | No | verified | Menu open state. |
| `kind` | `"ai"\|"default"\|string` | `"default"` | `kind` | No | verified | Menu kind. |
| `anchorRight` | `boolean` | `false` | `anchorRight` | No | verified | Anchors the menu to the right of the button. |
| `backButtonText` | `string` | `""` | `backButtonText` | No | verified | Text displayed in nested menu back button. |
| `verticalDots` | `boolean` | `false` | `verticalDots` | No | verified | 3 dots vertical orientation. |
| `fixed` | `boolean` | `false` | `fixed` | No | verified | Uses fixed positioning in scroll containers. |
| `assistiveText` | `string` | `"Toggle Menu"` | `assistiveText` | No | verified | Provides trigger name and title. |

### `kyn-overflow-menu-item` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `href` | `string` | `""` | `href` | No | verified | Makes the item a link. |
| `destructive` | `boolean` | `false` | `destructive` | No | verified | Adds destructive styles. |
| `disabled` | `boolean` | `false` | `disabled` | No | verified | Disables native buttons. Anchor still retains its destination. |
| `description` | `string` | `""` | `description` | No | verified | Screen-reader text rendered only for destructive items. |
| `kind` | `"ai"\|"default"\|string` | `"default"` | `kind` | Yes | verified | Visual variant inherited from parent menu. |

### `kyn-overflow-menu` methods

| Method | Return type | Effect | Status |
| --- | --- | --- | --- |
| `getMenuItems()` | `OverflowMenuItem[]` | Returns descendant items without a `disabled` attribute, including nested levels. | verified |
| `getMenu()` | `Element \| null \| undefined` | Returns the internal wrapper when available. | verified |

### `kyn-overflow-menu` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Root `kyn-overflow-menu-item` elements | verified |
| `icon` | Trigger icon replacing the built-in dots | verified |

### `kyn-overflow-menu-item` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Visible label | verified |
| `submenu` | Nested items projected with listeners intact. Presence activates submenu behavior. | verified |
| `tooltip` | Tooltip content in the button template only | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-overflow-menu` | `on-toggle` | `{ open: boolean }` | No / No | Trigger toggle, outside dismissal, Escape or selection. Direct assignment to `open` does not emit it. | Menu directly for state notifications | verified |
| `kyn-overflow-menu` | `kind-changed` | `string` | Yes / Yes | Reactive update including initial or programmatic `kind` change | Menu for variant observation. Items already subscribe. | verified |
| `kyn-overflow-menu-item` | `open-submenu` | `{ html: string }` | Yes / Yes | Activation of a submenu opener. The menu stops propagation. | Opener for diagnostics only. Must not inject the payload. | verified |
| `kyn-overflow-menu-item` | `on-click` | `{ origEvent: PointerEvent }` per manifest | Yes / Yes | Leaf click, including keyboard-generated click. No property change required. | Leaf for commands | verified |
| `kyn-overflow-menu` | `on-click` | Same `{ origEvent: PointerEvent }` detail | Yes / Yes | Nested leaf activation reaches the submenu slot and is re-emitted on the menu | Menu for aggregate observation only | verified |

### Properties on multiple elements

| Property | Ownership and propagation | Status |
| --- | --- | --- |
| `kind` | Must set the variant on `kyn-overflow-menu`. Items initialize to `"default"` in compiled code, read the parent on first update and follow changes. Only `"default"` and `"ai"` are named variants. | verified |

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Trigger dimensions in package | Literal CSS | `32px` square | `32px` square | `32px` square | verified |
| Item padding in package, vertical / horizontal | Literal CSS | `6px / 16px` | `6px / 16px` | `6px / 16px` | verified |
| Target item height | Component Size `S` | `32px` | `32px` | `32px` | figma |
| Target label size / line height | Component Size `S` | `14px / 18px` | `14px / 18px` | `14px / 18px` | figma |
| Target submenu chevron | Component Size `S` | `14px` | `14px` | `14px` | figma |

Neither element declares a size or density property. Inherited typography can affect row height. A `36px` multiplier in fixed-position calculations is an estimate, not a declared row height.

### Layout and spacing

| Part | Evidence | Status |
| --- | --- | --- |
| Trigger | `4px` radius, `2px` focus outline and `2px` offset | verified |
| Panel | `208px` width, `8px` vertical margins, `4px` radius, `1px` open border | verified |
| Placement | Default absolute positioning. Opening with the trigger top beyond `60%` of viewport height selects upward placement. | verified |
| Item | Full available width, single-line text with ellipsis | verified |
| Submenu arrow | Updated Figma target is `14px` square. The trigger icon has a separate sizing context. | figma |
| Trigger sample | `32px` square in Figma capture `21` | observed |

Must not set explicit item heights from screenshots. Rows size to content.

### Typography

| Part | Evidence | Status |
| --- | --- | --- |
| Label | Updated Component Size `S` design uses Roboto Regular, weight `400`, `14px` type and `18px` line height. | figma |
| Item | Package uses `font: inherit`. No guaranteed match to the Figma style in every host. | verified |

### States and tokens

Status applies to the named source in each row. Figma paths come from inspect captures and theme exports. CSS names come from compiled component styles. Must not hard-code hex values.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Item default design | `Background/Menu/State/Default` | — | — | figma |
| Item hover design | `Background/Menu/State/Hover` | — | — | figma |
| Item focused design | `Background/Menu/State/Focused` | — | — | figma |
| Item pressed design | `Background/Menu/State/Pressed` | — | — | figma |
| Item disabled design | `Background/Menu/State/Default` | — | — | figma |
| Item default CSS | — | `--kd-color-background-menu-state-default` | — | verified |
| Item hover CSS | — | `--kd-color-background-menu-state-hover` | — | verified |
| Item focused CSS | — | `--kd-color-background-menu-state-focused` | — | verified |
| Item pressed CSS | — | `--kd-color-background-menu-state-pressed` | — | verified |
| Item disabled CSS | — | `--kd-color-background-menu-state-default` | — | verified |
| Trigger open | — | `--kd-color-background-container-tertiary` | — | verified |
| Trigger focus | — | `--kd-color-border-variants-focus` | — | verified |
| Panel surface and border | — | `--kd-color-background-container-default`, `--kd-color-border-level-primary` | — | verified |
| Destructive default text design | `Text/Status/Red` | — | — | figma |
| Destructive default text CSS | — | `--kd-color-badge-light-text-error` | — | verified |
| Destructive pressed text design | `Text/Level/Primary` | — | — | figma |
| Destructive pressed text CSS | — | `--kd-color-text-level-light` | — | verified |
| Destructive hover fill | — | `--kd-color-background-button-primary-destructive-hover` | — | verified |
| Destructive focus fill | — | `--kd-color-background-button-primary-destructive-focused` | — | verified |
| Destructive pressed fill | — | `--kd-color-background-button-secondary-destructive-pressed` | — | verified |
| Disabled text | — | `--kd-color-text-level-disabled` | — | verified |
| AI default fill | — | `--kd-color-background-menu-state-ai-default` | — | verified |
| AI hover fill | — | `--kd-color-background-menu-state-ai-hover` | — | verified |
| AI focused fill | — | `--kd-color-background-menu-state-ai-focused` | — | verified |
| AI pressed fill | — | `--kd-color-background-menu-state-ai-pressed` | — | verified |

### Destructive pressed contrast

| Text against `Background/Button/Secondary/Destructive/Pressed` | Light | Dark | Wireframe | Status |
| --- | --- | --- | --- | --- |
| `Text/Level/Primary` target, calculated from theme exports | `5.37:1` | `7.03:1` | `21:1` | figma |
| `Text/Level/Light` in supplied contrast screenshot | `2.04:1` | — | — | observed |

The screenshot reports `2.04:1`. Exported color components yield approximately `2.05:1` for the same Light-theme pairing. Both fail the normal-text threshold of `4.5:1`. Export calculations do not establish rendered browser contrast.

## Library maintainer notes

- Should test disabled anchors with keyboard activation and verify property-only disabled items in arrow navigation. The filter checks attribute presence, while the item property does not reflect.
- Should test fixed positioning with nested items and inherited fonts before changing row sizing. The estimate counts descendants across levels.
- Must change destructive pressed text to `Text/Level/Primary` and verify the rendered result in each theme. The design owner accepts the existing default destructive foreground value. Should review its badge token alias separately. The default menu fill is approved for disabled items.
- Must align library item sizing with Component Size `S` and demonstrate it in Storybook across densities, including nested levels. Should check the positioning estimate against the rendered active level.
- Should review whether optional leading item icons have a product use case before adding API. The existing trigger icon slot already covers trigger customization.

## Acceptance criteria

#### Overflow Menu design targets for visual QA

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Comfort, Compact or Dense | Density changes | The trigger remains `32px` square with a visible icon. Menu rows remain `32px` high. | figma |
| A submenu opener | The panel opens | The label uses Roboto Regular `14px/18px` and the trailing chevron is `14px` square. | figma |
| A destructive item in each theme | The user holds the item pressed | The label uses `Text/Level/Primary` and reaches at least `4.5:1` against the pressed fill. | figma |
| A disabled item | The panel opens | Its fill uses the default menu background. | figma |

#### Menu integration recommendations pending content review

| Given | When | Expected result |
| --- | --- | --- |
| No permitted actions | The host renders | No empty menu trigger is shown. |
| One action and sufficient space | The host follows the direct-action recommendation | A button or link performs the action directly. |
| Action availability is loading | The host has no confirmed actions | No placeholder can execute a command. |
| A command fails | The application receives the failure | The host surfaces the error without relying on the closed menu. |

#### Menu keyboard and state behavior

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Closed trigger with focus | The user presses `Enter` or `Space` | The panel opens and the trigger exposes `aria-expanded="true"`. | verified |
| Open trigger with focus | The user presses `ArrowDown` | Focus moves to the first enabled item at the current level when one exists. | verified |
| Adjacent enabled root items | The user presses `ArrowDown` then `ArrowUp` from the first | Focus moves to the next item and returns. | verified |
| Open menu | The user presses `Escape` | The panel closes and the trigger has focus. | verified |
| Closed menu | The application sets `open` to `true` | The panel opens without a corresponding `on-toggle` emission. | verified |

#### Item selection and nesting

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Disabled button item | The user attempts activation | No command runs. | verified |
| Parent with slotted children | The user activates the parent | The submenu and Back appear. The parent does not emit a leaf command. | verified |
| First submenu level | The user activates Back | Root choices reappear without closing the menu. | verified |
| Nested command with one leaf listener | The user activates the command | The command runs once. The menu receives a separate notification, closes and returns focus to the trigger. | verified |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| OM-01 | Inherited typography and content-driven rows do not guarantee Component Size `S`. | Must use shipped sizing and report mismatches without app CSS overrides. | gap | Library |
| OM-02 | Pressed destructive text uses Light and fails contrast in the Light theme. | Must flag failed contrast in QA. Must not substitute local colors. Should use an accessible standalone action until corrected. | gap | Library |
| OM-03 | Disabled links retain a destination. Property-only disabling can also leave items in the navigation query. | Must omit unavailable destinations and use a button item with the boolean `disabled` attribute or omit the item. | gap | Library |
| OM-04 | Fixed positioning estimates height across all levels. Nested placement in constrained hosts is unverified. | Should test each level in the actual scroll container. Must not patch internal coordinates. | gap | Library |
| OM-05 | GitBook guidance on action count, ordering and wording was unavailable. | Should treat usage recommendations as provisional and retain approved product copy. | gap | Content |
| OM-06 | Figma item icon controls lack named item slots. Optional leading icon demand is unconfirmed. | Must preserve the trigger icon and built-in submenu arrow. Must not invent item slots. | gap | Library review |

## References

- Diana's December 15 sizing, state and icon decisions and four follow-up screenshots supersede the earlier label, chevron and disabled fill references.
- [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Applications `2.124.2` package, `custom-elements.json` and `components/reusable/overflowMenu/` including `index.js`, `overflowMenu.js`, `overflowMenuItem.js` and declarations. Verified rows describe source inspection, not browser test results.
- Attached `custom-elements(20261215-210013).json`. Overflow modules match the published manifest.
- [Storybook](https://shidoka-applications.netlify.app/?path=/docs/components-overlays-floating-ui-overflow-menu--docs&args=open:!true;anchorRight:!true;fixed:!true&globals=theme:dark). Attached Storybook captures, especially `1` for nested selection and import. Live page unverified.
- [Figma](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=7192-126120&t=92ciebiMmsjnnQdv-1). Attached captures `1` to `24`, particularly `8` to `19` for item variants and states. Live bindings unverified.
- `Themes(8).zip` contains Light, Dark and Wireframe variable exports. Variable availability does not establish component usage.
- [GitBook](https://kyndryl.gitbook.io/shidoka-design-system/components/overlays-and-floating-ui/overflow-menu). Link supplied for review. Page content unverified.

