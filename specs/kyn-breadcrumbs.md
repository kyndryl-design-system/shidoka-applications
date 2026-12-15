---
id: kyn-breadcrumbs
type: component
title: Breadcrumbs
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/breadcrumbs"
owner: Diana
last-reviewed: 2026-12-15
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-navigation-breadcrumbs--docs&globals=theme:dark"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/navigation/breadcrumbs"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=37071-160001&t=92ciebiMmsjnnQdv-1"
aliases: [breadcrumb, breadcrumb trail, hierarchy navigation, parent navigation, breadcrumb overflow]
related: []
---

# Breadcrumbs

## Usage

### Purpose

Breadcrumbs show the current page's place in a hierarchy and let users return to an ancestor.

### When to use

- Should use breadcrumbs as secondary navigation when the page has meaningful ancestors.
- Should derive the trail from the route hierarchy so it remains accurate after navigation.

### When not to use

- Must not replace primary navigation with breadcrumbs. Use global or local navigation.
- Must not represent filters, tags or visit history as ancestors. Use filter controls, tags or a Back action.

### Content rules

- Must preserve each ancestor in hierarchy order, including destinations grouped in overflow.
- Must use concise destination names. Level 0 is a single clickable link. In multi-item trails, the final current page must remain noninteractive even when the title repeats it.
- Should align the trail with the page title and keep it within half the page width per GitBook. Should shorten labels first and retain the full name on hover and keyboard focus if truncation is necessary.

### Composition

- Must use a single `kyn-link` with a valid destination for Level 0. GitBook describes a current-only indicator, but Diana confirmed a clickable link. The shipped host adds a trailing chevron on desktop and hides a lone link on mobile.
- Must place each ancestor directly in the default slot as a `kyn-link` or group intermediate ancestors inside a direct `kyn-overflow-menu` with one `kyn-overflow-menu-item` per destination.
- Must keep, in multi-item trails, the immediate parent as a direct `kyn-link` immediately before the final `strong` so the mobile selector finds it.
- Should preserve the first two ancestors and the immediate parent when grouping a long path. The GitBook five-ancestor example groups ancestors three and four. The app chooses the grouping.
- Must not insert separators, wrappers or trailing controls into the slot. Child position determines mobile visibility.
- Should omit an empty trail while routes are unavailable.

### Behavior handled by the component

The host renders a `nav` with one slot. At viewport widths from `42rem`, CSS adds a right chevron after each link and menu. Under `42rem`, CSS hides the menu, current label and all links except the second-to-last element when it is a `kyn-link`. That link gets a left arrow. The host does not calculate overflow or shorten text.

Must not rebuild or restyle: separators, mobile arrow, responsive visibility, link states or overflow menu controls.

### Accessibility

- Must supply a localized breadcrumb name on the host following the Storybook pattern and, in multi-item trails, mark only the final `strong` with `aria-current="page"`. The internal `nav` has no explicit label. Host labeling does not establish a label on the inner element.
- Must give links meaningful destinations and the menu trigger a descriptive accessible name. The menu uses its own button and returns focus to it on Escape.
- Must not add keyboard handlers or tab stops to separators or the current label. Keyboard interaction belongs to the slotted controls.

### Examples

#### Example: Level 0 single link

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/breadcrumbs';
import '@kyndryl-design-system/shidoka-applications/components/reusable/link';

const trail = document.createElement('kyn-breadcrumbs');
trail.setAttribute('role', 'navigation');
trail.setAttribute('aria-label', 'Breadcrumb');
trail.innerHTML = '<kyn-link standalone linkFontWeight="lighter" href="/services">Services</kyn-link>';
document.body.append(trail);
```

#### Example: Parent links and current page

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/breadcrumbs';
import '@kyndryl-design-system/shidoka-applications/components/reusable/link';

const trail = document.createElement('kyn-breadcrumbs');
trail.setAttribute('role', 'navigation');
trail.setAttribute('aria-label', 'Breadcrumb');
trail.innerHTML = `
  <kyn-link standalone linkFontWeight="lighter" href="/services">Services</kyn-link>
  <kyn-link standalone linkFontWeight="lighter" href="/services/cloud">Cloud</kyn-link>
  <strong aria-current="page">Usage</strong>`;
document.body.append(trail);
```

#### Example: Intermediate destinations in overflow

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/breadcrumbs';
import '@kyndryl-design-system/shidoka-applications/components/reusable/link';
import '@kyndryl-design-system/shidoka-applications/components/reusable/overflowMenu';

