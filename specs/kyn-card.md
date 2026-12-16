---
id: kyn-card
type: component
title: Card
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/card"
owner: Diana
last-reviewed: 2026-12-16
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-layout-structure-card--docs&args=compact:!true;type:clickable&globals=theme:dark"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/layout-and-structure/card"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=49182-5263&t=92ciebiMmsjnnQdv-1"
aliases: [Blank card, Static card, Interactive card, Selectable card, AI-connected card]
related: []
---

# Card

## Usage

### Purpose

A Card groups a short summary of one item with its relevant actions or selection control.

### When to use

- **Should** use a static Card for independent links, buttons or menus.
- **May** use an interactive Card for one destination shared by the entire surface.
- **May** use selectable Cards when choosing items affects a later action.
- **Should** reserve AI-connected presentation for AI-related content.
- **May** choose Elevated or Outline according to product context. The Blank Card preview does not prescribe a product default.
- **Must** reserve Unread for notification items built on Card. **Must not** infer unread status from the AI notification layout.

### When not to use

- **Should** use a detail page for extended workflows and a data table for row-by-row comparisons.
- **Should** use a Widget for a draggable dashboard module.

### Content rules

- **Should** lead with a concise item name and keep supporting information short enough to scan.
- **Should** limit a Card to one or two columns in a Shidoka 12-column layout per GitBook. The parent owns placement.
- **Must not** use persistent selection to indicate a previous visit or temporary emphasis.

### Composition

- **Must** place content directly in the default slot and keep independent actions on static surfaces.
- **Must not** combine selection with navigation, menus, radios or additional actions. A separate action outside the selectable surface avoids competing activation.
- **Must** use only a direct checkbox child for the optional selection control. Card owns selection. The app owns collection limits and persistence.
- **Should** use the notification layout for AI system notices. **Must not** infer message authorship from the interaction layout while guidance conflicts.

### Behavior handled by the component

The selectable branch takes priority over navigation. For non-selectable Cards, the two special layouts bypass default link handling. Card synchronizes the assigned checkbox after selection changes.

**Must not rebuild or restyle:** wrapper, focus treatment, selection handling, checkbox positioning, AI gradients, elevation or density padding.

### Accessibility

| Card path | Component output and keyboard handling | Status |
| --- | --- | --- |
| Static default | Plain wrapper without a Card tab stop | verified |
| Default clickable with URL, no selection | Native anchor and browser keyboard behavior | verified |
| Default clickable without URL, no selection | `role="link"`, `tabindex="0"`, `Enter` or `Space` dispatches activation | verified |
| Selectable without checkbox | `role="checkbox"`, `aria-checked`, `tabindex="0"`. Direct wrapper `Enter` or `Space` toggles | verified |
| Selectable with assigned checkbox | `role="group"`, no wrapper tab stop or checked ARIA. Checkbox handles keyboard input | verified |
| Non-selectable notification or interaction | Plain wrapper without Card keyboard activation | verified |

- **Must** provide descriptive visible link or selection text and a meaningful label for every child control.
- **Must** keep keyboard focus visible and avoid adding a second tab stop to the host.

### Examples

#### Example: Static summary with an independent link

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/card';

document.body.insertAdjacentHTML('beforeend',
  '<kyn-card><h2>Storage</h2><a href="/storage">View storage</a></kyn-card>');
```

#### Example: Whole-card destination with AI presentation

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/card';

const card = document.createElement('kyn-card');
card.type = 'clickable';
card.href = '/insights';
card.aiConnected = true;
card.textContent = 'View AI insights';
document.body.append(card);
```

#### Example: App-routed link without a URL attribute

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/card';

