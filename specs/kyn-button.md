---
id: kyn-button
type: component
title: Button
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/button"
owner: Diana
last-reviewed: 2026-12-08
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-buttons-actions-button--docs"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/buttons-and-actions/buttons#specs"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=19896-32511&t=auJuSLs4TrE4PiJG-1"
aliases: ["action button", "primary button", "icon button", "destructive button", "CTA", "floating button"]
related: []
---

# Button

## Usage

### Purpose

Button triggers a discrete action or, where a button-style navigation affordance is appropriate, follows a destination link.

### When to use

- **Should** reserve the primary treatment for the main action on a screen; avoid competing primary actions.
- **Should** use secondary for supporting actions and tertiary, outline or ghost for progressively less prominent actions, according to context. For Kyndryl Bridge, the design named Secondary corresponds to the implementation kind `tertiary` (GitBook Bridge guidelines); do not substitute `secondary` solely by matching the design label.
- **Should** reserve the content treatment for actions within content.
- **Should** select the AI treatments for AI-related actions and destructive treatments for operations with negative consequences.
- **Must** provide confirmation before executing destructive actions, rather than relying on color alone.
- **Should** choose medium for standard actions, small for constrained secondary or utility actions, and large sparingly for deliberately prominent actions. **Should** use extra-small for dense scenarios or smaller patterns, while preserving an adequate interaction target.

### When not to use

- **Should not** use Button for ordinary inline navigation; use a Link instead.
- **Must not** use Button to represent or change status or opportunity level; use Status Button instead.
- **Should not** use separate standalone Buttons for a mutually exclusive option set; use Segmented Control or Radio Buttons instead.
- **Should not** manually join adjacent Buttons into a single control; use Button Group or Split Button instead.
- **Should not** use a Button as a passive indicator; use a Tag or State Indicator instead.

### Content rules

- **Should** use short, action-oriented labels that distinguish the outcome (for example, Save changes, Download report).
- **Must** use a descriptive, non-empty accessible name for every action, including icon-only buttons.
- **Should** prefer a label with an icon only when the icon helps identify the action; reserve icon-only buttons for recognizable actions.
- **Must not** communicate destructive intent or selected state using color alone.

### Composition

- **Must** mount `kyn-button` as shipped; provide text in the default slot and an optional non-interactive icon element in the named icon slot.
- **Must not** nest another interactive control inside either slot.
- **May** design Button with zero, one or two optional icons (independent left and right icons). **Must** use the single supported icon slot and one position in current implementation; simultaneous left/right placement is an implementation parity gap (B-02).
- **Must** size the host through its containing layout when a wider button is required; the internal control fills the host. Use the shipped split layout only when both label and icon are present and host width is allocated by the layout.
- **Must not** manually assign internal group classes or reproduce split-button styling; use the corresponding shipped component.

### Behavior handled by the component

- **Must** let the component render the underlying native button or anchor; application code owns the action and any asynchronous progress/error state.
- **Must** listen to the documented component event directly on the host for non-form actions; handle form submission and reset on the form. The custom event is dispatched after the form request/reset logic and does not bubble.
- **Must** use the native disabled button for unavailable actions; do not assume a disabled anchor is non-interactive.
- **Must** manage selected state in application code; selection is a visual state and not automatically toggled by activation.
- **Must not** rely on the floating appearance alone to position a control; the containing layout owns its placement.
- **Must not** rebuild or restyle: native control, icon alignment, visual kinds, size treatments, focus/hover/pressed/disabled/selected treatments, group edges, and floating elevation.

### Accessibility

- **Must** supply a meaningful `description` matching the visible label for labeled buttons and naming the action for icon-only buttons. Source renders the value as both `aria-label` and `title` on the inner native element. The component delegates focus to its shadow root.
- **Must** preserve native keyboard activation (Tab to focus, Enter or Space for button activation, Enter for anchor navigation) and visible focus treatment. No custom keyboard handler is defined in the Button source.
- **Must** mark decorative icons as hidden from assistive technology; do not give decorative icons separate focus.
- **Must not** rely on the `selected` property to announce toggle/selection state: the component applies a CSS class, not `aria-pressed` or `aria-selected`. Use an appropriate accessible selection component instead when its semantics are required.
- **Must not** use a disabled link as an unavailable action: the anchor branch renders a disabled attribute but no guard or `aria-disabled` behavior. Use a disabled non-link button or omit the unavailable navigation action.
- **Must** verify keyboard and accessible names in the integrated app; no assistive-technology runtime test was performed for this draft.

### Examples

#### Example: Execute an action and listen on the host

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/button';
// After the markup is mounted:
document.getElementById("refresh").addEventListener("on-click", () => {
  refreshResults(); // Application action.
});
```

```html
<kyn-button id="refresh" description="Refresh results" kind="primary">Refresh results</kyn-button>
```

#### Example: Bridge secondary action

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/button';
```

```html
<kyn-button kind="tertiary" description="Cancel">Cancel</kyn-button>
```

#### Example: Disabled action

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/button';
```

```html
<kyn-button disabled description="Save changes">Save changes</kyn-button>
```

#### Example: Submit a form

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/button';
// After the markup is mounted:
document.getElementById("settings").addEventListener("submit", (event) => {
  event.preventDefault();
  saveSettings(); // Application action.
});
```

```html
<form id="settings">
  <kyn-button type="submit" description="Save settings">Save settings</kyn-button>
</form>
```

#### Example: Navigate to a destination

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/button';
```

```html
<kyn-button href="/reports" kind="outline" description="View reports">View reports</kyn-button>
```

#### Example: Icon-only action

The icon import uses a Vite raw-SVG loader as an example; the asset exists in Shidoka Icons 2.29.0. The published 20px asset illustrates wiring only; it does not establish design parity. Figma specifies 14px for S/XS and 16px for L/M; UI must confirm the supported 14px asset approach.

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/button';
import closeIcon from '@kyndryl-design-system/shidoka-icons/svg/monochrome/20/close.svg?raw';
// After the markup is mounted:
const close = document.getElementById("close-panel");
close.querySelector('[slot="icon"]').innerHTML = closeIcon;
close.addEventListener("on-click", () => closePanel());
```

```html
<kyn-button id="close-panel" kind="ghost" size="small" description="Close panel">
  <span slot="icon" aria-hidden="true"></span>
</kyn-button>
```

#### Example: Split layout within an allocated width