const trail = document.createElement('kyn-breadcrumbs');
trail.setAttribute('role', 'navigation');
trail.setAttribute('aria-label', 'Breadcrumb');
trail.innerHTML = `
  <kyn-link standalone linkFontWeight="lighter" href="/accounts">Accounts</kyn-link>
  <kyn-link standalone linkFontWeight="lighter" href="/accounts/7">Acme</kyn-link>
  <kyn-overflow-menu assistiveText="More breadcrumb levels">
    <kyn-overflow-menu-item href="/accounts/7/services">Services</kyn-overflow-menu-item>
    <kyn-overflow-menu-item href="/accounts/7/services/cloud">Cloud</kyn-overflow-menu-item>
  </kyn-overflow-menu>
  <kyn-link standalone linkFontWeight="lighter" href="/accounts/7/services/cloud/hosts">Hosts</kyn-link>
  <strong aria-current="page">Host 01</strong>`;
document.body.append(trail);
```

### Common mistakes

| Common mistake | Correct usage | Status |
|---|---|---|
| Treating Figma levels as host settings | Must compose the actual children in route order. | verified |
| Putting the immediate parent inside overflow | Must keep the parent directly before the current page for mobile. | verified |
| Applying a size attribute to the trail for overflow rows | Must use shipped menu items without a guessed size attribute. | gap |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/breadcrumbs';
```

### `kyn-breadcrumbs` properties

None. The attached manifest and Applications `2.124.2` declare no component-specific public properties.

### `kyn-breadcrumbs` slots

| Slot | Content | Status |
|---|---|---|
| Default (unnamed) | Single `kyn-link` or direct `kyn-link` ancestors, optional `kyn-overflow-menu` and final `strong`. The manifest describes links. Compiled selectors also target the menu and current label. | verified |

### Events

None. `kyn-breadcrumbs` declares and dispatches no custom events.

### Properties on multiple elements

| Elements | Consumer rule | Status |
|---|---|---|
| `kyn-link`, `kyn-overflow-menu-item` | Must set `href` separately on each destination. The host does not propagate URLs. | verified |
| `kyn-overflow-menu` | Must set `assistiveText` on the menu for the trigger's `aria-label`. The host does not forward its name. | verified |

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
|---|---|---|---|---|---|
| Figma auto-layout gap | `density-XS` | `8px` | `4px` | `4px` | figma |
| Shipped flex gap and separator side margin | `--kd-spacing-8` | `8px` | `8px` | `8px` | verified |
| Overflow list item height | Component Size `S` | `32px` | `32px` | `32px` | figma |
| Overflow item size selection in code | No public size control | no confirmed `S` mapping | no confirmed `S` mapping | no confirmed `S` mapping | gap |

Diana confirmed Component Size `S` for all breadcrumb overflow rows across all density modes and updated Figma. The Component Size export resolves `S` to `32px`. Density changes trail spacing independently.

### Layout and spacing

| Scope | Detail | Status |
|---|---|---|
| Trail | Horizontal, center aligned, `Height/height-XS` = `24px` in Figma | figma |
| Trail in code | Centered flex row with intrinsic height | verified |
| Separator icon | `12px` square, confirmed by Diana | figma |
| Storybook overflow row | Diana measured `36px` per item. Density of sample unconfirmed. | observed |
| Desktop separator | `16px` square pseudo-element with `1px` top margin | verified |
| Mobile arrow | `16px` square before the parent | verified |
| Level 0 | Single clickable link | figma |
| Figma variants | `Level 0` through `Level 4`, `Overflow`, `Mobile` and `Show Menu` | figma |

Must not set explicit heights or resize icons to match screenshot measurements. Must allow content to determine runtime height.

### Typography

| Scope | Font treatment | Status |
|---|---|---|
| Slotted `strong` and `kyn-link` host | `--kd-font-family-secondary`, `--kd-font-weight-regular`, `--kd-letter-spacing-4` | verified |
| Font size and line height | `--kd-font-size-body-2-sm` and `--kd-line-height-body-2-sm` use suffixes `sm`, `md`, `lg`, `xlg`, `max` at base, `42rem`, `74rem`, `82rem`, `99rem` respectively | verified |
| Storybook ancestor | `standalone` with `linkFontWeight="lighter"` | observed |

### States and tokens

| Element/state | Figma variable | CSS custom property | Observed value | Status |
|---|---|---|---|---|
| Primary ancestor, default | `Text/Link/Level/Default` | `--kd-color-text-link-level-default` | theme dependent | verified |
| Primary ancestor, hover | `Text/Link/Level/Hover` | `--kd-color-text-link-level-hover` | theme dependent | verified |
| Primary ancestor, pressed | `Text/Link/Level/Pressed` | `--kd-color-text-link-level-pressed` | theme dependent | verified |
| Keyboard focus | binding unconfirmed | `--kd-color-border-variants-focus` in Link | visible outline | verified |
| Current label | `Text/Level/Primary` in selection | no explicit breadcrumb color | inherited in code | figma |
| Menu surface, separator and focus layer | exact layer bindings unconfirmed | no confirmed crosswalk | not documented | gap |

Must not hard-code hex values. The link CSS names come from the primary Link styles. Theme export names alone do not establish individual Figma layer bindings.

## Library maintainer notes

