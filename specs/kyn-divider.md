---
id: kyn-divider
type: component
title: Divider
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/divider"
owner: Diana
last-reviewed: 2026-12-23
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-layout-structure-divider--docs"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/layout-and-structure/divider"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=40881-180750&t=IDwgoafk49HKSzog-1"
aliases: [separator, horizontal divider, vertical divider, drag handle, resize grip]
related: []
---

# Divider

## Usage

### Purpose

Divider separates groups of content. An optional grip indicates where a parent layout can resize panes.

### When to use

- **Should** use a horizontal line between stacked groups in a card, list or page.
- **Should** use a vertical line between side-by-side groups when a visible boundary improves scanning.
- **May** use a grip when the surrounding layout supports resizing.

### When not to use

- **Should** use parent spacing and alignment when whitespace already distinguishes the groups.
- **Should** use a heading when the next section needs a name.
- **Must** use a resizable layout such as Split View for pane resizing. A standalone grip provides no input handling.

### Content rules

- **Must** keep headings, labels and controls in the adjacent groups.
- **Should** omit leading, trailing and consecutive separators when groups are absent.

### Composition

- **Must** place the empty Divider between sibling groups.
- **Must** provide a parent layout with a usable height and stretch alignment for a full-height vertical line.
- **Must** keep line thickness and grip geometry independent of Density and Component Size. The parent controls surrounding spacing.
- **Should** keep spacing consistent on both sides through the parent layout.
- **Must** let Split View create its own grip when using the packaged layout.

### Behavior handled by the component

The library draws the line and optional centered grip. It handles hover styling and displays the drag state supplied by the parent. The parent calculates pane sizes, handles input and clears the drag state on release or cancellation.

**Must not rebuild or restyle:** hairline, grip lines, hover surface, drag surface or transitions.

### Accessibility

| Configuration | Internal semantics in Applications `2.124.2` | Status |
| --- | --- | --- |
| Standard | `role="separator"` with `aria-orientation="horizontal"` or `"vertical"` and no component-supplied label | verified |
| Non-decorative grip | Separator with orientation and `aria-label` from `resizeLabel` | verified |
| Decorative, with or without grip | `role="presentation"` without `aria-orientation` or `aria-label` | verified |
| Grip artwork | `aria-hidden="true"` on the inner grip | verified |
| Standalone Divider | No built-in tab stop, keyboard listener or pointer resize handler | verified |

- **Must not** add a tab stop to a static separator.
- **Must** give the parent resize control a meaningful accessible name, keyboard operation, pointer handling and visible focus. **Must** make the nested Divider decorative when the parent exposes the control semantics.
- **Must not** rely on the decorative child to label the parent.

### Examples

#### Example: Separate stacked groups

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/divider';

const group = document.createElement('div');
group.innerHTML = '<p>Service details</p><kyn-divider></kyn-divider><p>Ownership</p>';
document.body.append(group);
```

#### Example: Stretch a vertical separator between groups

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/divider';

const row = document.createElement('div');
row.style.display = 'flex';
row.style.alignItems = 'stretch';
row.innerHTML = '<span>Region</span><kyn-divider vertical></kyn-divider><span>Availability</span>';
document.body.append(row);
```

#### Example: Delegate grip, accessible name and input handling to Split View

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/splitView';

