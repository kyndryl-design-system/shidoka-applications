---
id: kyn-link
type: component
title: Link
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/link"
owner: Diana
last-reviewed: 2026-12-15
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-navigation-link--docs&globals=theme:dark"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/navigation/link"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=19896-17102&t=92ciebiMmsjnnQdv-1"
aliases: [hyperlink, inline link, standalone link, link with icon, AI link]
related: []
---

# Link

## Usage

### Purpose

`kyn-link` navigates to a page, external resource or section within a page.

### When to use

- **Must** provide a real destination, including a matching target for a fragment.
- **Should** use inline links within prose and standalone links for separate destinations.
- **Should** use `primary` for emphasis and `secondary` for routine navigation.
- **Must** reserve `ai` for navigation associated with AI-generated content.
- **Must** use the dedicated Figma `Link Size` collection independently of Density and Component Size.
- **Must not** combine AI with Secondary in inline or standalone links.
- **Should** match surrounding text. Large is the design baseline for general reading, Medium suits compact tables and cards, and Small suits constrained metadata where text remains readable.
- **Should** keep one size per content group unless the type hierarchy requires a change.

### When not to use

- **Must** use a button for commands such as saving, retrying or opening a dialog.
- **Should** use plain text for a label with no destination.

### Content rules

- **Must** name the destination in concise visible text. Generic labels such as `"Click here"` or `"Read more"` obscure the destination.
- **Should** reuse the same label for the same destination and avoid redundant links, raw URLs and whole linked sentences.

### Composition

- **Must** put visible text in the unnamed slot and keep nested interactive controls outside the link.
- **Must** use `standalone` with the `icon` slot and size the supplied icon explicitly to match the text (`lg` = `16px`, `md` = `14px`, `sm` = `12px`).
- **Should** allow wrapping unless the containing layout limits width and requires a single line.

### Behavior handled by the component

The internal anchor handles navigation. Enabled inline text is underlined. Standalone text gains an underline on hover. The component handles icon order and hover motion, wrapping, optional truncation and disabled click prevention.

**Must not rebuild or restyle:** anchor, underline, focus outline, state colors, icon movement or ellipsis.

### Accessibility

The component renders a native `<a>` with `href` and `aria-disabled` bound to the disabled state. The implementation leaves the anchor in native keyboard navigation and supplies no custom key handler.

- **Must** preserve native `Tab`, `Shift+Tab` and `Enter` behavior and the visible focus indicator.
- **Must** keep the complete destination name in the text slot even when visually truncated. A generated `title` is conditional and cannot replace the label.
- **Should** hide decorative icons from assistive technology to avoid repeating the name.

### Examples

#### Example: Inline navigation with inherited size

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/link';

document.body.insertAdjacentHTML('beforeend',
  '<p>Review the <kyn-link href="/policies">access policies</kyn-link> before continuing.</p>');
```

#### Example: Standalone Medium link with a decorative icon

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/link';

document.body.insertAdjacentHTML('beforeend', `
  <kyn-link standalone size="md" href="/reports">Service reports<svg
    slot="icon" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor"/>
  </svg></kyn-link>`);
```

#### Example: Observe activation without duplicating navigation

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/link';

const link = document.createElement('kyn-link');
link.href = '/insights';
link.kind = 'ai';
link.standalone = true;
link.textContent = 'AI-generated insights';
link.addEventListener('on-click', event => console.log(event.detail.href));
document.body.append(link);
```

#### Example: Truncate a label in a constrained parent

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/link';

document.body.insertAdjacentHTML('beforeend', `
  <div style="display:grid;grid-template-columns:minmax(0,1fr);max-width:14ch">
    <kyn-link standalone truncate href="/history">Service availability history</kyn-link>
  </div>`);
```

### Common mistakes

