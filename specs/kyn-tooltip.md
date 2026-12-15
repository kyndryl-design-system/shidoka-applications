---
id: kyn-tooltip
type: component
title: Tooltip
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/tooltip"
owner: Diana
last-reviewed: 2026-12-14
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-overlays-floating-ui-tooltip--docs&args=unnamed:this%20is%20a%20larger%20tooltipabcdefghij&globals=theme:dark"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/components/overlays-and-floating-ui/tooltip#specs"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?node-id=3075-122177"
aliases: [tooltip, contextual hint, information icon, hover help, custom anchor]
related: []
---

# Tooltip

## Usage

### Purpose

Tooltip gives brief, optional help about a nearby control or term.

### When to use

- Should use Tooltip when a short clarification helps someone interpret a field, action or metric.
- May use a short text trigger when a term needs a definition.

### When not to use

- Must keep required instructions, validation errors and recovery steps visible inline.
- Should use contextual help for detailed explanations and a popover for actions or links.
- Must omit Tooltip when help is empty or simply repeats a label.

### Content rules

- Must supply plain text without links, controls, images or rich formatting.
- Should explain one idea in a short sentence that adds information to the trigger.

### Composition

- Must place the help text directly inside `kyn-tooltip`.
- May supply noninteractive text or an icon in the `anchor` slot.
- Must keep the default button outside other interactive controls. A passive anchor inside another control requires equivalent help accessible through the parent.

### Behavior handled by the component

The button opens the panel on mouse entry or focus after `100ms`. Blur closes an open panel immediately. Mouse exit schedules closing after `500ms`. Entering the panel cancels the pending mouse exit timer. Escape closes an open panel. The passive span responds to mouse entry and exit only.

The component calculates placement on opening. A potential overlap with `kyn-header` forces downward placement. Narrow viewports under `672px` use vertical placement. Wider viewports also allow lateral placement. The design's twelve alignments describe outcomes.

Must not rebuild or restyle: trigger, focus outline, panel, arrow, positioning, timers or dismissal.

### Accessibility

The default button uses the supplied assistive text for both `aria-label` and `title`. Its `aria-describedby="tooltip"` points to the internal panel with `id="tooltip"` and `role="tooltip"`. The panel sets `aria-hidden` to the inverse of its open state. The passive span lacks the button's naming, description and focus handling.

- Must give the button a specific accessible name including any visible trigger text.
- Must keep the help available independently when keyboard or touch access depends on an unverified interaction.
- Must not assign duplicate internal IDs or add a second focus target inside the trigger.

### Examples

#### Example: Named information button

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/tooltip";

const hint = document.createElement("kyn-tooltip");
hint.assistiveText = "About retention";
hint.textContent = "Archived logs are deleted after 30 days.";
document.body.append(hint);
```

#### Example: Custom text anchor and direct toggle listener

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/tooltip";

const hint = document.createElement("kyn-tooltip");
hint.assistiveText = "P95 latency";
hint.innerHTML = '<span slot="anchor">P95 latency</span>95% of requests finish within this time.';
hint.addEventListener("on-tooltip-toggle", event => {
  console.log(event.detail.open);
});
document.body.append(hint);
```

### Common mistakes

| Common mistake | Correct usage |
| --- | --- |
| Treating a Figma position as a placement setting | Must allow automatic placement. |
| Supplying a button as custom anchor content | Must use noninteractive content inside the built-in button. |
| Listening for state changes on a container | Must listen directly on each Tooltip instance. |
| Using the passive span as standalone help | Must use the default button for standalone keyboard access. |

## API

### Import

```js
import "@kyndryl-design-system/shidoka-applications/components/reusable/tooltip";
```

### `kyn-tooltip` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `assistiveText` | `string` | `"Tooltip"` | `assistiveText` (manifest spelling) | No | verified | Names the button and supplies its native title. No effect on the passive span. |
| `nonInteractiveAnchor` | `boolean` | `false` | `non-interactive-anchor` | No | verified | Replaces the trigger button with a passive span. |
| `compact` | `boolean` | `false` | `compact` | No | verified | Changes panel padding from `24px` to `8px` on every side. |