const view = document.createElement('kyn-split-view');
view.innerHTML = '<div slot="start">Services</div><div>Service details</div>';
document.body.append(view);
```

### Common mistakes

| Common mistake | Correct usage |
| --- | --- |
| Treating a visible grip as a working splitter | **Must** provide resizing through the parent layout. |
| Drawing a second line over the library hairline | **Must** use only one line source. **May** suppress the grip hairline when the parent already draws it. |
| Letting both parent and child announce the same boundary | **Must** use a decorative child when the parent owns the control. |
| Copying the Figma canvas width | **Must** let the layout determine the line length. |

## API

### Import

| Registration import | Status |
| --- | --- |
| `import '@kyndryl-design-system/shidoka-applications/components/reusable/divider';` | verified |

### `kyn-divider` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `vertical` | `boolean` | `false` | `vertical` | Yes | verified | Switches from horizontal to vertical. |
| `dragHandle` | `boolean` | `false` | `drag-handle` | Yes | verified | Displays a centered grip without resizing panes. |
| `decorative` | `boolean` | `false` | `decorative` | Yes | verified | Suppresses internal separator semantics and label. |
| `resizeLabel` | `string` | `"Resize panels"` | `resizeLabel` (manifest) | No | verified | Names a non-decorative grip only. |
| `dragging` | `boolean` | `false` | `dragging` | Yes | verified | Displays the active grip while set by the parent. |
| `hideHairline` | `boolean` | `false` | `hideHairline` (manifest) | Yes | verified | Suppresses the internal line only with a grip. |
| `invertedHandle` | `"none"`, `"left"`, `"right"` | `"none"` | `inverted-handle` | Yes | verified | For a vertical grip, `"none"` keeps both strokes standard. `"left"` or `"right"` changes only the resting stroke over the corresponding panel for contrast. Hover and drag use the same color on both strokes. |

**Should** use JavaScript property assignment for camel-case manifest entries without explicit attribute aliases. **Must not** infer hyphenated spellings.

### `kyn-divider` slots

None.

### Events

None.

### Properties on multiple elements

None.

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Divider geometry in compiled styles | No density or Component Size binding | Same geometry | Same geometry | Same geometry | verified |
| Confirmed design for all Component Sizes | Independent of Density and Component Size | `1px` line | `1px` line | `1px` line | verified |

### Layout and spacing

| Feature | Check | Status |
| --- | --- | --- |
| Static line | Horizontal block, `1px` high. Vertical inline flex host with a `1px` wide inner line that stretches in a sized row. | verified |
| Grip track | `8px` wide for vertical, `8px` high for horizontal. Spans the other axis. | verified |
| Grip pair | Two centered `32px` by `1px` strokes parallel to the divider, with a `2px` gap. | verified |
| Design target for both orientations | `border-width-1` (`1px`), confirmed by Diana. The screenshots do not establish the live stroke binding. | figma |
| External spacing | Consistent spacing on both sides per GitBook. No prescribed distance. | figma |
| Horizontal Figma sample | `608px` by `0px` vector bounds, excluding stroke. | observed |

**Must not** set explicit dimensions from sample bounds or hard-code the library's internal measurements.

### Typography

None.

### States and tokens

#### Vertical grip design in Figma

| Drag State | `Side Drawer/Bar` | `Side Drawer/Icon` | Status |
| --- | --- | --- | --- |
| Default | `Opacity/Dark/0` | `Icon/Secondary` | figma |
| Hover | `Border/Variants/Light` | `Icon/Secondary` | figma |
| Active | `Border/Variants/Drag` | `Icon/Tertiary` | figma |

The selected vertical tracks measure `8px` across. The collection lists `Side Drawer/Width` as `border-width-8` in all three modes. Direct width binding and horizontal layer bindings are unverified.

#### Divider appearance in Applications `2.124.2`

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Selected horizontal line | `Border/Level/Secondary` | Design selection only | Theme-dependent | figma |
| Static line and resting grip hairline | `Border/Level/Secondary` | `--kd-color-border-level-secondary` | Both orientations | verified |
| Grip surface at rest | `Side Drawer/Bar` resolves to `Opacity/Dark/0` in Figma | No custom property for rest | Transparent | verified |
| Grip surface on hover | `Border/Variants/Light` (theme equivalent) | `--kyn-resize-grip-surface-hover` falls back to `--kd-color-border-variants-light` | Internal hairline fades out | verified |
| Grip surface while dragging | `Border/Variants/Drag` (theme equivalent) | `--kyn-resize-grip-surface-drag` falls back to `--kd-color-border-variants-drag` | Internal hairline fades out | verified |
| Resting grip strokes | `Icon/Secondary` (theme equivalent) | `--kyn-resize-grip-line` defaults to `--kd-color-icon-secondary` | Both strokes unless inverted | verified |
| Hover and dragging strokes | `Icon/Tertiary` (theme equivalent) | `--kyn-resize-grip-line-active` defaults to `--kd-color-icon-tertiary` | Both strokes, including inversion modes | verified |
| Inverted resting stroke | No confirmed semantic alias | `--kyn-resize-grip-line-inverted` | Fixed library color | verified |
| Drag State collection | `Divider/Color` | No confirmed CSS mapping | White in `Default`, `Hover` and `Active` | observed |
| Hover grip mismatch | `Side Drawer/Icon` resolves to `Icon/Secondary` | Library defaults to `--kd-color-icon-tertiary` | Only the hover strokes differ in the standard vertical comparison. | gap |
| Motion | No mapping asserted | Compiled transitions | `150ms` ease-out, disabled with reduced motion | verified |

**Must not** hard-code hex values. **Must not** use `Divider/Color` as a white override. The selected drag layers use `Side Drawer/Bar` and `Side Drawer/Icon`.

## Library maintainer notes

- **Should** reconcile focus ownership in Storybook. The vertical demo puts focus on the child while the horizontal demo focuses the wrapper. Packaged Split View focuses the parent track and uses a decorative Divider.
- **Should** document the intended design token for the inverted stroke and review whether hover should retain `Icon/Secondary` as shown in Figma.

## Acceptance criteria

#### Static Divider

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| A horizontal or vertical Divider | Density or Component Size changes | The line stays `1px` thick and the grip dimensions stay constant. The parent may change spacing and available length. | verified |
| Two stacked groups | The default Divider renders | One horizontal separator appears without a grip. | verified |
| A stretched vertical Divider | The parent row grows | The vertical line spans the row and reports vertical orientation. | verified |
| A static Divider between controls | A user tabs through the controls | The Divider adds no focus stop. | verified |
| A static Divider without a grip | Hairline suppression is enabled | The static line remains visible. | verified |

#### Grip and parent layout

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| A non-decorative grip | A custom resize label is assigned | The internal separator exposes the supplied name. | verified |
| A decorative grip | The child renders | Its internal element has presentation semantics and no orientation or label. | verified |
| A grip with the internal line enabled | The pointer enters and leaves without dragging | The surface highlights and the line fades out, then the resting appearance returns. | verified |
| A grip | The parent sets dragging and the pointer leaves | The active surface persists until the parent clears dragging. | verified |
| A grip with hairline suppression | The grip renders at rest | The grip remains visible without an internal line. | verified |
| A vertical grip with left or right inversion | The grip changes from rest to hover | Only the selected stroke is inverted at rest. Both use the active color on hover. | verified |
| Wide Split View with room to resize | A user focuses the track and presses a left or right arrow | The parent changes pane widths without a second Divider focus stop. | verified |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| DIV-03 | Figma keeps the grip at `Icon/Secondary` on hover. The library switches to `Icon/Tertiary`. | **Must** retain the packaged hover behavior pending library review. **Must not** override grip colors locally. | gap | Library |
| DIV-04 | Storybook grip examples differ in focus placement and parent semantics from Split View. | **Should** use packaged Split View for resizable side-by-side panes. **Must not** add a second tab stop. | gap | Library |
| DIV-05 | The inverted resting stroke uses a fixed library color without a confirmed design alias. | **Should** keep the default unless one stroke needs contrast against a different panel background. **Must not** invent a replacement token. | gap | Design and library |

## References

- Diana, `2026-12-23`, confirmed independent sizing and `1px` thickness. Figma selection and Drag State screenshots show vertical Default, Hover and Active from left to right.
- Applications `2.124.2`, `custom-elements.json` and `components/reusable/divider/{index,divider}.js`. The attached manifest's Divider declaration matches the package.
- Applications `2.124.2`, `components/reusable/splitView/splitView.js` and `splitView.d.ts` for parent integration only.
- Foundation `2.8.21`, `css/root.css` for CSS theme definitions.
- [Storybook](https://shidoka-applications.netlify.app/?path=/docs/components-layout-structure-divider--docs) via supplied screenshots `1` through `24`, especially `10`, `11` and `16` for focus placement.
- [GitBook](https://kyndryl.gitbook.io/shidoka-design-system/components/layout-and-structure/divider) for orientation, grouping and spacing guidelines.
- [Figma](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=40881-180750&t=IDwgoafk49HKSzog-1) via supplied Divider screenshots, Drag State variables, Border export and Light, Dark and Wireframe theme exports.