| Common mistake | Correct usage | Status |
| --- | --- | --- |
| Assuming omission forces `16px` | **Must** set `size="lg"` when Large is required. | verified |
| Passing `disabled="false"` | **Must** omit a false Boolean attribute or set the property to `false`. | verified |
| Navigating again from `on-click` | **Should** let the anchor handle ordinary navigation once. | verified |
| Passing `secondary-ai` | **Must** use `kind="ai"` for AI navigation. | verified |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/link';
```

### `kyn-link` properties

The attached manifest supplies attribute spelling. Applications `2.124.2` supplies enum literals, initialization and reflection.

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `href` | `string` | `''` | `href` | `false` | verified | Destination URL. Empty falls back to `javascript:void(0)`. |
| `target` | `"_self" / "_blank" / "_parent" / "_top"` | `"_self"` | `target` | `false` | verified | Browsing context. |
| `kind` | `"primary" / "secondary" / "ai"` | `"primary"` | `kind` | `false` | verified | Emphasized, standard or AI-connected navigation. |
| `size` | `"lg" / "md" / "sm" / undefined` | no default (`undefined`) | `size` | `false` | verified | Sets text size only. Omission inherits context size. |
| `rel` | `string` | `''` | `rel` | `false` | verified | Relationship passed to the anchor. |
| `disabled` | `boolean` | `false` | `disabled` | `true` | verified | Prevents default click and suppresses `on-click`. |
| `standalone` | `boolean` | `false` | `standalone` | `false` | verified | Removes resting underline for a separate link. |
| `iconLeft` | `boolean` | `false` | `iconLeft` | `false` | verified | Moves the trailing icon to the leading side. |
| `linkFontWeight` | `"lighter" / "default"` | `'default'` | `linkFontWeight` | `false` | verified | Selects regular or medium weight, respectively. |
| `animationInactive` | `boolean` | `false` | `animationInactive` | `false` | verified | Stops icon movement on hover. |
| `truncate` | `boolean` | `false` | `truncate` | `true` | verified | Uses an ellipsis for constrained text instead of wrapping. |

### `kyn-link` slots

| Slot | Content | Status |
| --- | --- | --- |
| unnamed | Visible destination text. Plain text supports automatic title generation with `truncate` when no elements occupy the default slot. | verified |
| `icon` | Consumer-sized icon, trailing by default. | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-link` | `on-click` | `{ origEvent: PointerEvent, href: string }` per manifest. Runtime forwards the original click unchanged. | `false` / `false` | Enabled internal anchor click, including keyboard activation or a programmatic anchor click. Property changes alone emit nothing. | Directly on `kyn-link` | verified |

### Properties on multiple elements

None.

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Link density switch | None in Link API | No switch | No switch | No switch | verified |
| `Link Size` mode | Independent of Density and Component Size | Link Size | Link Size | Link Size | figma |

**Must not** derive Link Size from Density or Component Size. **Should** compare the same explicit size across layouts with surrounding typography held constant.

### Layout and spacing

| Feature | Reference | Status |
| --- | --- | --- |
| Label and icon | Center aligned, `--kd-spacing-4` gap | verified |
| Figma gap | `spacer-4` (`4px`) | figma |
| Focus simulation | Horizontal padding represents the outline only. Focus must preserve layout dimensions. | figma |
| Focused sample | `Radius/radius-XXS` (`2px`) | figma |
| Rest / focus sample | `31px` / `35px` wide, both `24px` high. Focus shows `2px` horizontal padding. | observed |
| Anchor | `1px` radius, `1px` outline with `2px` offset. Focus changes outline color. | verified |
| Icon hover | Moves `4px` outward unless `animationInactive` is true. | verified |

**Must not** set explicit link dimensions from samples. **Must** allow content to determine dimensions within the parent constraint.

### Typography

| Link Size mode | Font size | Line height | Letter spacing | Status |
| --- | --- | --- | --- | --- |
| Large | `Font/font-S` (`16px`) | `spacer-24` (`24px`) | `0.16px` | figma |
| Medium | `Font/font-XS` (`14px`) | `spacer-18` (`18px`) | `0.32px` | figma |
| Small | `Font/font-XXS` (`12px`) | `spacer-16` (`16px`) | `0.32px` | figma |

| Runtime size | Foundation family of size / line-height tokens at `sm` breakpoint | Tracking | Consumer icon | Status |
| --- | --- | --- | --- | --- |
| `lg` | `body-2`, `1rem` / `1.5rem` | `--kd-letter-spacing-4` | `16px` | verified |
| `md` | `utility-2`, `0.875rem` / `1.125rem` | `--kd-letter-spacing-5` | `14px` | verified |
| `sm` | `utility-3`, `0.75rem` / `1rem` | `--kd-letter-spacing-5` | `12px` | verified |
| Omitted | Context size and line height | Context | No automatic resizing | verified |

Explicit sizes use `--kd-font-family-secondary` (Roboto first). Default weight uses `--kd-font-weight-medium` (`500`), and `lighter` uses `--kd-font-weight-regular` (`400`).

### States and tokens

