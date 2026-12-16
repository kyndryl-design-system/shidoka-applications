---
id: kyn-tag
type: component
title: Tag
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: "2.124.2"
foundation-version: "2.8.21"
module: @kyndryl-design-system/shidoka-applications/components/reusable/tag
owner: Diana
last-reviewed: 2026-12-16
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-indicators-labels-tag--docs&globals=theme:dark"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/indicators-and-labels/tag"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=33824-7433&t=92ciebiMmsjnnQdv-1"
aliases: [tag group, filter tag, removable tag, clickable tag, tag skeleton]
related: [kyn-badge, kyn-button, kyn-link]
---

# Tag

## Usage

### Purpose

A Tag identifies a category or applied filter. A Tag Group keeps related labels together and can limit how many are visible.

### When to use

- **Should** use a static tag for descriptive metadata.
- **May** use a clickable tag for an action tied to its label or a filter tag for removing one applied value.

### When not to use

- **Must** use Badge for status indicators such as success or warning, following Storybook's migration guidance.
- **Should** use Link for navigation and Button for standalone actions such as clearing an entire filter set.

### Content rules

- **Must** supply a visible, nonblank label for each real tag. Whitespace at either end is trimmed.
- **Should** put distinguishing words first because long labels can truncate.
- **Must not** rely on color alone to distinguish categories.

### Tag color usage

- **Should** use `default` for neutral or unselected items and `spruce` for active or selected items. The app owns selection and must communicate it independently of color.
- **Must** reserve `ai` for AI-labeled content.
- **Should** keep category colors consistent. GitBook assigns no specific meaning to `sea`, `lilac` or `red`. **Must not** use Red as a substitute for an error Badge.
- **Must** set color on each tag, including in groups. Disabled appearance comes from the disabled state.

### Tag sizing and truncation

- **Should** use Medium by default and Small when space is constrained.
- **Must** choose Tag Size independently of Component Size and Density. Only the tag height changes by design. Icon artwork, leading icon frame and typography stay constant.
- **Must** preserve the 24px minimum width and default 161px maximum with single-line ellipsis. **May** disable the cap when the full label needs room and the layout accommodates it.

### Composition

- **Must** place grouped tags or loading placeholders directly inside the group so that sizing and visibility reach each item.
- **May** supply one decorative leading icon in the tag's default slot.
- **Must not** nest controls inside a tag or add a second close button.
- **Should** keep the clear-all action outside a filter group because group filter mode applies to every child.

### Behavior handled by the component

- **Must** explicitly enable whole-tag activation or group limiting when needed. Both are off by default in the shipped package.
- **Must** treat filter mode as removal only. It overrides whole-tag activation.
- **Must** update application data after an action. A close event alone leaves the tag in place.
- **Must** attach action listeners to individual tags because the custom events do not bubble.
- **Must not rebuild or restyle:** label truncation, close control, focus outlines, group expansion, skeleton or color states.

### Accessibility

| Target | Component behavior | Status |
| --- | --- | --- |
| Label | The wrapper title contains the label. The label span carries `aria-disabled`. | verified |
| Clickable | The wrapper is a `div` with `tabindex="0"`, including when disabled. No explicit button role. Enabled activation handles `Enter` and `Space` on keydown. | verified |
| Static or filter | Wrapper has `tabindex="-1"`. A filter renders a native button with title and `aria-label` formed from `clearTagText`, a space and the label. Disabled filters disable the button. | verified |
| Group | Overflow uses a standalone `kyn-link` with changing text. The group template supplies no explicit `aria-expanded`. | verified |

- **Must** localize the removal prefix and both group toggle labels for the product locale.
- **Must** hide decorative icons from assistive technology and provide meaningful visible text.
- **Must** move focus to a remaining control, group heading or relevant filter trigger when removing a focused tag.

### Examples

#### Example: Static category with a decorative icon

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/tag';

const category = document.createElement('kyn-tag');
category.label = 'Favorites';
category.tagColor = 'default';
const icon = document.createElement('span');
icon.setAttribute('aria-hidden', 'true');
icon.textContent = '★';
category.append(icon);
document.body.append(category);
```

#### Example: Clickable category with a direct listener

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/tag';

const tag = document.createElement('kyn-tag');
tag.label = 'Production';
tag.clickable = true;
const result = document.createElement('output');
tag.addEventListener('on-click', event => {
  result.textContent = 'Selected ' + event.detail.value;
});
document.body.append(tag, result);
```

