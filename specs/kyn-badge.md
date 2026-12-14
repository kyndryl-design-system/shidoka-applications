---
id: kyn-badge
type: component
title: Badge
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/badge"
owner: Diana
last-reviewed: 2026-12-14
links:
  storybook: https://shidoka-applications.netlify.app/?path=/docs/components-indicators-labels-badge--docs
  gitbook: https://kyndryl.gitbook.io/shidoka-design-system/components/indicators-and-labels/badge
  figma: https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?node-id=34109-11382
aliases: [status badge, notification count, priority badge, icon-only badge]
related: []
---

# Badge

## Usage

### Purpose

A Badge gives a status, count or short piece of context for a nearby item without adding an interaction.

### When to use

- **Should** place a Badge beside the item it describes, such as a service name or notification heading.
- **Should** use medium emphasis in tables and lists, light for secondary context and heavy for an isolated urgent status.
- **Should** keep size and emphasis consistent for equivalent statuses across screens. Small suits constrained spaces.
- **Must** choose Badge size independently of density. **Must not** automatically switch to Small in Compact or Dense layouts.

### When not to use

- **Must not** make a Badge clickable, selectable or dismissible. **Should** use a button for actions, a checkbox for selection or a removable tag for dismissal.
- **Should** use inline text for explanations and a notification for messages requiring attention or recovery.

### Content rules

- **Must** convey meaning in words or a count with a clear referent so color is supplementary.
- **Should** use the shortest unambiguous label. **Must not** replace missing data with a success indicator or an invented count.
- **May** use an icon alone when equivalent text is already available in context.

### Composition

- **Must** supply text through the label property. **May** place a single non-interactive custom icon in the default slot.
- **Must** supply an icon or explicitly hide the icon for the Other category to avoid empty icon space.
- **Must not** combine an empty label with a hidden or missing icon.

### Behavior handled by the component

The component applies status styling and single-line overflow handling. It puts the full label in the inner container's title and switches to icon-only presentation after the label becomes empty. A slotted icon replaces the built-in graphic.

**Must not** rebuild or restyle: pill, border, status colors, icon alignment, size or ellipsis.

### Accessibility

The rendered container is a plain `div` with no explicit role, focus stop, keyboard handler or live region. The fallback icon wrapper has `aria-hidden="true"` and an `aria-labelledby` binding. The hidden wrapper cannot be relied on to announce the status.

- **Must** provide visible equivalent text in context for icon-only use pending accessibility review.
- **Must** hide redundant custom graphics from assistive technology and keep them out of the tab order.
- **Must not** rely on color, hover text or the icon title as the only source of meaning.

### Examples

#### Example: Standard labeled status

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/badge';

const badge = document.createElement('kyn-badge');
badge.status = 'warning';
badge.label = 'Expiring soon';
document.body.append(badge);
```

#### Example: Small count without a leading icon

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/badge';

const count = document.createElement('kyn-badge');
count.size = 'sm';
count.status = 'others';
count.label = '0';
count.hideIcon = true;
document.body.append('Unread messages ', count);
```

#### Example: Icon-only status with equivalent visible text

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/badge';

const badge = document.createElement('kyn-badge');
badge.status = 'success';
badge.label = '';
document.body.append(badge, ' Backup completed');
```

#### Example: Custom icon for a category

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/badge';

function createOwnerBadge(decorativeSvg) {
  const badge = document.createElement('kyn-badge');
  badge.status = 'others';
  badge.label = 'Owner';
  decorativeSvg.setAttribute('aria-hidden', 'true');
  decorativeSvg.setAttribute('focusable', 'false');
  badge.append(decorativeSvg);
  return badge;
}
```

### Common mistakes

