---
id: kyn-accordion
type: component
title: Accordion
aliases: [collapsible sections, expandable panels, disclosure group]
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: components/reusable/accordion
owner: Diana
last-reviewed: 2026-12-09
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-layout-structure-accordion--docs"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/layout-and-structure/accordions"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library-2.0?node-id=19896-18790"
related: []
---

# Accordion

## Usage

### Purpose

Accordion groups related content into sections people can open and close on the same page.

### When to use

- Should use Accordion for related secondary details people can scan by title, such as FAQs or advanced settings.
- Should use a short, scannable list with one item per distinct topic. When the list becomes difficult to scan, group topics under visible headings or split them across pages.

### When not to use

- Must keep critical or frequently needed information visible in ordinary page sections so users can find it immediately.
- Should use Tabs for peer views when users need to switch between views in the same region. Use Accordion when users may need multiple sections open at once.

### Content rules

- Must give each item a specific title so users can predict what will open. Prefer "Notification preferences" over "More".
- Should use the optional subtitle for additional context when the title alone needs clarification.

### Composition

- Must use the default size or set `compact` on the group for a tighter layout. Must not emulate Figma Dense with CSS overrides.
- Must place `kyn-accordion-item` elements in the default slot of `kyn-accordion` so the group can manage its items.
- Must place panel text and controls in the item's `body` slot so they appear in the disclosure panel.
- May show step numbers with icons. Set `showNumbers` on the group and fill each item's `icon` slot.
- Should use Accordion inside a card or modal only for secondary details that fit within its content area. Keep the primary task and actions visible.
- Should avoid nesting an accordion inside another accordion item. Use headings within the panel to keep its contents easy to scan.

### Behavior handled by the component

- Clicking an enabled header or pressing Enter or Space on it toggles its panel. Multiple panels can be open and the last open panel can close.
- The group expand and collapse actions control enabled items. For zero or one item, the component omits the group toggle. A single enabled item can still toggle from its own header.
- The component provides expanded and collapsed chevrons and visible keyboard focus styling.

- Must not rebuild or restyle the toggle behavior, chevrons, or focus styling.

### Accessibility

The reviewed release exposes the header as `role="button"` with `aria-expanded` and `aria-controls`. The panel exposes `role="region"`. Heading level support is a gap.
- Must provide descriptive visible text in each `title` slot so the header has a meaningful accessible name.
- Must provide a text equivalent for an icon that communicates status so the information is also available without seeing the icon.

### Examples

#### Example: Single-item Accordion

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/accordion";
```

Single-item markup after loading the module.

```html
<kyn-accordion>
  <kyn-accordion-item>
    <span slot="title">Notification preferences</span>
    <div slot="body">Choose how you receive updates.</div>
  </kyn-accordion-item>
</kyn-accordion>
```

#### Example: Listen for an item toggle

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/accordion";

const item = document.querySelector("kyn-accordion-item");
item?.addEventListener("on-toggle", (event) => {
  console.log(event.detail.opened);
});
```

Use this listener with the single-item markup after it has rendered.

### Common mistakes

| Common mistake | Correct usage | Status |
| --- | --- | --- |
| Put panel text in `title`. | Put the label in `title` and panel text in `body`. | verified |

## API

### Import

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/accordion";
```

Properties, slots, and the item event payload are sourced from the Applications manifest on `main` and Will's `2.124.2` API review. Reflection and event propagation are gaps.

### `kyn-accordion` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `showNumbers` | `boolean` | `false` | `showNumbers` | gap | verified | Specifies whether to show numbers on the list items. |
| `startNumber` | `number` | `1` | `startNumber` | gap | verified | Specifies the number to start at if the list has numbers. |
| `filledHeaders` | `boolean` | `false` | `filledHeaders` | gap | verified | Specifies whether to show the accordion items with filled headers. |
| `compact` | `boolean` | `false` | `compact` | gap | verified | Display the accordion as compact or the default large size. |
| `expandLabel` | `string` | `'Expand all items'` | `expandLabel` | gap | verified | The string that displays on the toggle to expand all the accordion items. |
| `collapseLabel` | `string` | `'Collapse all items'` | `collapseLabel` | gap | verified | The string that displays on the toggle to collapse all the accordion items. |

### `kyn-accordion` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | Holds Accordion Items (kyn-accordion-item) that make up the accordion | verified |

### `kyn-accordion-item` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `opened` | `boolean` | `false` | `opened` | gap | verified | Accordion item opened state. |
| `disabled` | `boolean` | `false` | `disabled` | gap | verified | Accordion item disabled state. |

### `kyn-accordion-item` slots

| Slot | Content | Status |
| --- | --- | --- |
| `icon` | Optional leading icon. `24px` by default and `16px` in Compact. | verified |
| `body` | Body of the accordion item. | verified |
| `title` | Title of the accordion item. | verified |
| `subtitle` | Optional subtitle of the accordion item. | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-accordion-item` | `on-toggle` | `{ opened: boolean }` | gap / gap | Item header activation. Group and programmatic changes: gap. | `kyn-accordion-item` | verified |