#### Example: Limited filter group with stable identities and focus recovery

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/tag';

const filters = new Map([['env', 'Production'], ['region', 'West'],
  ['team', 'Platform'], ['os', 'Linux'], ['tier', 'Standard'], ['zone', 'Zone A']]);
const group = document.createElement('kyn-tag-group');
group.filter = true;
group.tagSize = 'sm';
group.limitTags = true;
group.limitCount = 5;
group.textStrings = {showAll: 'Show all', showLess: 'Show less'};
const heading = document.createElement('h2');
heading.tabIndex = -1;
heading.textContent = 'Applied filters';
document.body.append(heading, group);
for (const [id, label] of filters) {
  const item = document.createElement('kyn-tag');
  item.label = label;
  item.clearTagText = 'Remove filter';
  item.addEventListener('on-close', () => {
    filters.delete(id);
    item.remove();
    if (!filters.size) {
      group.remove();
      heading.textContent = 'No filters applied';
    }
    heading.focus();
  });
  group.append(item);
}
```

#### Example: Matching a standalone placeholder to a medium tag

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/tag';

const placeholder = document.createElement('kyn-tag-skeleton');
placeholder.tagSize = 'md';
document.body.append(placeholder);
```

### Common mistakes

| Common mistake | Correct usage |
| --- | --- |
| Treating duplicate labels as unique IDs | **Must** associate the listener with the item's data key. |
| Using a group listener for removals | **Must** listen directly on each removable tag. |
| Making a persistent child a separate action in filter mode | **Should** place a separate Button outside the group. Persistence only affects visibility. |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/tag';
```

### `kyn-tag` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | `string` | `''` | `label` | No | verified | Required visible name and emitted value. |
| `tagSize` | `string` | `'md'` | `tagSize` | No | verified | Supported sizes are `md` and `sm`. |
| `disabled` | `boolean` | `false` | `disabled` | No | verified | Suppresses both custom actions. |
| `filter` | `boolean` | `false` | `filter` | No | verified | Enables removal and overrides clickable mode. |
| `persistentTag` | `boolean` | `false` | `persistentTag` | No | verified | Keeps the item visible outside the ordinary group limit. |
| `noTruncation` | `boolean` | `false` | `noTruncation` | No | verified | Removes the width cap. Single-line ellipsis CSS remains. |
| `clickable` | `boolean` | `false` | `clickable` | No | verified | Enables whole-tag action outside filter mode. **Must** opt in for whole-tag actions. |
| `tagColor` | `'default'` or `'spruce'` or `'sea'` or `'lilac'` or `'ai'` or `'red'` | `'default'` | `tagColor` | No | verified | Selects the color family. |
| `clearTagText` | `string` | `'Clear Tag'` | `clearTagText` | No | verified | Prefixes the accessible removal name. |

### `kyn-tag-group` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `textStrings` | `object` | `{ showAll: 'Show all', showLess: 'Show less' }` | `textStrings` | No | verified | Customizes both toggle labels. Assign as an object. |
| `limitTags` | `boolean` | `false` | `limitTags` | No | verified | Enables group limiting. |
| `filter` | `boolean` | `false` | `filter` | No | verified | Writes filter mode to assigned children. |
| `tagSize` | `string` | `'md'` | `tagSize` | No | verified | Supported sizes are `md` and `sm`. |
| `limitCount` | `number` | `5` | `limitCount` | No | verified | Maximum ordinary children shown while collapsed. |

### `kyn-tag-skeleton` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `tagSize` | `string` | `'sm'` | `tagSize` | No | verified | Supported sizes are `md` and `sm`. |

### `kyn-tag` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Optional icon before the label. | verified |

### `kyn-tag-group` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Direct `kyn-tag` or `kyn-tag-skeleton` children. | verified |

### `kyn-tag-skeleton` slots

None.

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-tag` | `on-click` | `{ value: string, origEvent: MouseEvent \| KeyboardEvent }` | No / No | Enabled clickable non-filter wrapper click (including dispatched clicks) or `Enter` / `Space` keydown. Pointer clicks can supply a `PointerEvent`. | Individual `kyn-tag` | verified |
| `kyn-tag` | `on-close` | `{ value: string, origEvent: PointerEvent \| KeyboardEvent }` | No / No | Enabled filter button click with truthy `pointerType` or `Enter` / `Space` keydown. A plain programmatic click without pointer type is ignored. | Individual `kyn-tag` | verified |