The icon import uses a Vite raw-SVG loader as an example; the asset exists in Shidoka Icons 2.29.0. The published 20px asset illustrates wiring only; it does not establish design parity. Figma specifies 14px for S/XS and 16px for L/M; UI must confirm the supported 14px asset approach.

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/button';
import chevronIcon from '@kyndryl-design-system/shidoka-icons/svg/monochrome/20/chevron-right.svg?raw';
// After the markup is mounted in a layout cell with allocated width:
const button = document.getElementById("details");
button.style.width = "100%";
button.iconPosition = "right";
button.splitLayout = true;
button.querySelector('[slot="icon"]').innerHTML = chevronIcon;
button.addEventListener("on-click", () => showDetails());
```

```html
<kyn-button id="details" kind="outline" description="View details">
  View details
  <span slot="icon" aria-hidden="true"></span>
</kyn-button>
```

### Common mistakes

| Common mistake | Correct usage |
| --- | --- |
| Use Figma Button Type as HTML type | Use `kind` for appearance and `type` for native button behavior. |
| Use `disabled="false"` | Omit the boolean attribute or set the JS property to false. |
| Use an undocumented density property | Choose a supported size explicitly. |
| Attach delegated `on-click` to a parent | Listen on each Button host. |
| Treat selected as automatic toggle | Own selection in the app; use a semantic selection component as needed. |
| Use status modes or internal CSS classes as kinds | Use Status Button or a documented Button kind. |
| Treat Bridge Secondary as `secondary` | Use `tertiary` for the Bridge-specific Secondary treatment. |
| Use a custom start/end icon API | Use the named icon slot and icon position property. |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/button';
```

The import and component registration are verified in Applications 2.124.2, `components/reusable/button/index.js`, and confirmed in Storybook.

### `kyn-button` properties

Verified against the matching attached and published custom-elements manifests, `button.js.map` source and `defs.js` in Applications 2.124.2. Attribute names use Lit default lowercase normalization; camel-case manifest names are property spellings, not different attributes.

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `description` | `string` | `''` | `description` | No | verified | Sets native accessible label and title. |
| `type` | `BUTTON_TYPES` (`button`, `submit`, `reset`) | `'button'` | `type` | No | verified | Native button type; click requests form submit or reset when associated. |
| `kind` | `BUTTON_KINDS` (`primary`, `primary-ai`, `primary-destructive`, `secondary`, `secondary-destructive`, `tertiary`, `outline`, `outline-destructive`, `ghost`, `ghost-ai`, `ghost-destructive`, `content`) | `'primary'` | `kind` | No | verified | Selects visual treatment. |
| `href` | `string` | `''` | `href` | No | verified | Non-empty value renders native anchor; otherwise button. |
| `target` | `string` | `'_self'` | `target` | No | verified | Anchor target only. |
| `size` | `BUTTON_SIZES` (`large`, `medium`, `small`, `extra-small`) | `'medium'` | `size` | No | verified | Selects component size. |
| `iconPosition` | `BUTTON_ICON_POSITION` (`center`, `left`, `right`) | `'center'` | `iconposition` | No | verified | Positions the icon; icon-only detection centers it. |
| `disabled` | `boolean` | `false` | `disabled` | Yes | verified | Applies native disabled attribute; anchor limitation B-04. |
| `value` | `string` | `''` | `value` | No | verified | Passed to inner button; form submission contract B-05. |
| `name` | `string` | `''` | `name` | No | verified | Passed to inner button; form submission contract B-05. |
| `isFloating` | `boolean` | `false` | `isfloating` | No | verified | Applies elevation; does not position the host. |
| `showOnScroll` | `boolean` | `false` | `showonscroll` | No | verified | Initially hidden; window scroll handler reveals after more than half of scrollable page range. |
| `selected` | `boolean` | `false` | `selected` | No | verified | Applies selected class; no automatic toggle or ARIA state. |
| `formmethod` | `any` | no default (`undefined`) | `formmethod` | No | verified | Passed to inner button; effective outer-form behavior B-05. |
| `splitLayout` | `boolean` | `false` | `splitlayout` | No | verified | Spaces text and icon apart when both exist and host has allocated width. |