- Should reconcile fixed spacing with `density-XS` and verify the arrow margin separately before changing it.
- Should align overflow rows with Component Size `S` across all densities and check the observed `36px` rows against the `32px` target. Should compare the `12px` icon against the artwork inside the `16px` box.
- Should audit the Storybook host navigation role alongside the internal `nav` for duplicate landmarks and confirm the accessible naming pattern.
- Should update GitBook to describe parent-only mobile navigation and clickable Level 0. Should review the lone link selector and trailing chevron. Should clarify that apps compose overflow explicitly.

## Acceptance criteria

#### Trail composition and responsive behavior

| Given | When | Expected result | Status |
|---|---|---|---|
| Zero destinations or unresolved route data | The app omits the trail | No empty navigation landmark appears. | gap |
| Level 0 | A user activates the visible link | The configured destination opens. | figma |
| A lone slotted `kyn-link` | The viewport is at least `42rem` | A trailing chevron appears after the link. | verified |
| A lone slotted `kyn-link` | The viewport is under `42rem` | No link is visible because there is no second-to-last child. | verified |
| One parent and current page | The viewport is under `42rem` | Only the parent and left arrow are visible. | verified |
| A complete trail | The viewport is at least `42rem` | Ancestors have trailing chevrons. The final current label has none. | verified |
| A route fails or an ancestor is unavailable | The app cannot supply a valid path | No fabricated URL or disabled placeholder is offered. | gap |

#### Overflow and keyboard navigation

| Given | When | Expected result | Status |
|---|---|---|---|
| Five ancestors with the middle two grouped | The user opens overflow on desktop | The two grouped destinations appear in route order. | figma |
| A keyboard user | Tab moves through a closed trail | Ancestor links and the menu trigger receive focus. The current label does not. | verified |
| An open menu | Escape is pressed | The menu closes and the trigger regains focus. | verified |
| A trail containing overflow | The viewport narrows under `42rem` | The menu disappears and the immediate parent remains. | verified |

#### Density visual QA

| Given | When | Expected result | Status |
|---|---|---|---|
| The same Figma trail | Density changes from Comfort to Compact to Dense | The gap changes from `8px` to `4px` and remains `4px`. | figma |
| An open breadcrumb menu | Density changes between Comfort, Compact and Dense | Each row stays at Component Size `S` (`32px`) in the design. | figma |
| A multi-item desktop trail | The separator icon is inspected in Figma | The icon measures `12px` square. | figma |
| Applications `2.124.2` with default Foundation spacing | A Compact or Dense design is compared with code | The shipped flex gap remains `8px`. | verified |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
|---|---|---|---|---|
| B01 | Compact and Dense gap differs from Figma | Must use shipped spacing without CSS overrides. | gap | Library |
| B02 | Observed `36px` menu rows differ from the `32px` design across densities. No public size selector is documented. | Must use shipped items without forcing height. | gap | Library |
| B03 | Level 0 has a trailing chevron on desktop and disappears on mobile. | Must keep the single link and report visibility issues. Must not add a dummy child to influence the selector. | gap | Library |
| B04 | Overflow and label truncation have no automatic host control or confirmed width trigger | Must compose overflow explicitly and keep full accessible names. Must not invent a breakpoint. | gap | Design / Library |
| B05 | Host and nested landmark announcement untested | Should follow the documented host example pending accessibility review. Must not add another navigation wrapper. | gap | Library |
| B06 | Separator artwork bounds, current text, focus and menu bindings incomplete | Must retain library visuals and report deviations by theme. | gap | Design |
| B07 | No host policy for empty, loading, disabled or failed paths | Should omit unavailable trails until a valid hierarchy exists. Must not synthesize placeholder links. | gap | Content |

## References

- Attached `custom-elements(20261215-172002).json`, Breadcrumbs, Link, OverflowMenu and OverflowMenuItem declarations.
- [Applications 2.124.2](https://registry.npmjs.org/@kyndryl-design-system/shidoka-applications/-/shidoka-applications-2.124.2.tgz), `components/reusable/breadcrumbs/breadcrumbs.js`, `link/link.js`, `overflowMenu/overflowMenu.js` and `overflowMenu/overflowMenuItem.js` under `components/reusable/`.
- [Foundation 2.8.21](https://registry.npmjs.org/@kyndryl-design-system/shidoka-foundation/-/shidoka-foundation-2.8.21.tgz), spacing definition.
- [Storybook](https://shidoka-applications.netlify.app/?path=/docs/components-navigation-breadcrumbs--docs&globals=theme:dark), attached captures 1-4 and 6 for composition and imports.
- [GitBook](https://kyndryl.gitbook.io/shidoka-design-system/components/navigation/breadcrumbs), hierarchy, labels, mobile and overflow guidance.
- [Figma](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=37071-160001&t=92ciebiMmsjnnQdv-1), attached captures 1-7 and Density, Component Size, Size and Themes exports. Diana confirmed the updated menu sizing, separator icon, mobile behavior and clickable Level 0 on `2026-12-15`.