### `kyn-tooltip` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (manifest label `unnamed`) | Help text without a slot attribute. | verified |
| `anchor` | Custom trigger content. Falls back to the information icon. | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-tooltip` | `on-tooltip-toggle` | `{ open: boolean }` | `false` / `false` | Internal open state changes after initialization, including focus, hover and dismissal. No public programmatic open setter. | Emitting `kyn-tooltip` | verified |

### Properties on multiple elements

None.

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Panel padding, both axes (confirmed by Diana) | `density-L` | `24px` | `16px` | `8px` | figma |
| Three-mode implementation | No automatic binding established | Default matches | No matching option | Tighter option matches numerically | gap |

Must compare the attached density export independently of the boolean `compact`. The published CSS provides two fixed values.

### Layout and spacing

| Element | Metric | Status |
| --- | --- | --- |
| Panel | Fixed positioning, `inline-size: max-content`, no explicit minimum, `max-inline-size: 288px` including padding (`border-box`), `4px` radius | verified |
| Panel padding | Default `24px`, compact `8px` | verified |
| Figma frame item gap | `spacer-8` resolves to `8px` within the frame | figma |
| Selected Figma wrapper | Hug contents with `278px` minimum and no maximum. Minimums vary by variant. | observed |
| Sample frame | `278px` wide by `72px` high | observed |

Must not set explicit dimensions from the sample. Content determines height. The frame gap does not establish trigger clearance.

### Typography

| Element | Style | Status |
| --- | --- | --- |
| Panel text in Figma | Body Readable, Body-02-Md, `400`, `16px` / `24px` | figma |
| Panel text in CSS | `--kd-font-family-secondary`, `--kd-letter-spacing-4`, responsive Body 2 size and line height with suffixes `sm`, `md`, `lg`, `xlg`, `max` | verified |
| Computed weight rule | `font-weight: initial` overrides the earlier `--kd-font-weight-regular` declaration | verified |

### States and tokens

Must not hard-code hex values. Theme samples are listed in Light / Dark order.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Open panel | `Background/UI/Default/Dark` | `--kd-color-background-ui-default-dark` | Theme dependent | verified |
| Panel text | `Text/Variant/Inversed` | `--kd-color-text-variant-inversed` | Theme dependent | verified |
| Keyboard focus outline | Not documented | `--kd-color-border-variants-focus` | `2px` solid | verified |
| Closed panel | Not applicable | Not applicable | `visibility: hidden` | verified |
| Panel samples | `Background/UI/Default/Dark` | `--kd-color-background-ui-default-dark` | `#3D3C3C` / `#EDF1F2` | observed |
| Text samples | `Text/Variant/Inversed` | `--kd-color-text-variant-inversed` | `#FFFFFF` / `#272727` | observed |
| Icon samples | `Icon/Primary` | SVG uses `currentColor` | `#3D3C3C` / `#EDF1F2` | observed |
| Default anchor color | `Icon/Primary` in Figma selection | Button uses `color: inherit`. Bundled information SVG uses `fill="currentColor"`. | `20px` square | verified |

## Library maintainer notes

- Should confirm how the intermediate padding target will be exposed without changing existing consumers silently.
- Should test tap, passive parent focus and assistive technology announcements on supported platforms.
- Should regression-test blur before the opening delay expires. The scheduled open callback survives blur.
- Should use a stable document keydown listener reference. Connection and disconnection currently create distinct callbacks.

## Acceptance criteria

#### Tooltip content and composition

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Empty or redundant help | The app renders | No redundant help trigger appears. | figma |
| One short hint | The default trigger opens | The information icon remains the trigger and the supplied text appears. | verified |
| Custom anchor content | The component renders | Custom content replaces the fallback icon inside the trigger. | verified |

#### Tooltip interaction and accessibility

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Named default button | Tab reaches the trigger and focus remains | The focus outline appears, the panel opens after `100ms` and `aria-hidden` becomes `false`. | verified |
| Open button tooltip | Escape is pressed | The panel closes without moving focus and emits `open: false`. | verified |
| Open button tooltip | Tab moves focus away | The open state clears on blur. | verified |
| Pointer exits the trigger | Pointer enters the panel within `500ms` | The pending mouse exit close is cancelled. | verified |
| Passive anchor | Keyboard navigation reaches its parent | The span adds no button or independent tab stop. | verified |
| Touch input | A user taps the trigger | Help is discoverable by touch under GitBook guidance. Device behavior remains unverified. | gap |

#### Tooltip placement and spacing

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Potential header overlap | Tooltip opens | The panel appears beneath the anchor. | verified |
| Default panel | `compact` becomes `true` | Padding changes from `24px` to `8px` on all sides. | verified |
| Compact design mode | QA inspects the Figma panel | Both axes resolve to `16px` in the supplied export. | figma |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| TT-01 | No `16px` option or confirmed three-mode mapping | Must retain default spacing unless tighter spacing is explicitly requested. Must not simulate density with CSS. | gap | Design and library review |
| TT-02 | GitBook includes tap. Source has no explicit touch handler. | Must provide an accessible alternative for touch-dependent help until tested. | gap | Library QA |
| TT-03 | Passive trigger lacks keyboard and description wiring | Must use a standalone button trigger or give the parent equivalent accessible help. | gap | Accessibility review |
| TT-04 | Design policy for contextual icon color overrides awaits confirmation | Must preserve inherited styling and report theme mismatches. | gap | Design review |
| TT-05 | Rapid blur can precede delayed opening | Must report reproducible stale panels to maintainers. Must not add compensating timers. | gap | Library QA |
| TT-06 | Figma minimums vary and the inspected wrapper lacks a maximum. Panel sizing intent awaits alignment. | Must preserve shipped content sizing and avoid per-position minimums. | gap | Design review |

## References

- Applications `2.124.2`, published `components/reusable/tooltip/index.js`, `tooltip.js` and `tooltip.js.map` plus bundled `shidoka-icons-C_ipwOhI.js` for verified implementation facts. Attached `custom-elements(10).json` for public declarations.
- [Storybook](https://shidoka-applications.netlify.app/?path=/docs/components-overlays-floating-ui-tooltip--docs) via attached screenshots for import, controls, custom anchors and positions.
- [GitBook](https://kyndryl.gitbook.io/shidoka-design-system/components/overlays-and-floating-ui/tooltip#specs) for usage, content and intended interactions.
- [Figma Tooltip](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?node-id=3075-122177) via attached screenshots for variable bindings and typography. Attached `Density(3).zip` and `Themes(5).zip` for design values. Foundation `2.8.21` is the prompt baseline. The density export is independent of the package version.