### `kyn-button` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (unnamed) | Visible label text; no slot attribute. | verified |
| `icon` | Icon element with `slot="icon"`; decorative when label provides the name. | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-button` | `on-click` | `{ origEvent: Event }` | false / false | Inner native click (pointer, keyboard-generated or programmatic click on inner control); not property changes. | Host directly | verified |

### Properties on multiple elements

None.

## Visual QA reference

### Density

Button uses Component Size, independently of dashboard Density. No automatic Comfort/Compact/Dense property or mapping is present in the target Button source.

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Density mode | not documented | gap | gap | gap | gap |

| Figma Component Size | API size | Status |
| --- | --- | --- |
| `L` | `large` | figma |
| `M` | `medium` | figma |
| `S` | `small` | figma |
| `XS` | `extra-small` | figma |

### Layout and spacing

The dimensions are verified internal CSS values, not app overrides. Must not set explicit heights; size via the component size property. The design values and verified implementation values are intentionally separate. The owner confirmed that each spacer alias resolves to its numeric suffix in pixels.

Figma Component Size mappings (owner-supplied Foundation screenshots, 2026-12-08):

| Property | L | M | S | XS | Status |
| --- | --- | --- | --- | --- | --- |
| Height | `Height/height-L` = `56px` | `Height/height-M` = `48px` | `Height/height-S` = `32px` | `Height/height-XS` = `24px` | figma |
| Horizontal padding | `spacer-16` = `16px` | `spacer-16` = `16px` | `spacer-8` = `8px` | `spacer-4` = `4px` | figma |
| Vertical padding | `spacer-16` = `16px` | `spacer-12` = `12px` | `spacer-4` = `4px` | `spacer-2` = `2px` | figma |
| Icon-label gap | `spacer-8` = `8px` | `spacer-8` = `8px` | `spacer-4` = `4px` | `spacer-4` = `4px` | figma |
| Icon size | `Icon/icon-S` = `16px` | `Icon/icon-S` = `16px` | `Icon/Icon-XS` = `14px` | `Icon/Icon-XS` = `14px` | figma |
| Standalone Button radius (Button Variations, not Component Size) | `Radius/radius-XS` = `4px` | `Radius/radius-XS` = `4px` | `Radius/radius-XS` = `4px` | `Radius/radius-XS` = `4px` | figma |

Verified implementation:

| API size | Height | Text-button padding (vertical / horizontal) | Icon-only width | Icon-only padding | Status |
| --- | --- | --- | --- | --- | --- |
| `large` | `56px` | `16px / 16px` | `56px` | `18px` | verified |
| `medium` | `48px` | `12px / 16px` | `48px` | `14px` | verified |
| `small` | `32px` | `4px / 16px` | `32px` | `6px` | verified |
| `extra-small` | `24px` | `4px / 4px` | `26px` | `4px` | verified |

| Element | Value | Status |
| --- | --- | --- |
| Standalone radius | `4px` (enabled AI gradient treatment `6px`) | verified |
| Outline stroke | `1px` | verified |
| Base focus outline | `2px` with `2px` offset (variant/group overrides exist) | verified |
| Left/right icon margin | `8px` | verified |
| Host / inner width | `inline-block` / `100%` with max-width `100%` | verified |
| Label wrap | `nowrap` | verified |
| Icon dimensions by size | Not assigned by button CSS; Figma intent is confirmed, UI asset sizing contract remains unverified | gap |
| Floating elevation | `--kd-elevation-level-3` | verified |
| Floating/scroll resize threshold | Window width <= `672px` on debounced resize; adds medium class, not a change to size property | verified |
| Scroll reveal | Strictly greater than half of (document scrollHeight - window innerHeight), evaluated on window scroll | verified |

The following design geometry is from Button Variations export, Default Button mode. Owner confirmed 2026-12-09 that Button Variations controls corner geometry for standalone and grouped buttons, not the generic Component Size radius. Standard standalone radius and all four heights match target CSS. In Figma group-left retains both left corners, group-between has zero radius on all corners, and group-right retains both right corners; outer corners use radius-XS (4px). Group runtime parity belongs to Button Group. Group and split variants belong to their respective components, not standalone Button overrides.

| Figma variable | Foundation alias | Exported value | Status |
| --- | --- | --- | --- |
| `Border Left` | `border-width-1` | `1px` | figma |
| `Border Top` | `border-width-1` | `1px` | figma |
| `Border right` | `border-width-1` | `1px` | figma |
| `Border Bottom` | `border-width-1` | `1px` | figma |
| `Corner Radius/Top Left` | `Radius/radius-XS` | `4px` | figma |
| `Corner Radius/Top Right` | `Radius/radius-XS` | `4px` | figma |
| `Corner Radius/Bottom Left` | `Radius/radius-XS` | `4px` | figma |
| `Corner Radius/Bottom Right` | `Radius/radius-XS` | `4px` | figma |

### Typography

| Element | Token or CSS value | Resolved reference | Status |
| --- | --- | --- | --- |
| Label family | `--kd-font-family-secondary` | Roboto, Helvetica, Arial, sans-serif | verified |
| Label weight | `--kd-font-weight-medium` | `500` | verified |
| Label tracking | `--kd-letter-spacing-4` | `0.16px` | verified |
| M/L label size | `--kd-font-size-body-2-sm`, `--kd-font-size-body-2-md`, `--kd-font-size-body-2-lg`, `--kd-font-size-body-2-xlg`, `--kd-font-size-body-2-max` | `1rem` in Foundation 2.8.21 | verified |
| S label size | CSS literal | `14px` | verified |
| XS label size | CSS literal | `12px` | verified |
| Label line height | `--kd-line-height-body-2-sm`, `--kd-line-height-body-2-md`, `--kd-line-height-body-2-lg`, `--kd-line-height-body-2-xlg`, `--kd-line-height-body-2-max` | `1.5rem` in Foundation 2.8.21; S/XS do not override line-height | verified |
| Figma typography family, weight and tracking | not documented in the Component Size screenshots | Confirm actual label style binding | gap |

Figma Component Size typography intent:

| Property | L | M | S | XS | Status |
| --- | --- | --- | --- | --- | --- |
| Font size | `Font/font-S` = `16px` | `Font/font-S` = `16px` | `Font/font-XS` = `14px` | `Font/font-XXS` = `12px` | figma |
| Line height | `spacer-24` = `24px` | `spacer-24` = `24px` | `spacer-18` = `18px` | `spacer-16` = `16px` | figma |

The owner confirms UI uses typography tokens corresponding to these sizes; the exact intended code mapping is unconfirmed. The target code uses body-2 breakpoint tokens for L/M and literal font sizes for S/XS, with no S/XS line-height override. Must not override typography in consuming apps to bridge parity.

### States and tokens

Must not hard-code hex values or override internal colors. Button Type exports encode semantic aliases, not CSS mappings. Theme modes Light and Dark are design references; Foundation theme switching resolves runtime tokens. The tables deliberately separate Figma aliases from actual compiled CSS references rather than assuming matching names mean equal behavior.

Figma Button Type mapping for standalone Button (the Error modes are proposed counterparts to destructive API kinds by semantic intent, not verified parity; confirm naming with design). The six state rows per mode are from Button Type export. The CSS mapping is recorded independently in the same section. No specific Figma theme is assigned to the exported resolved color, so only aliases are retained.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Primary / Default | Background: `Background/Button/Primary/State/Default`; Border: `Background/Button/Primary/State/Default`; Label: `Text/Button/Dark/Primary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Primary / Hover | Background: `Background/Button/Primary/State/Hover`; Border: `Background/Page/Default`; Label: `Text/Button/Dark/Primary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Primary / Focused | Background: `Background/Button/Primary/State/Focused`; Border: `Background/Button/Primary/State/Focused`; Label: `Text/Button/Dark/Primary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Primary / Pressed | Background: `Background/Button/Primary/State/Pressed`; Border: `Background/Button/Primary/State/Pressed`; Label: `Text/Button/Dark/Primary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Primary / Selected | Background: `Background/Button/Primary/State/Selected`; Border: `Background/Button/Primary/State/Selected`; Label: `Text/Button/Dark/Primary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Primary / Disabled | Background: `Background/UI/Default/Disabled`; Border: `Opacity/Light/0`; Label: `Text/Level/Disabled`; Icon: `Icon/Disabled` | not assigned (see independent CSS reference) | — | figma |
| Secondary / Default | Background: `Background/Button/Secondary/State/Default`; Border: `Background/Button/Secondary/State/Default`; Label: `Text/Button/Light/Primary`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Secondary / Hover | Background: `Background/Button/Secondary/State/Hover`; Border: `Background/Page/Default`; Label: `Text/Button/Light/Primary`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Secondary / Focused | Background: `Background/Button/Secondary/State/Focused`; Border: `Border/Button/Secondary/State/Focused`; Label: `Text/Button/Dark/Primary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Secondary / Pressed | Background: `Background/Button/Secondary/State/Pressed`; Border: `Border/Button/Secondary/State/Pressed`; Label: `Text/Button/Dark/Secondary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Secondary / Selected | Background: `Background/Button/Secondary/State/Selected`; Border: `Background/Button/Secondary/State/Selected`; Label: `Text/Button/Dark/Secondary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Secondary / Disabled | Background: `Background/UI/Default/Disabled`; Border: `Opacity/Light/0`; Label: `Text/Level/Disabled`; Icon: `Icon/Disabled` | not assigned (see independent CSS reference) | — | figma |
| Tertiary / Default | Background: `Background/Button/Tertiary/State/Default`; Border: `Background/Button/Tertiary/State/Default`; Label: `Text/Level/Primary`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Tertiary / Hover | Background: `Background/Button/Tertiary/State/Hover`; Border: `Background/Page/Default`; Label: `Text/Density/Darker`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Tertiary / Focused | Background: `Background/Button/Tertiary/State/Focused`; Border: `Border/Button/Tertiary/State/Focused`; Label: `Text/Button/Dark/Tertiary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Tertiary / Pressed | Background: `Background/Button/Tertiary/State/Pressed`; Border: `Border/Button/Tertiary/State/Pressed`; Label: `Text/Button/Dark/Tertiary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Tertiary / Selected | Background: `Background/Button/Tertiary/State/Selected`; Border: `Border/Button/Tertiary/State/Selected`; Label: `Text/Button/Dark/Tertiary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Tertiary / Disabled | Background: `Background/UI/Default/Disabled`; Border: `Opacity/Light/0`; Label: `Text/Level/Disabled`; Icon: `Icon/Disabled` | not assigned (see independent CSS reference) | — | figma |
| Content / Default | Background: `Background/Button/Web/Default`; Border: `Background/Button/Web/Default`; Label: `Text/Level/Light`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Content / Hover | Background: `Background/Button/Web/Hover`; Border: `Background/Page/Default`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Content / Focused | Background: `Background/Button/Web/Focused`; Border: `Border/Button/Web/Focused`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Content / Pressed | Background: `Background/Button/Web/Pressed`; Border: `Border/Button/Web/Pressed`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Content / Selected | Background: `Background/Button/Web/Selected`; Border: `Border/Button/Web/Selected`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Content / Disabled | Background: `Background/UI/Default/Disabled`; Border: `Border/UI/Disabled`; Label: `Text/Level/Disabled`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Outline / Default | Background: `Opacity/Light/0`; Border: `Border/Button/Primary/State/Default`; Label: `Text/Button/Light/Primary`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Outline / Hover | Background: `Background/Button/Secondary/State/Default`; Border: `Border/Button/Primary/State/Hover`; Label: `Text/Button/Light/Primary`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Outline / Focused | Background: `Background/Button/Secondary/State/Focused`; Border: `Border/Button/Tertiary/State/Focused`; Label: `Text/Button/Dark/Primary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Outline / Pressed | Background: `Background/Button/Secondary/State/Pressed`; Border: `Border/Button/Primary/State/Pressed`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Outline / Selected | Background: `Background/Button/Secondary/State/Selected`; Border: `Opacity/Light/0`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Outline / Disabled | Background: `Opacity/Light/0`; Border: `Border/UI/Disabled`; Label: `Text/Level/Disabled`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Ghost / Default | Background: `Opacity/Light/0`; Border: `Opacity/Light/0`; Label: `Text/Link/Level/Default`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Ghost / Hover | Background: `Background/Button/Ghost/State/Hover`; Border: `Opacity/Light/0`; Label: `Text/Button/Light/Primary`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Ghost / Focused | Background: `Background/Button/Ghost/State/Hover`; Border: `Border/Button/Tertiary/State/Focused`; Label: `Text/Button/Light/Primary`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Ghost / Pressed | Background: `Background/Button/Ghost/State/Pressed`; Border: `Opacity/Light/0`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Ghost / Selected | Background: `Background/Button/Secondary/State/Selected`; Border: `Opacity/Light/10`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Ghost / Disabled | Background: `Opacity/Light/0`; Border: `Opacity/Light/0`; Label: `Text/Level/Disabled`; Icon: `Icon/Primary` | not assigned (see independent CSS reference) | — | figma |
| Error: Primary / Default | Background: `Background/Button/Primary/Destructive/Default`; Border: `Background/Button/Primary/Destructive/Default`; Label: `Text/Button/Dark/Primary`; Icon: `Text/Status Buttons/Error/Enabled` | not assigned (see independent CSS reference) | — | figma |
| Error: Primary / Hover | Background: `Background/Button/Primary/Destructive/Hover`; Border: `Background/Page/Default`; Label: `Text/Button/Dark/Primary`; Icon: `Text/Status Buttons/Error/Hover` | not assigned (see independent CSS reference) | — | figma |
| Error: Primary / Focused | Background: `Background/Button/Primary/Destructive/Focused`; Border: `Border/Button/Primary/Destructive/Focused`; Label: `Text/Button/Dark/Primary`; Icon: `Text/Status Buttons/Error/Focused` | not assigned (see independent CSS reference) | — | figma |
| Error: Primary / Pressed | Background: `Background/Button/Primary/Destructive/Pressed`; Border: `Border/Button/Primary/Destructive/Pressed`; Label: `Text/Button/Dark/Primary`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Error: Primary / Selected | Background: `Background/Button/Primary/Destructive/Selected`; Border: `Border/Button/Primary/Destructive/Selected`; Label: `Text/Button/Dark/Primary`; Icon: `Text/Status Buttons/Error/Selected` | not assigned (see independent CSS reference) | — | figma |
| Error: Primary / Disabled | Background: `Background/UI/Default/Disabled`; Border: `Opacity/Light/0`; Label: `Text/Level/Disabled`; Icon: `Text/Status Buttons/Error/Disabled` | not assigned (see independent CSS reference) | — | figma |
| Error: Secondary / Default | Background: `Background/Status Buttons/Error/Enabled`; Border: `Background/Status Buttons/Error/Enabled`; Label: `Text/Status Buttons/Error/Enabled`; Icon: `Text/Status Buttons/Error/Enabled` | not assigned (see independent CSS reference) | — | figma |
| Error: Secondary / Hover | Background: `Background/Button/Secondary/Destructive/Hover`; Border: `Border/Status Buttons/Error/Hover`; Label: `Text/Status Buttons/Error/Hover`; Icon: `Text/Status Buttons/Error/Hover` | not assigned (see independent CSS reference) | — | figma |
| Error: Secondary / Focused | Background: `Background/Status Buttons/Error/Focused`; Border: `Border/Status Buttons/Error/Focused`; Label: `Text/Status Buttons/Error/Focused`; Icon: `Text/Status Buttons/Error/Focused` | not assigned (see independent CSS reference) | — | figma |
| Error: Secondary / Pressed | Background: `Background/Status Buttons/Error/Pressed`; Border: `Border/Status Buttons/Error/Pressed`; Label: `Text/Status Buttons/Error/Pressed`; Icon: `Text/Status Buttons/Error/Pressed` | not assigned (see independent CSS reference) | — | figma |
| Error: Secondary / Selected | Background: `Background/Status Buttons/Error/Selected`; Border: `Border/Status Buttons/Error/Selected`; Label: `Text/Status Buttons/Error/Selected`; Icon: `Text/Status Buttons/Error/Selected` | not assigned (see independent CSS reference) | — | figma |
| Error: Secondary / Disabled | Background: `Background/Status Buttons/Error/Disabled`; Border: `Border/Status Buttons/Error/Disabled`; Label: `Text/Status Buttons/Error/Disabled`; Icon: `Text/Status Buttons/Error/Disabled` | not assigned (see independent CSS reference) | — | figma |
| Error: Outline / Default | Background: `Opacity/Light/0`; Border: `Border/Status Buttons/Error/Enabled`; Label: `Text/Status Buttons/Error/Enabled`; Icon: `Icon/Status Buttons/Error/Enabled` | not assigned (see independent CSS reference) | — | figma |
| Error: Outline / Hover | Background: `Background/Button/Secondary/Destructive/Hover`; Border: `Border/Status Buttons/Error/Hover`; Label: `Text/Status Buttons/Error/Hover`; Icon: `Icon/Status Buttons/Error/Hover` | not assigned (see independent CSS reference) | — | figma |
| Error: Outline / Focused | Background: `Background/Status Buttons/Error/Focused`; Border: `Border/Status Buttons/Error/Focused`; Label: `Text/Status Buttons/Error/Focused`; Icon: `Icon/Status Buttons/Error/Focused` | not assigned (see independent CSS reference) | — | figma |
| Error: Outline / Pressed | Background: `Background/Status Buttons/Error/Pressed`; Border: `Border/Status Buttons/Error/Pressed`; Label: `Text/Status Buttons/Error/Pressed`; Icon: `Icon/Status Buttons/Error/Pressed` | not assigned (see independent CSS reference) | — | figma |
| Error: Outline / Selected | Background: `Background/Status Buttons/Error/Selected`; Border: `Border/Status Buttons/Error/Selected`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Error: Outline / Disabled | Background: `Opacity/Light/0`; Border: `Border/UI/Disabled`; Label: `Text/Status Buttons/Error/Disabled`; Icon: `Icon/Status Buttons/Error/Disabled` | not assigned (see independent CSS reference) | — | figma |
| Error: Ghost / Default | Background: `Opacity/Light/0`; Border: `Opacity/Light/0`; Label: `Text/Status Buttons/Error/Enabled`; Icon: `Icon/Status Buttons/Error/Enabled` | not assigned (see independent CSS reference) | — | figma |
| Error: Ghost / Hover | Background: `Background/Button/Secondary/Destructive/Hover`; Border: `Opacity/Light/0`; Label: `Text/Status Buttons/Error/Hover`; Icon: `Icon/Status Buttons/Error/Hover` | not assigned (see independent CSS reference) | — | figma |
| Error: Ghost / Focused | Background: `Background/Button/Secondary/Destructive/Focused`; Border: `Border/Button/Primary/Destructive/Focused`; Label: `Text/Status Buttons/Error/Focused`; Icon: `Icon/Status Buttons/Error/Focused` | not assigned (see independent CSS reference) | — | figma |
| Error: Ghost / Pressed | Background: `Background/Button/Secondary/Destructive/Pressed`; Border: `Opacity/Light/0`; Label: `Text/Status Buttons/Error/Pressed`; Icon: `Icon/Status Buttons/Error/Pressed` | not assigned (see independent CSS reference) | — | figma |
| Error: Ghost / Selected | Background: `Background/Button/Primary/Destructive/Selected`; Border: `Opacity/Light/0`; Label: `Text/Level/Light`; Icon: `Icon/Light` | not assigned (see independent CSS reference) | — | figma |
| Error: Ghost / Disabled | Background: `Opacity/Light/0`; Border: `Border/UI/Disabled`; Label: `Text/Status Buttons/Error/Disabled`; Icon: `Icon/Status Buttons/Error/Disabled` | not assigned (see independent CSS reference) | — | figma |

Implementation reference: each row names the actual compiled CSS selector and declarations containing custom-property references. The token names are checked against the target Foundation root stylesheet, not inferred from Figma. Missing definitions are gaps; CSS fallback is not a design target. Selectors are for QA only, not consumer styling hooks.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| `/* single button in a group */ :host(.kd-btn--group-single) .kd-btn` | not mapped; compare design alias rows | border-radius: `--btn-radius` | — | verified |
| `/* first button in a group */ :host(.kd-btn--group-first) .kd-btn` | not mapped; compare design alias rows | border-radius: `--btn-radius` | — | verified |
| `/* last button in a group */ :host(.kd-btn--group-last) .kd-btn` | not mapped; compare design alias rows | border-radius: `--btn-radius` | — | verified |
| `/* vertical group overrides */ :host(.kd-btn--group-vertical.kd-btn--group-first) .kd-btn` | not mapped; compare design alias rows | border-radius: `--btn-radius` | — | verified |
| `:host(.kd-btn--group-vertical.kd-btn--group-last) .kd-btn` | not mapped; compare design alias rows | border-radius: `--btn-radius` | — | verified |
| `:host([class*=kd-btn--group-]) .kd-btn--primary:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-web-focused` | — | verified |
| `:host([class*=kd-btn--group-]) .kd-btn--secondary:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-web-focused` | — | verified |
| `:host([class*=kd-btn--group-]) .kd-btn--tertiary:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-variants-focus` | — | verified |
| `.kd-btn` | not mapped; compare design alias rows | font-family: `--kd-font-family-secondary`; font-size: `--kd-font-size-body-2-sm`; line-height: `--kd-line-height-body-2-sm`; font-weight: `--kd-font-weight-regular`; letter-spacing: `--kd-letter-spacing-4`; font-weight: `--kd-font-weight-medium` | — | verified |
| `.kd-btn` | not mapped; compare design alias rows | font-size: `--kd-font-size-body-2-md`; line-height: `--kd-line-height-body-2-md` | — | verified |
| `.kd-btn` | not mapped; compare design alias rows | font-size: `--kd-font-size-body-2-lg`; line-height: `--kd-line-height-body-2-lg` | — | verified |
| `.kd-btn` | not mapped; compare design alias rows | font-size: `--kd-font-size-body-2-xlg`; line-height: `--kd-line-height-body-2-xlg` | — | verified |
| `.kd-btn` | not mapped; compare design alias rows | font-size: `--kd-font-size-body-2-max`; line-height: `--kd-line-height-body-2-max` | — | verified |
| `.kd-btn--float` | not mapped; compare design alias rows | box-shadow: `--kd-elevation-level-3` | — | verified |
| `.kd-btn--solid-styles[disabled]` | not mapped; compare design alias rows | background-color: `--kd-color-background-ui-default-disabled`; color: `--kd-color-text-level-disabled` | — | verified |
| `.kd-btn--solid-styles[disabled]:hover` | not mapped; compare design alias rows | color: `--kd-color-text-level-disabled` | — | verified |
| `.kd-btn--primary` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-state-default`; color: `--kd-color-text-button-dark-primary` | — | verified |
| `.kd-btn--primary:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-state-hover` | — | verified |
| `.kd-btn--primary:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-primary-state-focused` | — | verified |
| `.kd-btn--primary:active:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-state-pressed` | — | verified |
| `.kd-btn--primary.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-state-selected`; color: `--kd-color-text-button-dark-primary` | — | verified |
| `.kd-btn--primary-ai, .kd-btn--secondary-ai` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-ai-default`; color: `--kd-color-text-button-ai-default` | — | verified |
| `.kd-btn--primary-ai:not([disabled]), .kd-btn--secondary-ai:not([disabled])` | not mapped; compare design alias rows | background: `--kd-color-background-container-ai-level-2`, `--kd-surface-backdrop`, `--kd-color-background-ui-hollow-default`, `--kd-gradient-border-ai-default`, `--kd-color-border-ai-default-gradient-start`, `--kd-color-border-ai-default-gradient-end` | — | gap |
| `.kd-btn--primary-ai:not([disabled]):hover:before, .kd-btn--secondary-ai:not([disabled]):hover:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-ai-hover`; color: `--kd-color-text-button-ai-default` | — | verified |
| `.kd-btn--primary-ai:focus-visible, .kd-btn--secondary-ai:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-ai-state-focused` | — | verified |
| `.kd-btn--primary-ai:focus-visible:before, .kd-btn--secondary-ai:focus-visible:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-ai-focused`; color: `--kd-color-text-button-ai-default` | — | verified |
| `.kd-btn--primary-ai:active, .kd-btn--secondary-ai:active` | not mapped; compare design alias rows | box-shadow: `--kd-elevation-level-2-ai` | — | verified |
| `.kd-btn--primary-ai:active:before, .kd-btn--secondary-ai:active:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-ai-pressed`; color: `--kd-color-text-density-darker` | — | verified |
| `.kd-btn--primary-ai.selected, .kd-btn--secondary-ai.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-ai-selected`; color: `--kd-color-text-button-ai-default` | — | verified |
| `.kd-btn--primary-destructive` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-destructive-default`; color: `--kd-color-text-button-dark-destructive` | — | verified |
| `.kd-btn--primary-destructive:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-destructive-hover` | — | verified |
| `.kd-btn--primary-destructive:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-primary-destructive-focused` | — | verified |
| `.kd-btn--primary-destructive:active:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-destructive-pressed` | — | verified |
| `.kd-btn--primary-destructive.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-destructive-selected`; color: `--kd-color-text-button-dark-destructive` | — | verified |
| `.kd-btn--secondary` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-state-default`; color: `--kd-color-text-button-light-primary` | — | verified |
| `.kd-btn--secondary:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-state-hover` | — | verified |
| `.kd-btn--secondary:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-secondary-state-focused` | — | verified |
| `.kd-btn--secondary:active` | not mapped; compare design alias rows | color: `--kd-color-text-button-dark-secondary` | — | verified |
| `.kd-btn--secondary:active:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-state-pressed` | — | verified |
| `.kd-btn--secondary.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-state-selected`; color: `--kd-color-text-button-dark-secondary` | — | verified |
| `.kd-btn--secondary-destructive` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-destructive-default`; color: `--kd-color-text-level-primary` | — | verified |
| `.kd-btn--secondary-destructive:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-destructive-hover` | — | verified |
| `.kd-btn--secondary-destructive:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-primary-destructive-default` | — | verified |
| `.kd-btn--secondary-destructive:active:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-destructive-pressed` | — | verified |
| `.kd-btn--secondary-destructive.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-destructive-selected`; color: `--kd-color-text-level-primary` | — | verified |
| `.kd-btn--tertiary` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-tertiary-state-default`; color: `--kd-color-background-ui-default-dark` | — | verified |
| `.kd-btn--tertiary:hover` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-tertiary-state-hover`; color: `--kd-color-text-density-darker` | — | verified |
| `.kd-btn--tertiary:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-tertiary-state-focused`; background-color: `--kd-color-background-button-tertiary-state-focused`; color: `--kd-color-text-button-dark-tertiary` | — | verified |
| `.kd-btn--tertiary:active` | not mapped; compare design alias rows | color: `--kd-color-text-button-dark-primary` | — | verified |
| `.kd-btn--tertiary:active:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-tertiary-state-pressed` | — | verified |
| `.kd-btn--tertiary.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-tertiary-state-selected`; color: `--kd-color-text-button-dark-tertiary` | — | verified |
| `.kd-btn--content` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-web-default`; color: `--kd-color-text-button-dark-primary` | — | verified |
| `.kd-btn--content:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-web-hover` | — | verified |
| `.kd-btn--content:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-web-focused` | — | verified |
| `.kd-btn--content:active:before` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-web-pressed` | — | verified |
| `.kd-btn--content.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-web-selected`; color: `--kd-color-text-level-light` | — | verified |
| `.kd-btn--outline-styles[disabled]` | not mapped; compare design alias rows | border-color: `--kd-color-border-ui-disabled`; color: `--kd-color-text-level-disabled` | — | verified |
| `.kd-btn--outline-styles[disabled]:hover` | not mapped; compare design alias rows | border-color: `--kd-color-border-ui-disabled` | — | verified |
| `.kd-btn--outline-styles[disabled]:active` | not mapped; compare design alias rows | color: `--kd-color-text-level-disabled` | — | verified |
| `.kd-btn--outline, .kd-btn--outline-ai` | not mapped; compare design alias rows | color: `--kd-color-text-button-light-primary`; border-color: `--kd-color-border-button-primary-state-default` | — | verified |
| `.kd-btn--outline:hover, .kd-btn--outline-ai:hover` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-state-default`; border-color: `--kd-color-border-button-primary-state-hover` | — | verified |
| `.kd-btn--outline:focus-visible, .kd-btn--outline-ai:focus-visible` | not mapped; compare design alias rows | border-color: `--kd-color-border-button-primary-state-focused`; outline-color: `--kd-color-border-button-primary-state-focused` | — | verified |
| `.kd-btn--outline:active, .kd-btn--outline-ai:active` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-state-pressed`; border-color: `--kd-color-border-button-primary-state-pressed`; color: `--kd-color-text-button-dark-primary` | — | verified |
| `.kd-btn--outline.selected, .kd-btn--outline-ai.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-state-selected`; color: `--kd-color-text-level-light` | — | verified |
| `.kd-btn--outline-destructive` | not mapped; compare design alias rows | color: `--kd-color-text-button-light-destructive`; border-color: `--kd-color-border-button-primary-destructive-default` | — | verified |
| `.kd-btn--outline-destructive:hover` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-destructive-hover`; border-color: `--kd-color-border-button-primary-destructive-hover`; color: `--kd-color-text-level-primary` | — | verified |
| `.kd-btn--outline-destructive:focus-visible` | not mapped; compare design alias rows | border-color: `--kd-color-border-button-primary-destructive-focused`; outline-color: `--kd-color-border-button-primary-destructive-focused` | — | verified |
| `.kd-btn--outline-destructive:active` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-destructive-pressed`; border-color: `--kd-color-border-button-primary-destructive-pressed`; color: `--kd-color-text-level-primary` | — | verified |
| `.kd-btn--outline-destructive.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-destructive-selected`; color: `--kd-color-text-button-dark-destructive` | — | verified |
| `.kd-btn--ghost` | not mapped; compare design alias rows | color: `--kd-color-text-link-level-default` | — | verified |
| `.kd-btn--ghost:hover` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-ghost-state-hover` | — | verified |
| `.kd-btn--ghost:focus-visible` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-ghost-state-hover`; border: `--kd-color-background-page-dashboard-dashboard-default`; color: `--kd-color-text-button-light-primary`; box-shadow: `--kd-color-button-tertiary-state-focused` | — | gap |
| `.kd-btn--ghost:active` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-ghost-state-pressed`; color: `--kd-color-text-button-dark-primary` | — | verified |
| `.kd-btn--ghost[disabled]` | not mapped; compare design alias rows | color: `--kd-color-text-level-disabled` | — | verified |
| `.kd-btn--ghost.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-state-selected`; color: `--kd-color-text-level-light` | — | verified |
| `.kd-btn--ghost-ai` | not mapped; compare design alias rows | color: `--kd-color-text-link-level-default`; background: `--kd-color-background-button-ghost-ai-default` | — | verified |
| `.kd-btn--ghost-ai:hover` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-ghost-ai-hover`; color: `--kd-color-text-level-primary` | — | verified |
| `.kd-btn--ghost-ai:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-ai-state-focused`; background-color: `--kd-color-background-button-ghost-ai-focused` | — | verified |
| `.kd-btn--ghost-ai:active` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-ghost-ai-pressed`; color: `--kd-color-text-level-primary`; box-shadow: `--kd-elevation-level-2-ai` | — | verified |
| `.kd-btn--ghost-ai[disabled]` | not mapped; compare design alias rows | color: `--kd-color-text-level-disabled` | — | verified |
| `.kd-btn--ghost-ai.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-ghost-ai-selected`; color: `--kd-color-text-link-level-default` | — | verified |
| `.kd-btn--ghost-destructive` | not mapped; compare design alias rows | color: `--kd-color-text-button-light-destructive` | — | verified |
| `.kd-btn--ghost-destructive:hover` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-destructive-hover` | — | verified |
| `.kd-btn--ghost-destructive:focus-visible` | not mapped; compare design alias rows | outline-color: `--kd-color-border-button-primary-destructive-focused` | — | verified |
| `.kd-btn--ghost-destructive:active` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-secondary-destructive-pressed`; color: `--kd-color-text-button-light-destructive` | — | verified |
| `.kd-btn--ghost-destructive[disabled]` | not mapped; compare design alias rows | color: `--kd-color-text-level-disabled` | — | verified |
| `.kd-btn--ghost-destructive.selected` | not mapped; compare design alias rows | background-color: `--kd-color-background-button-primary-destructive-selected`; color: `--kd-color-text-button-dark-destructive` | — | verified |

Figma design state coverage includes Enabled, Hover, Focused, Pressed, Selected and Disabled. Code uses native interaction states and the selected class. The attached design exports include separate icon aliases but Button CSS does not assign independent icon colors; the implementation uses the slotted icon content. Must not hard-code icon colors to emulate visual parity.

## Library maintainer notes

- **Should** reconcile Component Size geometry and typography with shipped CSS (B-09), using Button Variations for corner geometry and Component Size for the other size mappings.
- **Should** reconcile Figma state bindings with actual style rules, especially primary focus fill vs outline, border/radius, ghost label/icon and disabled behavior.
- **Should** review disabled anchor handling, selected semantics, and native form submitter propagation before claiming behavior parity.
- **Should** clarify supported floating resize and initial scroll behavior; code binds scroll only on connection when requested, and resize runs on window resize rather than initial mount.
- **Should** distinguish supported public enum values from stylesheet-only selectors such as secondary-ai and outline-ai.
- **Should** confirm AI design variants: AI Mode Picker aliases Status Buttons/AI, not necessarily primary-ai or ghost-ai.

## Acceptance criteria

#### Button composition and action

| Given | When | Expected result |
| --- | --- | --- |
| One labeled button | Mounted with a description | Visible label and matching accessible name. |
| Icon-only button | Mounted with icon and description | Icon centered; action has a non-empty accessible name. |
| Neither label nor icon | Author prepares UI | No empty actionable control is shipped. |
| Enabled native button | Activated by pointer or keyboard | One on-click event is emitted from host with original event in detail. |
| Disabled native button | User clicks or tabs through controls | No native activation; control is omitted from sequential keyboard focus. |
| Button with link destination | Activated | Native anchor navigation to destination. |
| Selected visual state | App changes property | Selected class changes; no on-click from property change. |
| Split layout with both contents and allocated width | Rendered | Label and icon occupy opposite ends. |
| Async action pending | Request starts | App suppresses duplicate execution and communicates progress; no invented loading prop. |
| Action fails | Request rejects | App communicates error and permits appropriate recovery. |

#### Button forms and floating behavior

| Given | When | Expected result |
| --- | --- | --- |
| Button type submit inside associated valid form | Activated | Form requestSubmit is invoked; submit handling occurs through form. |
| Button type reset inside associated form | Activated | Form reset is invoked. |
| Floating style enabled | Rendered | Elevation applied; layout controls placement. |
| Scroll reveal enabled before mount | Window scroll crosses strict halfway threshold | Button becomes visible; exactly halfway remains hidden. |
| Floating or scroll-reveal button | Window resize to threshold or below | Medium sizing class applied; exact combined-class result requires UI validation (B-06). |
| Light and Dark themes | Theme switches | Shipped CSS resolves its theme token values without consumer color overrides. |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| B-01 | No automatic Comfort/Compact/Dense mapping is present; Component Size is independent. All four design height values now match CSS; actual Figma label family/weight/tracking bindings are not shown. | **Must** choose supported size explicitly; must not emulate density through CSS. | gap | Design + UI; not yet ticketed |
| B-02 | Design owner confirms zero, one or two optional icons. Current runtime supports one named slot and one position; simultaneous left/right placement and icon size/color parity remain unverified. | **Must** use single icon slot and appropriate position; must not create separate unsupported icon APIs or override colors. | gap | Design + UI; not yet ticketed |
| B-03 | Status, opportunity and AI Mode Picker design exports are not Button kinds; primary-ai/ghost-ai Figma mapping unconfirmed. | **Must** use Status Button for status/level and actual documented Button kinds for actions; must not invent kinds. | gap | Design + UI; not yet ticketed |
| B-04 | Disabled anchor has no disabled activation guard; selected state has no selection ARIA. | **Must** avoid disabled anchors; use disabled native-button branch or omit destination, and semantic selection component for selection. | gap | UI; not yet ticketed |
| B-05 | Outer-form submitter name/value/formmethod propagation not verified; requestSubmit is called without submitter. | **Must** listen to form submit/reset; must not rely on Button name/value/formmethod for submitter overrides until UI confirms. | gap | UI; not yet ticketed |
| B-06 | Floating resize initial behavior, combined size classes and scroll listener lifecycle need runtime verification. | **Must** configure floating/scroll before mount, own placement and avoid relying on automatic resizing or dynamic showOnScroll changes. | gap | UI; not yet ticketed |
| B-07 | Figma default variation exports four 1px borders while CSS base sets border none (outline and AI differ); primary focus Figma uses focused background, CSS uses outline; ghost disabled design icon is Icon/Primary while CSS sets disabled text color, and destructive designs use status aliases in several states. Exact component bindings, runtime icon color and theme-resolved contrast untested. | **Must** use shipped appearance and theme; must not restyle or hard-code values to match screenshot. | gap | Design + UI; not yet ticketed |
| B-08 | No public loading/error API. | **Must** manage pending/error state in app and prevent duplicate requests; must not add invented Button properties. | gap | UI; not yet ticketed |
| B-09 | Component Size implementation parity: S horizontal padding (Figma 8px/code 16px), XS vertical padding (2px/4px), S/XS icon gap (4px/8px), S/XS line height (18px/16px vs code 1.5rem), enabled AI radius (code 6px; Figma AI treatment unconfirmed), and target icon size mapping (16px/14px) require reconciliation. | **Must** use supported sizes and shipped CSS; do not apply local padding/radius/typography overrides. Use XS for dense scenarios or smaller patterns with adequate interaction targets. | gap | Design + UI; not yet ticketed |
| B-10 | Some compiled custom property references are not independently defined in target Foundation root or Button CSS: `--kd-color-button-tertiary-state-focused`, `--kd-gradient-border-ai-default`, `--kd-surface-backdrop`. | **Must** not author replacement custom properties; use shipped CSS and ask UI to confirm runtime fallback/definition. | gap | UI; not yet ticketed |
| B-11 | Storybook/GitBook deployed version not displayed; package version is authoritative. | **Must** follow target package and treat documentation as usage guidance rather than version proof. | gap | UI; not yet ticketed |

## References

- Applications package `@kyndryl-design-system/shidoka-applications@2.124.2` (retrieved via npm pack, not executed): `package.json`, `custom-elements.json`, `components/reusable/button/index.js`, `defs.js`, `button.js` and `button.js.map`. Attached manifest Button declaration exactly matches published declaration. Source and compiled CSS establish the verified API, behavior and styling.
- Shidoka Icons package `@kyndryl-design-system/shidoka-icons@2.29.0`: verified asset paths for icon wiring examples only.
- Foundation package `@kyndryl-design-system/shidoka-foundation@2.8.21` (retrieved via npm pack): `css/root.css`, for theme and typography token definitions.
- [Storybook Button Docs](https://shidoka-applications.netlify.app/?path=/docs/components-buttons-actions-button--docs): import, properties, enum options, slots, and examples; accessed 2026-12-08; deployed version not independently identified.
- [GitBook Button Specs](https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/buttons-and-actions/buttons#specs) and [Guidelines](https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/buttons-and-actions/buttons#guidelines): usage, hierarchy, variants, floating behavior and Bridge-specific Secondary convention; accessed 2026-12-08.
- Attached `Button Screens(1).zip`: button properties, sizes, themes, types and Foundation variable screenshots. Collection screenshots establish design aliases but not actual component-layer bindings in every state.
- Attached `Button Type.zip`: semantic color alias exports for standalone modes; status-related modes and AI Mode Picker belong outside the standalone Button mapping.
- Attached `Button Variations.zip`: Default Button geometry; grouped and split variations are separate composition contexts.

- [Figma Button component](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=19896-32511&t=auJuSLs4TrE4PiJG-1): owner-supplied node URL and Component Size/Size screenshots (2026-12-08); owner confirmed spacer aliases, optional icon counts and XS usage.