const card = document.createElement('kyn-card');
card.type = 'clickable';
card.textContent = 'View storage';
card.addEventListener('on-card-click', () => location.assign('/storage'));
document.body.append(card);
```

#### Example: Selection with a labeled checkbox

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/card';
import '@kyndryl-design-system/shidoka-applications/components/reusable/checkbox';

const chosen = new Set();
const card = document.createElement('kyn-card');
card.type = 'clickable';
card.selectable = true;
card.selected = chosen.has('compute');
card.innerHTML = '<span>Compute</span><kyn-checkbox slot="selection-control">Select compute</kyn-checkbox>';
card.addEventListener('on-select', ({ detail }) => {
  if (detail.selected) chosen.add('compute');
  else chosen.delete('compute');
});
document.body.append(card);
```

#### Example: AI system notification

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/card';

const notice = document.createElement('kyn-card');
notice.aiConnected = true;
notice.variant = 'notification';
notice.textContent = 'AI summary is ready.';
document.body.append(notice);
```

### Common mistakes

| Common mistake | Correct usage | Status |
| --- | --- | --- |
| Using GitBook labels as type values | **Must** use `normal` for static or `clickable` for interactive | verified |
| Applying selection to a normal Card | **Must** combine `type="clickable"` with `selectable` | verified |
| Passing `compact="false"` | **Must** omit a false Boolean attribute or set the JS property to `false` | verified |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/card';
```

### `kyn-card` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `type` | `CardType` | `'normal'` | `type` | `false` | verified | `normal`, `clickable`. Selection requires `clickable` |
| `href` | `string` | `''` | `href` | `false` | verified | Nonempty destination enables anchor on default non-selectable clickable Card |
| `rel` | `string` | `''` | `rel` | `false` | verified | Anchor relationship. Blank with `_blank` resolves to `noopener noreferrer` |
| `target` | `CardTarget` | `'_self'` | `target` | `false` | verified | `_self`, `_blank`, `_parent`, `_top` |
| `hideBorder` | `boolean` | `false` | `hideBorder` | `false` | verified | Suppresses standard border. Normal wrapper gains level 1 elevation |
| `selectable` | `boolean` | `false` | `selectable` | `false` | verified | Enables selection on clickable Card |
| `selected` | `boolean` | `false` | `selected` | `false` | verified | Persistent selection and source for checkbox synchronization |
| `aiConnected` | `boolean` | `false` | `aiConnected` | `false` | verified | Enables AI styling independently of layout |
| `highlight` | `boolean` | `false` | `highlight` | `false` | verified | Visual emphasis independent of selection |
| `compact` | `boolean` | `false` | `compact` | `false` | verified | Reduces padding by wrapper type. No three-mode switch |
| `variant` | `CardVariant` | `'default'` | `variant` | `true` | verified | `default`, `notification`, `interaction`. Last two use icon/content layout. Legacy host class `info-card` changes default to notification on connection |

### `kyn-card` slots