The group has no declared toggle event. Must attach the listener directly to the item.

### Properties on multiple elements

Must configure `compact`, `showNumbers` and `filledHeaders` on `kyn-accordion` for item sizing, numbering, and header styling. The group applies those settings to its items. Must set `opened` and `disabled` on the individual item.

## Visual QA reference

### Density

Figma defines Comfort, Compact, and Dense. Marco approved the Foundation `density-L` values of `24px` in Comfort, `16px` in Compact, and `8px` in Dense. Apply this mapping to the vertical padding of the header and outer panel as the design target. Will reported that shipped outer panel top/bottom padding is `24px / 24px` by default and `8px / 16px` with `compact`. The shared `24px` default matches the Comfort panel target. Compact and Dense runtime parity still need verification.

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Header left and right padding, per side | `density-M` | `16px` | `8px` | `4px` | figma |
| Header top and bottom padding, per side | `density-L` | `24px` | `16px` | `8px` | figma |
| Outer panel left padding | `density-M` | `16px` | `8px` | `4px` | figma |
| Outer panel top padding | `density-L` | `24px` | `16px` | `8px` | figma |
| Outer panel right padding | gap | `16px` | gap | gap | figma |
| Outer panel bottom padding | `density-L` | `24px` | `16px` | `8px` | figma |

### Layout and spacing

The Figma layout places the icon before the step number, then the title. The component assigns the stack position.

| Header configuration | Leading elements | Inner left padding | Inner right padding | Status |
| --- | --- | --- | --- | --- |
| Without Icon | Neither | `0px` | `24px` (`spacer-24`) | figma |
| With Icon | Icon | `40px` (`spacer-40`) | `16px` (`spacer-16`) | figma |
| With Step | Step number | `40px` (`spacer-40`) | `16px` (`spacer-16`) | figma |
| With Step + Icon | Icon and step number | `80px` (`spacer-80`) | `16px` (`spacer-16`) | figma |

| Accordion Type mode | Stack position | Stroke edges (`border-width-1`) | Corners (`Radius/radius-M`) | Status |
| --- | --- | --- | --- | --- |
| Default | First | Top | All 0 | figma |
| Default in-between | Middle | Top | All 0 | figma |
| Default Bottom | Last | Top and bottom | All 0 | figma |
| Filled | First | Top, right, left | Top-left and top-right. Bottom corners 0. | figma |
| Filled in-between | Middle | Top, right, left | All 0 | figma |
| Filled Bottom | Last | All sides | Bottom-left and bottom-right. Top corners 0. | figma |
| Default / Filled | Single item | gap | gap | gap |

When the last item is expanded, its bottom border appears below the panel content. In Default, the bottom edge is straight with square corners. In Filled, the side borders continue alongside the panel and meet the rounded bottom corners below the content.

### Typography

| Element | Figma style | Code binding | Status |
| --- | --- | --- | --- |
| Header title | — | — | gap |
| Header subtitle | — | — | gap |