**Must** check Light and Dark independently. **Must not** hard-code hex values. Figma rows describe design bindings. Runtime rows describe compiled styles independently.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Primary rest and focus | `Text/Link/Level/Default` | — | — | figma |
| Primary rest and focus | — | `--kd-color-text-link-level-default` | — | verified |
| Secondary rest and focus | `Text/Level/Primary` | — | — | figma |
| Secondary rest and focus | — | `--kd-color-text-level-primary` | — | verified |
| Standard hover | `Text/Link/Level/Hover` | — | — | figma |
| Standard hover | — | `--kd-color-text-link-level-hover` | — | verified |
| Standard pressed | `Text/Link/Level/Pressed` | — | — | figma |
| Standard pressed | — | `--kd-color-text-link-level-pressed` | — | verified |
| Standard disabled | `Text/Link/Level/Disabled` | — | — | figma |
| Standard disabled | — | `--kd-color-text-link-level-disabled` | — | verified |
| Standard focus outline | `Border/Variants/Focus` | — | — | figma |
| Standard focus outline | — | `--kd-color-border-variants-focus` | — | verified |
| AI Default | `Background/Link/AI/Default` | — | — | figma |
| AI Default | — | `--kd-color-background-link-ai-default` | — | verified |
| AI Hover | `Background/Link/AI/Hover` | — | — | figma |
| AI Hover | — | `--kd-color-background-link-ai-hover` | — | verified |
| AI Pressed | `Background/Link/AI/Pressed` | — | — | figma |
| AI Pressed | — | `--kd-color-background-link-ai-pressed` | — | verified |
| AI Disabled | `Background/Link/AI/Disabled` | — | — | figma |
| AI Disabled | — | `--kd-color-background-link-ai-disabled` | — | verified |
| AI focused text | `Background/Link/AI/Focused` | — | — | figma |
| AI focused text | — | `--kd-color-background-link-ai-default` | — | verified |
| AI focus outline | `Border/Variants/Focus` | — | — | figma |
| AI focus outline | — | `--kd-color-border-button-ai-state-focused` | — | verified |

## Library maintainer notes

- **Should** reconcile the AI focus border and text tokens with design and review the focused radius without introducing layout movement.
- **Should** reconcile GitBook's standalone focus underline guidance with the hover-only underline rule.
- **Should** clarify in GitBook that Large is a design recommendation and omitted size inherits context.

## Acceptance criteria

#### Link navigation and accessibility

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| One enabled link with visible text | A keyboard user tabs to the link and presses `Enter` | Focus is visible, the accessible name includes the label and navigation occurs once. | verified |
| A directly registered listener | An enabled anchor is clicked | One `on-click` carries the original click and configured URL. | verified |
| A disabled link | Activation is attempted by pointer or `Enter` | The anchor exposes `aria-disabled="true"`, no navigation occurs and no `on-click` is emitted. | verified |
| A mounted link | Only the destination changes | No `on-click` is emitted. | verified |

#### Link design checks

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Explicit Link Size | Density or Component Size changes in isolation | Link typography remains unchanged. | figma |
| A focused link | Focus moves away | Surrounding content stays in place. | figma |
| AI enabled | Inline or standalone presentation is selected | Only the AI treatment is supported. Secondary is excluded. | figma |

#### Link presentation

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Enabled inline and standalone links | At rest and on hover | Inline stays underlined. Standalone gains an underline on hover. | verified |
| A standalone `md` link with a `14px` icon | `iconLeft` changes to `true` | The same icon appears before the text without resizing. | verified |
| Long plain text in a constrained parent | `truncate` changes from `false` to `true` | Wrapping gives way to single-line ellipsis on overflow. The full text remains in the slot. | verified |
| A link without `size` | Parent font size changes | The text follows the parent size. | verified |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| L2 | AI focus uses different text and outline tokens in code. | **Must** retain shipped focus styles without overrides. | gap | Design and library |
| L3 | Figma focused radius differs from code. The Figma outline simulation does not establish an anchor radius requirement. | **Must not** add padding or change border radius on focus. | gap | Design and library |
| L4 | GitBook describes an underline on focus. Code adds it only on hover for standalone links. | **Must** preserve the native component outline and leave underline behavior to Link. | gap | Library |

## References

- Diana, 2026-12-15 — AI Secondary retired from the design target, focus padding is illustrative, and Link Size is independent.
- [Applications 2.124.2](https://registry.npmjs.org/@kyndryl-design-system/shidoka-applications/-/shidoka-applications-2.124.2.tgz) — `components/reusable/link/`, including `index.js`, `defs.js` and `link.js`. Attached `custom-elements(20261215-163251).json`, declaration `Link`.
- [Foundation 2.8.21](https://registry.npmjs.org/@kyndryl-design-system/shidoka-foundation/-/shidoka-foundation-2.8.21.tgz) — CSS typography variables.
- [Storybook Link](https://shidoka-applications.netlify.app/?path=/docs/components-navigation-link--docs&globals=theme:dark) — supplied `storybook_link_1–10` screenshots for import, controls and examples.
- [GitBook Link](https://kyndryl.gitbook.io/shidoka-design-system/components/navigation/link) — Guidelines, Specs and change log.
- [Figma Link](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=19896-17102&t=92ciebiMmsjnnQdv-1) — supplied `Figma_link_1–21` screenshots, `Size.zip` and `Themes(6).zip`. Screens 5–8 document sizing and layout. Screens 9–21 show state bindings.