| Slot | Content | Status |
| --- | --- | --- |
| Unnamed | Body content for every layout | verified |
| `leftIcon` | Leading icon in `notification` and `interaction` per compiled render | verified |
| `inlineConfirm` | Trailing confirmation area in both non-default layouts | verified |
| `selection-control` | Direct `kyn-checkbox` on selectable clickable surface only | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-card` | `on-select` | `{ selected: boolean }` | Yes/yes | Changed selection through body click, direct keyboard toggle or checkbox event. Direct property writes do not emit | Card, once per change | verified |
| `kyn-card` | `on-card-click` | `{ origEvent: Event }` including keyboard events | Yes/yes | Default non-selectable clickable activation, including dispatched clicks. Cancelable to prevent original default action. Property writes do not emit | Card for activation only | verified |
| `kyn-checkbox` | `on-checkbox-change` | `{ checked, value, origEvent }` | Yes/yes | Input change, not a direct property write | Card slot handles internally. **Must** consume `on-select` for selection | verified |
| `kyn-card` | `on-confirm` | Original descendant detail unchanged | Yes/yes | Re-dispatches descendant event reaching host, including synthetic events. Cancelable. No property trigger | Card with `event.target === event.currentTarget` to avoid processing original too | verified |

### Properties on multiple elements

| Owner | Relationship | Status |
| --- | --- | --- |
| `kyn-card` | **Must** set `selected` on Card. Card writes child `checked` after slot assignment and selection changes | verified |

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Wrapper padding on all sides, every type and variant, standard and AI-connected | `density-M` | `16px` | `8px` | `4px` | figma |
| Selection checkbox block-start and inline-end insets, standard and AI-connected | `density-M` | `16px` | `8px` | `4px` | figma |
| Both presentations, three-mode runtime control | No public mode selector | No explicit mode | No explicit mode | No explicit mode | gap |

| Shipped wrapper, AI on or off | `compact=false` | `compact=true` | Status |
| --- | --- | --- | --- |
| Normal padding | `16px` | `8px` | verified |
| Clickable including selectable padding | `16px` | `4px` | verified |
| Checkbox block-start and inline-end inset | `--kd-spacing-16` | `--kd-spacing-4` | verified |

### Layout and spacing

| Part | Reference | Status |
| --- | --- | --- |
| Host | Shipped `inline-block` width `264px`. Wrapper fills host | verified |
| Wrapper | CSS part `card-wrapper`, radius `8px` | verified |
| Design corners | `Radius/radius-M`, `8px` | figma |
| Sample frame | `244px` by `256px`. **Must not** fix dimensions to sample. Content and parent determine height | observed |
| Non-default layouts | Centered flex row, `--kd-spacing-12` gap. Content column gap `--kd-spacing-4` | verified |

### Typography

| Scope | Reference | Status |
| --- | --- | --- |
| Default slot | No general title or body scale applied by Card | verified |
| AI hover | Hover text variables declared on normal wrapper while slotted hover rules target clickable wrapper. Effective clickable text colors unconfirmed | gap |

### States and tokens

The CSS column records compiled references. Figma names in the AI table are lookup candidates from Themes, independent of actual AI Library bindings. **Must not** hard-code hex values.

#### Standard Card states

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Surface | `Background/Container/Secondary` | `--kd-color-background-container-secondary` | - | verified |
| Outline | `Border/Container/Default` | `--kd-color-border-container-default` | - | verified |
| Clickable hover | `Border/Container/Hover` | `--kd-color-border-container-hover` | - | verified |
| Clickable focus | `Border/Container/Focused` | `--kd-color-border-container-focused` | - | verified |
| Pressed | `Border/Container/Pressed` | `--kd-color-border-container-pressed` | - | verified |
| Selected, non-AI | `Border/Container/Selected` | `--kd-color-border-container-selected` | - | verified |
| Highlight fill | `Background/Highlight/FIll` | `--kd-color-background-highlight-fill` | - | verified |
| Highlight stroke | `Background/Highlight/Border` | `--kd-color-background-highlight-border` | - | verified |

| Standard presentation | Treatment | Status |
| --- | --- | --- |
| Elevated and Outline | Product teams choose either presentation. Figma starts with Elevated, level 1 | figma |
| Storybook Blank Card | Elevated preview with `hideBorder=true` | observed |
| Normal API default | Border present, `--kd-elevation-level-0` referenced. Normal `hideBorder` removes border and applies `--kd-elevation-level-1` | verified |
| Clickable | Hover level 3, focus and pressed level 1. Selected border `2px`, hover and pressed colors change without changing selection | verified |
| Unread, notification items only | `Temporary/Background/Unread`, `Temporary/Border/Unread` | figma |
| Disabled, required Card state | `Background/UI/Default/Disabled` | figma |

#### AI-connected Card implementation and theme lookup

| Element/state | Figma variable candidate | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Resting fill and notification overlay | `Background/UI/Hollow/Default` | `--kd-color-background-ui-hollow-default` | - | verified |
| Normal stroke | `Border/Variants/Light` | `--kd-color-border-variants-light` | - | verified |
| Clickable resting stroke | `Border/Level/Secondary` | `--kd-color-border-level-secondary` | - | verified |
| Clickable hover fill | `Background/Button/Primary/AI/Hover` | `--kd-color-background-button-primary-ai-hover` | - | verified |
| Hover, notification and clickable highlight gradient top fallback | `Border/Ai/Default Gradient Start` | `--kd-color-border-ai-default-gradient-start` | - | verified |
| Gradient bottom fallback | `Border/Ai/Default Gradient End` | `--kd-color-border-ai-default-gradient-end` | - | verified |
| Clickable focus outline | `Border/Variants/Focus` | `--kd-color-border-variants-focus` | - | verified |
| Pressed and highlight fill | `Background/Container/Ai/Default` | `--kd-color-background-container-ai-default` | - | verified |
| Normal highlight stroke reference | No matching path confirmed | `--kd-color-border-button-ai-state-highlight` | - | verified |
| Clickable highlight shadow color | `Utility/Elevation/AI/L3` | `--kd-color-utility-elevation-ai-l3` | - | verified |
| Interaction fill | No matching path confirmed | `--kd-color-opacity-ai-warm-red-15` | - | verified |
| Interaction stroke | `Border/Variants/Ai` | `--kd-color-border-variants-ai` | - | verified |
| Normal hover title variable | `Text/Title/Ai Secondary` | `--kd-color-text-title-ai-secondary` | - | verified |
| Normal hover supporting text variables and normal highlight text | `Text/Level/Primary` | `--kd-color-text-level-primary` | - | verified |
| Non-default leading icon wrapper | `Icon/AI Spruce` | `--kd-color-icon-ai-spruce` | - | verified |

| AI effect | Implementation | Status |
| --- | --- | --- |
| Resting clickable | `--kd-elevation-level-1` | verified |
| Gradient | `--kd-gradient-border-ai-default` with top-to-bottom fallback using both gradient stops. Clickable hover reveals a `1px` ring. Clickable highlight keeps it visible | verified |
| Notification | Hollow overlay over `--kd-surface-backdrop` with hollow fallback and gradient border | verified |
| Focus | `2px` outline with `-2px` offset | verified |
| Pressed | `--kd-elevation-level-4-ai` resolves to `0px 12px 16px` with `--kd-color-utility-elevation-ai-l4` in Foundation | verified |
| Clickable highlight | `0 2px 12px 0` with AI L3 color, transparent base border | verified |
| Selected | Non-AI selected border selector excludes AI. Separate AI selected treatment unconfirmed | gap |

## Library maintainer notes

- **Must** bind wrapper padding on all sides for every Card type and variant and both selection checkbox insets to `density-M` across Comfort, Compact and Dense. **Must** preserve AI state styling. **Should** verify internal icon and content gaps separately.
- **Must** implement Disabled as a Card state using `Background/UI/Default/Disabled`. Engineering owns the API, focus handling and semantics. Disabled Cards must prevent surface activation and selection.
- **Must** preserve `Temporary/Background/Unread` and `Temporary/Border/Unread` for unread notification items using a Card base. The notification pattern owns read status. A generic Card unread property is not required.
- **Should** check AI hover variable scope, AI selection and the unresolved normal highlight border in both themes. Foundation CSS lacks declarations for `--kd-color-border-button-ai-state-highlight` and `--kd-elevation-level-0`. Gradient and backdrop references have explicit fallbacks.
- **Should** reconcile the manifest's pointer-only activation description with keyboard dispatch and document forwarded confirmations. **Should** clarify interaction authorship and notification padding. Compiled wrappers share padding by type.

## Acceptance criteria

#### Card content and lifecycle

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Empty default slot | Card renders | No placeholder or action is generated | verified |
| One static Card with a link | User tabs | Link receives focus without a Card tab stop | verified |
| Loading, error or unavailable item | App supplies explanatory text on a normal Card without actions | Message is visible without Card activation | verified |

#### Card activation and selection

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Default clickable link | Listener cancels Card activation | Original navigation is prevented | verified |
| Default clickable without URL | Focused user presses `Enter` or `Space` once | One activation carries the keyboard event | verified |
| Selectable surface without checkbox | User presses `Space` once | Checked state changes and one selection event fires | verified |
| Assigned checkbox | User toggles checkbox | Card and checkbox agree without a second body toggle | verified |
| Selected Card | App clears selection programmatically | Checkbox clears after update without a Card selection event | verified |
| Non-selectable interaction with URL | User clicks plain body text | No Card anchor navigation occurs | verified |

#### Card visual QA

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Any standard or AI-connected Card type or variant | Comfort, Compact and Dense are compared | All four wrapper padding values follow `16px`, `8px`, `4px` respectively | figma |
| Selectable Card with a checkbox | Comfort, Compact and Dense are compared | Block-start and inline-end insets each follow `16px`, `8px`, `4px` respectively | figma |
| Standard normal Card without highlight | Product sets `hideBorder` to `true` then `false` | Elevated borderless surface changes to outlined surface | verified |
| Unread notification item in Figma | Card base is inspected | Fill and stroke use `Temporary/Background/Unread` and `Temporary/Border/Unread` | figma |
| Disabled Card design target | Surface is inspected and activation attempted by keyboard or pointer | Fill uses `Background/UI/Default/Disabled`. No surface navigation or selection occurs | figma |
| Standard or AI implementation | Reduced padding is enabled | Normal measures `8px` and clickable measures `4px` | verified |
| AI clickable without highlight | Pointer enters and leaves | Gradient ring appears then disappears | verified |
| AI notification and interaction | Layouts are compared | Notification uses a gradient edge and interaction uses a solid AI stroke | verified |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| C1 | Shipped padding and checkbox insets cannot express all three density modes. Internal special-layout gaps remain unconfirmed | **Must** use shipped padding options only. **Must not** emulate density with CSS or infer mode from `compact` | gap | Library |
| C2 | Level 0 definition unresolved in inspected Foundation CSS | **Must** use shipped border and elevation behavior without a shadow override | gap | Library |
| C3 | Required Disabled state has no public Card API | **Must** present unavailable items as static content with explicit status and no actions until library support ships. **Must not** invent a disabled property | gap | Library |
| C7 | Notification unread styling is documented in Figma. Runtime mapping unverified | **Must** manage read status in the notification pattern and communicate unread status explicitly. **Must not** substitute selection or highlight | gap | Notification maintainers |
| C4 | AI Library bindings unverified, two theme paths missing, hover text and AI selected treatment uncertain | **Must** retain shipped AI styling. **Must not** substitute colors. **Should** use standard selectable Cards when selection must be visible | gap | Design and library |
| C5 | GitBook assigns interaction to user responses, manifest describes AI responses | **Must** preserve established product usage and confirm new author mappings before adoption | gap | Content and library |
| C6 | Forwarded confirmation absent from manifest and original detail depends on child | **Must** rely on the originating control contract and handle confirmation once | gap | Library |

## References

- Applications `2.124.2` package, `components/reusable/card/index.js`, `card.js`, `components/reusable/checkbox/checkbox.js` and attached `custom-elements(20261216-181344).json`. Package versions follow the prompt baseline. Live deployment version unconfirmed.
- Foundation `2.8.21` CSS, attached Density and Themes exports. Theme lookup names are matched by normalized path, without proof of AI Library binding.
- [Storybook Card](https://shidoka-applications.netlify.app/?path=/docs/components-layout-structure-card--docs&args=compact:!true;type:clickable&globals=theme:dark) and attached Storybook captures 1-22 for import, controls and examples.
- [GitBook Card](https://kyndryl.gitbook.io/shidoka-design-system/components/layout-and-structure/card) for usage and state guidance.
- [Default Card in Figma](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=49182-5263&t=92ciebiMmsjnnQdv-1) and attached Figma captures 1-15 for visual intent. AI Library node unavailable.
- Diana, 2026-12-16, design decisions A1-A4 and Storybook Blank Card control screenshot. AI density is a confirmed target. Live AI Library bindings remain unverified.