| Common mistake | Correct usage | Status |
|---|---|---|
| Using `other` from the Figma property | **Must** use `others` for the API. | verified |
| Setting `type="sm"` | **Must** use `size="sm"` for size. | verified |
| Passing `hideIcon="false"` in HTML | **Must** omit the boolean attribute or assign the property `false` in JavaScript. | verified |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/badge';
```

### `kyn-badge` properties

The attached manifest supplies attribute spellings. The published decorators use Lit defaults for reflection. Examples use JavaScript properties to preserve casing.

| Property | Type | Default | Attribute | Reflects | Status | Effect |
|---|---|---|---|---|---|---|
| `label` | `string` | `''` | `label` | No | verified | Visible text and inner title. Empty string enables icon-only layout. |
| `size` | `string` | `md` | `size` | No | verified | `md` standard or `sm` small. |
| `type` | `string` | `medium` | `type` | No | verified | Emphasis: `medium`, `heavy`, `light`. |
| `status` | `string` | `success` | `status` | No | verified | `success`, `critical`, `error`, `warning`, `information`, `others`. All except `others` have a built-in graphic. |
| `noTruncation` | `boolean` | `false` | `noTruncation` | No | verified | Removes the internal width cap. Single-line clipping and ellipsis rules remain. |
| `iconTitle` | `string` | `'Icon title'` | `iconTitle` | No | verified | Binds to `aria-labelledby` on the hidden fallback wrapper. Does not name a custom icon. |
| `hideIcon` | `boolean` | `false` | `hideIcon` | No | verified | Omits the slot and fallback together. |

### `kyn-badge` slots

| Slot | Content | Status |
|---|---|---|
| Default (unnamed) | Optional custom icon. No named slot required. Assigned content replaces the fallback. | verified |

### Events

None.

### Properties on multiple elements

None.

## Visual QA reference

### Density

Design and implementation agree that density leaves Badge size unchanged. Figma uses the dedicated `Badge Size` collection because Foundation's generic `Component Size` modes do not cover the required height range. Only height changes between Default and Small.

| Property | Token | Comfort | Compact | Dense | Status |
|---|---|---|---|---|---|
| `size="md"` height | CSS literal | `24px` | `24px` | `24px` | verified |
| `size="sm"` height | CSS literal | `20px` | `20px` | `20px` | verified |

### Layout and spacing

| Feature | Value or binding | Status |
|---|---|---|
| Figma Badge Size / Default | `Height/height-XS` = `24px` | figma |
| Figma Badge Size / Small | `Height/height-XXS` = `20px` | figma |
| Default and Small design spacing | Horizontal `spacer-8`, vertical and gap `spacer-4` | figma |
| Both runtime sizes | Centered flex row, `4px` vertical and `8px` horizontal padding, `4px` gap | verified |
| Shape | `16px` radius, `0.5px` solid border for `medium` emphasis only | verified |
| Default maximum width | `161px` | verified |
| Built-in icon asset family | `16px` for both sizes. Actual painted bounds not measured. | verified |
| Default and Small icon target | `XS`, `12px` square | figma |
| Inspected Heavy / Critical sample width | `95px` with sample copy | observed |

**Must not** set explicit dimensions from a screenshot. **Must** let the component control height and content width.

### Typography

| Scope | Binding and value | Status |
|---|---|---|
| Default and Small label | `Semantic Roles/Text/Supporting - Ui-03-Md (400)`, `12px` / `16px` | figma |
| Both sizes | `--kd-font-family-secondary` starts with Roboto, `--kd-font-weight-regular` = `400`, `--kd-letter-spacing-5` = `0.32px` | verified |
| Utility 3 across `sm`, `md`, `lg`, `xlg`, `max` | Corresponding `--kd-font-size-utility-3-*` = `0.75rem` and `--kd-line-height-utility-3-*` = `1rem`. Asterisk denotes the breakpoint suffix. | verified |

### States and tokens

The theme exports contain matching paths in Light, Dark and Wireframe. The CSS column records component consumption. Foundation defines separate icon variables, but Badge does not reference them directly.

**Must not** hard-code hex values.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
|---|---|---|---|---|
| Heavy icons | `Badge/Heavy/Icon/Critical`, `Badge/Heavy/Icon/Error`, `Badge/Heavy/Icon/Warning`, `Badge/Heavy/Icon/Success`, `Badge/Heavy/Icon/Information`, `Badge/Heavy/Icon/Others` | No direct Badge binding | None | gap |
| Heavy / Critical / Text | `Badge/Heavy/Text/Critical` | `--kd-color-badge-heavy-text-critical` | None | verified |
| Heavy / Error / Text | `Badge/Heavy/Text/Error` | `--kd-color-badge-heavy-text-error` | None | verified |
| Heavy / Warning / Text | `Badge/Heavy/Text/Warning` | `--kd-color-badge-heavy-text-warning` | None | verified |
| Heavy / Success / Text | `Badge/Heavy/Text/Success` | `--kd-color-badge-heavy-text-success` | None | verified |
| Heavy / Information / Text | `Badge/Heavy/Text/Information` | `--kd-color-badge-heavy-text-information` | None | verified |
| Heavy / Others / Text | `Badge/Heavy/Text/Others` | `--kd-color-badge-heavy-text-others` | None | verified |
| Heavy / Critical / Background | `Badge/Heavy/Background/Critical` | `--kd-color-badge-heavy-background-critical` | None | verified |
| Heavy / Error / Background | `Badge/Heavy/Background/Error` | `--kd-color-badge-heavy-background-error` | None | verified |
| Heavy / Warning / Background | `Badge/Heavy/Background/Warning` | `--kd-color-badge-heavy-background-warning` | None | verified |
| Heavy / Success / Background | `Badge/Heavy/Background/Success` | `--kd-color-badge-heavy-background-success` | None | verified |
| Heavy / Information / Background | `Badge/Heavy/Background/Information` | `--kd-color-badge-heavy-background-information` | None | verified |
| Heavy / Others / Background | `Badge/Heavy/Background/Others` | `--kd-color-badge-heavy-background-others` | None | verified |
| Medium / Critical / Border | `Badge/Medium/Border/Critical` | `--kd-color-badge-medium-border-critical` | None | verified |
| Medium / Error / Border | `Badge/Medium/Border/Error` | `--kd-color-badge-medium-border-error` | None | verified |
| Medium / Warning / Border | `Badge/Medium/Border/Warning` | `--kd-color-badge-medium-border-warning` | None | verified |
| Medium / Success / Border | `Badge/Medium/Border/Success` | `--kd-color-badge-medium-border-success` | None | verified |
| Medium / Information / Border | `Badge/Medium/Border/Information` | `--kd-color-badge-medium-border-information` | None | verified |
| Medium / Others / Border | `Badge/Medium/Border/Others` | `--kd-color-badge-medium-border-others` | None | verified |
| Medium icons | `Badge/Medium/Icon/Critical`, `Badge/Medium/Icon/Error`, `Badge/Medium/Icon/Warning`, `Badge/Medium/Icon/Success`, `Badge/Medium/Icon/Information`, `Badge/Medium/Icon/Others` | No direct Badge binding | None | gap |
| Medium / Critical / Text | `Badge/Medium/Text/Critical` | `--kd-color-badge-medium-text-critical` | None | verified |
| Medium / Error / Text | `Badge/Medium/Text/Error` | `--kd-color-badge-medium-text-error` | None | verified |
| Medium / Warning / Text | `Badge/Medium/Text/Warning` | `--kd-color-badge-medium-text-warning` | None | verified |
| Medium / Success / Text | `Badge/Medium/Text/Success` | `--kd-color-badge-medium-text-success` | None | verified |
| Medium / Information / Text | `Badge/Medium/Text/Information` | `--kd-color-badge-medium-text-information` | None | verified |
| Medium / Others / Text | `Badge/Medium/Text/Others` | `--kd-color-badge-medium-text-others` | None | verified |
| Medium / Critical / Background | `Badge/Medium/Background/Critical` | `--kd-color-badge-medium-background-critical` | None | verified |
| Medium / Error / Background | `Badge/Medium/Background/Error` | `--kd-color-badge-medium-background-error` | None | verified |
| Medium / Warning / Background | `Badge/Medium/Background/Warning` | `--kd-color-badge-medium-background-warning` | None | verified |
| Medium / Success / Background | `Badge/Medium/Background/Success` | `--kd-color-badge-medium-background-success` | None | verified |
| Medium / Information / Background | `Badge/Medium/Background/Information` | `--kd-color-badge-medium-background-information` | None | verified |
| Medium / Others / Background | `Badge/Medium/Background/Others` | `--kd-color-badge-medium-background-others` | None | verified |
| Light icons | `Badge/Light/Icon/Critical`, `Badge/Light/Icon/Error`, `Badge/Light/Icon/Warning`, `Badge/Light/Icon/Success`, `Badge/Light/Icon/Information`, `Badge/Light/Icon/Others` | No direct Badge binding | None | gap |
| Light / Critical / Text | `Badge/Light/Text/Critical` | `--kd-color-badge-light-text-critical` | None | verified |
| Light / Error / Text | `Badge/Light/Text/Error` | `--kd-color-badge-light-text-error` | None | verified |
| Light / Warning / Text | `Badge/Light/Text/Warning` | `--kd-color-badge-light-text-warning` | None | verified |
| Light / Success / Text | `Badge/Light/Text/Success` | `--kd-color-badge-light-text-success` | None | verified |
| Light / Information / Text | `Badge/Light/Text/Information` | `--kd-color-badge-light-text-information` | None | verified |
| Light / Others / Text | `Badge/Light/Text/Others` | `--kd-color-badge-light-text-others` | None | verified |
| Light / Critical / Background | `Badge/Light/Background/Critical` | `--kd-color-badge-light-background-critical` | None | verified |
| Light / Error / Background | `Badge/Light/Background/Error` | `--kd-color-badge-light-background-error` | None | verified |
| Light / Warning / Background | `Badge/Light/Background/Warning` | `--kd-color-badge-light-background-warning` | None | verified |
| Light / Success / Background | `Badge/Light/Background/Success` | `--kd-color-badge-light-background-success` | None | verified |
| Light / Information / Background | `Badge/Light/Background/Information` | `--kd-color-badge-light-background-information` | None | verified |
| Light / Others / Background | `Badge/Light/Background/Others` | `--kd-color-badge-light-background-others` | None | verified |

## Library maintainer notes

- **Should** reconcile the manifest's screen-reader description with the hidden fallback wrapper and test icon-only output with assistive technology.
- **Should** confirm whether icon colors intentionally inherit.
- **Must** verify the rendered icon box in both sizes against the `12px` square target. If it differs, **must** correct sizing in the library and retest both sizes.
- **Should** check small-size content alignment with and without the medium border before changing shared padding.

## Acceptance criteria

#### Badge sizing

| Given | When | Expected result | Status |
|---|---|---|---|
| The same Badge content and emphasis | Default changes to Small | Height changes from `24px` to `20px`. The icon remains `12px` square. Typography, padding, gap and radius stay unchanged. | figma |
| A fixed Badge size | Layout density changes between Comfort, Compact and Dense | Height and internal styling stay unchanged. | figma |

#### Badge content and composition

| Given | When | Expected result | Status |
|---|---|---|---|
| A labeled Badge with defaults | Rendering settles | A standard-size medium-emphasis success Badge shows a checkmark and the label. | verified |
| A count of `0` or `1` | The number is passed as a string | The digit remains visible. | verified |
| A built-in warning icon | The label changes from text to `''` and back | After each update settles, the label disappears then returns. The icon remains. | verified |
| `status="others"` | No custom content is assigned | No built-in graphic appears. | verified |
| A slotted icon | `hideIcon` changes from `false` to `true` | The custom graphic disappears and the label remains. | verified |
| A long label in ample parent space | `noTruncation` changes from `false` to `true` | The internal `161px` cap is removed and the label can expand on one line. | verified |

#### Badge accessibility and host states

| Given | When | Expected result | Status |
|---|---|---|---|
| A Badge between two controls with no focusable children | A keyboard user tabs forward or backward | Focus moves between controls without stopping on the Badge. | verified |
| A built-in icon without a label | The fallback wrapper is inspected | The wrapper remains hidden from assistive technology. Independent announcement is unverified. | verified |
| A host is disabled, loading or unable to fetch data | The integration is reviewed | No Badge-specific disabled or loading API is used. The host handles unavailable data. | verified |
| A confirmed error status | A labeled `error` Badge renders | The error graphic and supplied text appear. No automatic alert role is attached. | verified |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
|---|---|---|---|---|
| B01 | Standalone icon-only accessible naming is unresolved. GitBook calls the label required but also documents icon-only use. | **Must** retain a visible label or equivalent visible text nearby. **Must not** depend on `iconTitle` alone. | gap | Design and library review |
| B02 | Both sizes require a `12px` icon box. The package imports `16px` assets. Rendered dimensions remain unverified. | **Must** use the shipped component without app-level sizing overrides. | gap | Library review |
| B03 | No direct binding to the dedicated icon color tokens was found. Intended inheritance is unconfirmed. | **Must** preserve shipped colors without custom icon recoloring. | gap | Library review |

## References

- Diana, design confirmation for both icon sizes, height-only variation and density independence.
- `custom-elements(8).json`, declaration `Badge` in `src/components/reusable/badge/badge.ts` and [Applications 2.124.2](https://www.npmjs.com/package/@kyndryl-design-system/shidoka-applications/v/2.124.2), `components/reusable/badge/badge.js` and its source map for API, rendering and styles.
- [Foundation 2.8.21](https://www.npmjs.com/package/@kyndryl-design-system/shidoka-foundation/v/2.8.21), `css/root.css` for token definitions. `Themes(3).zip` for Light, Dark and Wireframe paths.
- [Storybook Badge](https://shidoka-applications.netlify.app/?path=/docs/components-indicators-labels-badge--docs) story index and supplied Storybook captures for import, custom icon and icon-only examples.
- [GitBook Badge](https://kyndryl.gitbook.io/shidoka-design-system/components/indicators-and-labels/badge) for usage, emphasis and label guidance.
- [Figma Badge](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?node-id=34109-11382), inspected through `badge screens.zip` for variant controls, spacing, typography and size aliases. Figma's `Other` property corresponds to the manifest's `others`.