### States and tokens

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Rest fill, Default family | `Opacity/Light/0` | — | — | figma |
| Rest border, Default family | `Border/Level/Secondary` | — | — | figma |
| Rest fill, Filled family | `Background/Container/Default` | — | — | figma |
| Rest border, Filled family | `Border/Level/Secondary` | — | — | figma |
| Hover fill, Default and Default in-between | `Background/Container/Subtle` | `--kd-color-background-container-subtle` | — | verified |
| Hover border, Default and Default in-between | `Border/Level/Secondary` | — | — | figma |
| Hover fill, Default Bottom and Filled family | `Background/Container/Subtle` | `--kd-color-background-container-subtle` | — | verified |
| Hover border, Default Bottom and Filled family | `Border/Level/Primary` | — | — | figma |
| Focus fill, All modes | `Background/Container/Subtle` | `--kd-color-background-container-subtle` | — | verified |
| Focus border, All modes | `Border/Variants/Focus` | — | — | figma |
| Disabled fill, Default and Default in-between | `Opacity/Light/0` | — | — | figma |
| Disabled border, Default and Default in-between | `Border/UI/Disabled` | — | — | figma |
| Disabled fill, Default Bottom | `Opacity/Light/0` | — | — | figma |
| Disabled border, Default Bottom | `Border/Level/Secondary` | — | — | figma |
| Disabled fill, Filled family | `Background/Container/Default` | — | — | figma |
| Disabled border, Filled family | `Border/Level/Secondary` | — | — | figma |
| Header text, icon, and chevron across Rest, Hover, Focus, and Disabled | gap | gap | — | gap |

The Subtle fill mapping is sourced from Will's review. Must not hard-code hex values. Must let the component size to content and use its built-in styling.

## Library maintainer notes

Confirm a supported heading level mechanism and document reflection and item event propagation and dispatch. Confirm whether Dense will receive a runtime setting.

## Acceptance criteria

#### Item behavior

| Given | When | Expected result |
| --- | --- | --- |
| An enabled item has no `opened` value | The accordion loads | The item starts collapsed. |
| An enabled item has `opened` set to true | The accordion loads | The item starts expanded. |
| An enabled item is collapsed | The user clicks its header or presses Enter or Space while the header is focused | Its panel opens and its chevron points up. Other open panels stay open. |
| An enabled item is expanded | The user clicks its header or presses Enter or Space while the header is focused | Its panel closes and its chevron points down. The last open panel can be closed. |
| An enabled header receives keyboard focus | The user tabs to it | The header shows a visible focus indicator. |
| An item is disabled | The accordion loads or the user attempts to expand the item | Its header stays visible, its panel stays collapsed, and the header cannot activate it. This also applies when `opened` is set or the group's expand action is used. |

#### Group behavior

| Given | When | Expected result |
| --- | --- | --- |
| The group has zero or one item | The group renders | The group toggle is absent. A single enabled item still opens and closes from its own header. |
| The group has multiple items and at least one enabled item is collapsed | The user selects **Expand all items** | All enabled items open, disabled items stay collapsed, and the group toggle reads **Collapse all items**. |
| The group toggle reads **Collapse all items** | The user activates it | All enabled items close and the group toggle reads **Expand all items**. |

#### Density visual QA

| Given | When | Expected result |
| --- | --- | --- |
| An Accordion header and open panel in the target design | Inspect Comfort, Compact, and Dense | The header and outer panel each use `24px`, `16px`, and `8px` of padding per top and bottom edge, respectively. |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| AC-GAP-01 | The reviewed release has no Dense setting. Verify the approved vertical padding targets against the runtime implementation. | Must use the default or `compact`. Must not emulate Dense with CSS overrides. | open | UI and Design |
| AC-GAP-02 | Heading level support is unconfirmed. In the reviewed release, the header is a button without heading semantics. | Must provide a descriptive title. Confirm the supported heading mechanism before using item titles as page headings. | open | UI |
| AC-GAP-03 | Color mappings and typography bindings are incomplete. | Must use built-in styling. | open | Design and UI |
| AC-GAP-04 | Outer panel right padding in Compact and Dense, inner insets at tighter densities, single-item perimeter, and Default Bottom disabled border need confirmation. | Must let the component manage its spacing and perimeter. | open | Design |
| AC-GAP-05 | Event propagation and dispatch for group and programmatic changes are unconfirmed. | Must verify dispatch before using the item event to synchronize external state for those actions. | open | UI |
| AC-GAP-06 | HTML attribute reflection is unverified. | Must use the documented property values when updating state in JavaScript. | open | UI |

## References

- [Storybook](https://shidoka-applications.netlify.app/?path=/docs/components-layout-structure-accordion--docs) · Accordion Docs, examples, and property reference.

- [GitBook](https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/layout-and-structure/accordions) · Overview, Specs, and Guidelines.

- [Figma](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library-2.0?node-id=19896-18790) · Accordion component link published by GitBook.

- Applications `custom-elements.json` supplied from `main`.
- Will's *Agent readability review* for Applications `2.124.2`.
- December 9, 2026 Dashboard Density discussion with Will and Marco, plus Diana’s confirmation of the approved `density-L` update.