- **Must** use the mode-specific custom event for application actions. Property assignments emit neither event.

### Properties on multiple elements

| Property | Consumer rule | Status |
| --- | --- | --- |
| `tagSize` | **Must** set nondefault sizes on the group for grouped tags and skeletons. The group overwrites child sizes on slot changes and relevant group updates. Standalone items use their own size. | verified |
| `filter` | **Must** set group removal mode on the group. Even `false` overwrites child settings. Standalone tags use their own flag. Skeletons expose no filter API. | verified |

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Default height | `Tag Size / Height` → `Height/height-XS` | 24px | 24px | 24px | figma |
| Small height | `Tag Size / Height` → `Height/height-XXS` | 20px | 20px | 20px | figma |
| Shipped `tagSize` | No density switch in Tag CSS | `md` 24px / `sm` 20px | `md` 24px / `sm` 20px | `md` 24px / `sm` 20px | verified |

### Layout and spacing

| Target | Measurement or binding | Status |
| --- | --- | --- |
| Default Figma frame | Horizontal `spacer-8`, vertical `spacer-4`, gap `spacer-2`, corners `Radius/radius-XS` | figma |
| Both shipped sizes | 8px horizontal padding, 2px gap, 4px radius, 0.5px solid border, 24px minimum and 161px maximum width by default | verified |
| Medium / small | Vertical padding 4px / 2px. Close button box 16px / 12px. Both use the 16px close asset. | verified |
| Both sizes, design target | Same 12px leading artwork in a 16px frame with 2px inset. Dismiss artwork also stays constant. The shipped button box is separate from artwork. | figma |
| Icon inspection | Leading frame 16px with 2px inset. Close artwork 12px in a 16px frame in the sample. | observed |
| Group | Flex wrap, 4px gap, toggle has 4px additional left margin and matches tag height. | verified |
| Skeleton | Rectangle width 60px, base height 24px for `md` or 20px for `sm`. | verified |

**Must not** set explicit heights or resize artwork to reproduce screenshot measurements. The library owns sizing.

### Typography

| Target | Style | Status |
| --- | --- | --- |
| Figma label | Supporting, `Ui-03-Md (400)`, 12px / 16px | figma |
| All shipped sizes | `--kd-font-family-secondary` (Roboto first), `--kd-font-weight-regular` (400), `--kd-letter-spacing-5` (0.32px) | verified |
| `sm` | `--kd-font-size-utility-3-sm` (0.75rem), `--kd-line-height-utility-3-sm` (1rem) | verified |
| `md` | `--kd-font-size-utility-3-md` (0.75rem), `--kd-line-height-utility-3-md` (1rem) | verified |
| `lg` | `--kd-font-size-utility-3-lg` (0.75rem), `--kd-line-height-utility-3-lg` (1rem) | verified |
| `xlg` | `--kd-font-size-utility-3-xlg` (0.75rem), `--kd-line-height-utility-3-xlg` (1rem) | verified |
| `max` | `--kd-font-size-utility-3-max` (0.75rem), `--kd-line-height-utility-3-max` (1rem) | verified |

### States and tokens

**Must not** hard-code hex values. The icon mapping applies to the close control. A supplied leading icon has no dedicated color assignment in Tag CSS.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Default / Text | `Tag/Text/Default` | `--kd-color-tag-text-default` | Theme dependent | verified |
| Disabled / Text | `Tag/Text/Disabled` | `--kd-color-tag-text-disabled` | Theme dependent | verified |
| Sea / Text | `Tag/Text/Sea` | `--kd-color-tag-text-sea` | Theme dependent | verified |
| AI / Text | `Tag/Text/AI` | `--kd-color-tag-text-ai` | Theme dependent | verified |
| Lilac / Text | `Tag/Text/Lilac` | `--kd-color-tag-text-lilac` | Theme dependent | verified |
| Spruce / Text | `Tag/Text/Spruce` | `--kd-color-tag-text-spruce` | Theme dependent | verified |
| Red / Text | `Tag/Text/Red` | `--kd-color-tag-text-red` | Theme dependent | verified |
| Default / Border | `Tag/Border/Default` | `--kd-color-tag-border-default` | Theme dependent | verified |
| Spruce / Border | `Tag/Border/Spruce` | `--kd-color-tag-border-spruce` | Theme dependent | verified |
| Sea / Border | `Tag/Border/Sea` | `--kd-color-tag-border-sea` | Theme dependent | verified |
| Lilac / Border | `Tag/Border/Lilac` | `--kd-color-tag-border-lilac` | Theme dependent | verified |
| AI / Border | `Tag/Border/AI` | `--kd-color-tag-border-ai` | Theme dependent | verified |
| Disabled / Border | `Tag/Border/Disabled` | `--kd-color-tag-border-disabled` | Theme dependent | verified |
| Red / Border | `Tag/Border/Red` | `--kd-color-tag-border-red` | Theme dependent | verified |
| Default / Close icon | `Tag/Icon/Default` | `--kd-color-tag-icon-default` | Theme dependent | verified |
| Spruce / Close icon | `Tag/Icon/Spruce` | `--kd-color-tag-icon-spruce` | Theme dependent | verified |
| Sea / Close icon | `Tag/Icon/Sea` | `--kd-color-tag-icon-sea` | Theme dependent | verified |
| Lilac / Close icon | `Tag/Icon/Lilac` | `--kd-color-tag-icon-lilac` | Theme dependent | verified |
| AI / Close icon | `Tag/Icon/AI` | `--kd-color-tag-icon-ai` | Theme dependent | verified |
| Disabled / Close icon | `Tag/Icon/Disabled` | `--kd-color-tag-icon-disabled` | Theme dependent | verified |
| Red / Close icon | `Tag/Icon/Red` | `--kd-color-tag-icon-red` | Theme dependent | verified |
| Default / Clickable hover/active and close hover | `Tag/Hover/Default` | `--kd-color-tag-hover-default` | Theme dependent | verified |
| Spruce / Clickable hover/active and close hover | `Tag/Hover/Spruce` | `--kd-color-tag-hover-spruce` | Theme dependent | verified |
| Sea / Clickable hover/active and close hover | `Tag/Hover/Sea` | `--kd-color-tag-hover-sea` | Theme dependent | verified |
| Lilac / Clickable hover/active and close hover | `Tag/Hover/Liliac` | `--kd-color-tag-hover-liliac` | Theme dependent | verified |
| AI / Clickable hover/active and close hover | `Tag/Hover/AI` | `--kd-color-tag-hover-ai` | Theme dependent | verified |
| Red / Close hover/active only | `Tag/Hover/Red` | `--kd-color-tag-hover-red` | Theme dependent | verified |
| Default / Background | `Tag/Background/Default` | `--kd-color-tag-background-default` | Theme dependent | verified |
| Spruce / Background | `Tag/Background/Spruce` | `--kd-color-tag-background-spruce` | Theme dependent | verified |
| Sea / Background | `Tag/Background/Sea` | `--kd-color-tag-background-sea` | Theme dependent | verified |
| Lilac / Background | `Tag/Background/Lilac` | `--kd-color-tag-background-lilac` | Theme dependent | verified |
| AI / Background | `Tag/Background/AI` | `--kd-color-tag-background-ai` | Theme dependent | verified |
| Disabled / Background | `Tag/Background/Disabled` | `--kd-color-tag-background-disabled` | Theme dependent | verified |
| Red / Background | `Tag/Background/Red` | `--kd-color-tag-background-red` | Theme dependent | verified |
| Clickable focus-visible or active | Not documented | `--kd-color-border-variants-focus` | 1px outline, -0.5px offset | verified |
| Close focus-visible or active | Not documented | `--kd-color-border-variants-focus` | 1px outline | verified |
| Red whole-tag hover and pressed fill | State examples in Figma screen 1 | No Red clickable fill selector | Visible fill change in design | gap |

## Library maintainer notes

- **Should** review Red whole-tag hover and active styling separately from the Red close button. The latter already consumes the hover token.
- **Should** review the clickable wrapper's role and disabled focus stop, keyboard scrolling on Space, and activation of the close button by assistive technology without a pointer type.
- **Should** align the overflow condition with the count of nonpersistent tags and test changes to persistence after initial render.
- **Should** correct the skeleton default description and document keyboard payloads. The manifest's pointer-only event descriptions omit the keydown path.
- **Must not** silently rename `Liliac` in the hover path. All three exports and the published CSS use that spelling.

## Acceptance criteria

#### Tag size and color

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Medium or Small Tag | Page density changes | Tag stays at its chosen height of 24px or 20px respectively. | verified |
| Tag with icons | Tag Size changes from Medium to Small | Height decreases from 24px to 20px. Icon artwork, leading frame and label style remain unchanged. | figma |
| A category without an AI label | Its color is reviewed | The AI variant is absent. | figma |
| An unconstrained parent and a long label | `noTruncation` is enabled | The 161px maximum no longer applies. | verified |

#### Tag content and interaction

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Static label with outer spaces | Rendering settles | Trimmed label appears and clicking emits no action. | verified |
| Long label at default width | Content exceeds the available space | A single line ends in an ellipsis and the wrapper title holds the full trimmed label. | verified |
| Enabled clickable tag | User clicks or presses Enter or Space once | The tag emits `on-click` with the label and original event. | verified |
| Both interaction flags enabled | User activates the close button by pointer or keyboard | Only `on-close` fires. The tag remains until the app removes it. | verified |
| Disabled clickable tag | User tabs to it and presses Enter | The wrapper can receive focus but emits no action. | verified |
| Disabled filter | User tries to remove the tag | Native close button is disabled and no removal event fires. | verified |
| Red clickable tag | Pointer hovers over the tag body | Design shows a fill change. The shipped clickable CSS lacks that change. | gap |

#### Tag Group visibility

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Zero or one child with default limit enabled | Group settles | No toggle appears. Any single child remains visible. | verified |
| Six ordinary tags with limiting enabled | User expands and collapses | Five tags and `Show all` become six and `Show less`, then return to five. | verified |
| Five ordinary tags and one persistent tag at limit five | Group collapses | All six remain visible and an unnecessary toggle appears because total count is six. | verified |
| Group with mixed child sizes | Group size changes to `sm` | Assigned tags and skeletons receive `sm`. | verified |

#### Tag loading and error handling

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Standalone skeleton without a size | Loading placeholder renders | Small skeleton appears without a removal control. | verified |
| Tag data fails to load | App exits loading | No Tag error property exists. Error presentation belongs to the host application. | verified |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| TAG-01 | Red clickable hover/pressed fill differs from Figma. | **Must not** patch internal CSS. **Should** use a supported alternative color if the fill change is essential. | gap | Will / library |
| TAG-02 | Clickable semantics and disabled focus behavior need accessibility review. | **Should** use Button for actions requiring native button semantics. **Must not** add a second focus stop. | gap | Library |
| TAG-03 | Persistent children can trigger a redundant toggle. | **Should** keep persistent actions outside limited groups or disable limiting when ordinary items fit. | gap | Library |
| TAG-06 | Close clicks without a pointer type can be ignored. Assistive technology behavior untested. | **Must** test removal with supported assistive technology. **Should** provide a separate accessible filter editor if removal is unavailable. | gap | Library / QA |

## References

- Attached `custom-elements(20261216-205153).json` and Applications `2.124.2` package manifest. Tag family attributes and events match. Attribute spelling follows the manifest. Examples use JavaScript properties.
- [Applications package](https://www.npmjs.com/package/@kyndryl-design-system/shidoka-applications/v/2.124.2), `components/reusable/tag/` entry point, Tag, Tag Group and skeleton modules and source maps, plus `tag-Bl3iUGom.js`. Runtime source takes precedence for event types and skeleton defaults.
- [Foundation package](https://www.npmjs.com/package/@kyndryl-design-system/shidoka-foundation/v/2.8.21), published CSS for typography and color variables.
- [Storybook Tag](https://shidoka-applications.netlify.app/?path=/docs/components-indicators-labels-tag--docs&globals=theme:dark), supplied captures 1–16, especially 13 for interaction precedence and status migration.
- `tag screens.zip`, Figma captures 1–5 for variants and size, 6–10 and 22 for colors, 11–20 for geometry and text, 21 for grouping. `Themes(10).zip` supplies Light, Dark and Wireframe variable paths.
- [GitBook Tag](https://kyndryl.gitbook.io/shidoka-design-system/components/indicators-and-labels/tag), Specs and Guidelines for category colors, sizes and truncation. The changelog describes clickability as automatic and the group description implies automatic limiting. Package defaults and Storybook take precedence for wiring. The group exposes no bulk color property.
- [Figma Tag](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=33824-7433&t=92ciebiMmsjnnQdv-1), supplied frames and Diana's design confirmation on 2026-12-16 for sizing, fixed icons, width constraints and Red state intent.
- Package versions follow the supplied prompt. Verification covers static source inspection, not browser or assistive technology testing.
