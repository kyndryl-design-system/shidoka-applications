---
id: kyn-text-input
type: component
title: Text Input
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: null
foundation-version: null
module: "@kyndryl-design-system/shidoka-applications/components/reusable/textInput"
owner: Diana
last-reviewed: 2026-12-14
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-form-inputs-text-input--docs&args=size:sm"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/form-inputs/text-inputs"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?node-id=32615-114390"
aliases: [text field, single-line input, password input, form field, text entry]
related: []
---

# Text Input

## Usage

### Purpose

Text Input collects short, single-line text, such as names, email addresses, search terms or passwords.

### When to use

- Should use `kyn-text-input` for editable single-line text and text-like values.
- Should select the documented input type matching the expected value.
- Should use read-only input when a value must remain visible but not editable.

### When not to use

- Must not use Text Input for multiline content; use Text Area.
- Should not use Text Input for numeric stepping; use Number Input.
- Should not use Text Input for choosing a constrained list; use Dropdown.
- Should use the Search component when the task requires a dedicated search workflow rather than a text-like field.

### Content rules

- Must provide a meaningful label; placeholder text must not replace the label.
- Should use short labels and concise, actionable validation messages.
- Should use caption text for supporting instructions rather than repeating the label.
- Must show a character count whenever a character limit matters to the user (for example, a constrained service name or identifier). Should show the current count and maximum from the start, update as the value changes, and keep the count visible alongside relevant validation feedback. Should omit the count for unrestricted fields or purely technical limits that do not affect normal entry. Must not invent a counter API; confirm existing maximum-length behavior with UI.
- Must distinguish blocking errors from advisory warnings in wording; warning validity behavior is not yet confirmed.
- Must use the component's required configuration rather than adding a custom required marker. Final required/optional marker policy remains under review.

### Composition

- Must use the shipped `kyn-text-input` element.
- Must use Component Size and fixed component tokens to determine the internal proportions and spacing of individual form controls, including Text Input labels, icons and supporting text.
- Must use Density to determine spacing between controls and within applicable layout containers, including internal container padding where appropriate.
- Must not change internal control dimensions or spacing solely because the inherited density mode changes.
- Must not use custom CSS to simulate unsupported density or size variations.
- Must use the shipped Text Input sizing; the design target for horizontal field padding is the fixed `Spacing / spacer-16` token, not the generic Component Size Horizontal Padding variable or a page-level density token. Must not hard-code padding values in app or component implementation. Storybook already matches the target padding across all sizes; library CSS token mapping and density independence remain unverified.
- May supply a contextual icon through the `icon` slot; the documented `iconRight` configuration positions it on the right.
- May supply a tooltip through the `tooltip` slot; supported tooltip composition is not documented in the supplied manifest.
- Must not add custom clear or password visibility controls over built-in controls.
- Must not assume Figma counter, filled or additional-info switches are public API.

### Behavior handled by the component

- Must use the component's documented text types, sizing, disabled and read-only configuration rather than replacing its native input.
- Must consume the documented `on-input` event for user input; its detail contains the original event and string value.
- May configure the documented pattern and length constraints; validation timing, warning precedence and form submission behavior require source confirmation.
- Must use the shipped password input presentation; Storybook shows a password visibility control.
- Must not assume the clear control appears for every input type or state; its conditions and event sequencing are not established.
- Must not rebuild or restyle: input shell, label, caption, validation styling, contextual icon positioning, clear control or password visibility control.

### Accessibility

- Must supply a meaningful label even when using `hideLabel`.
- Must provide accessible names for meaningful slotted icons and tooltip content; decorative icons should not add redundant announcements.
- Must not rely on color alone to communicate an error or warning.
- Must preserve native keyboard interaction and visible focus; do not intercept normal text editing keys.
- Must not assume host ARIA forwarding, error/caption announcements or focus order have been confirmed; library verification is pending.

The supplied Storybook inspector shows a native label with matching input ID, `aria-invalid="false"` and an `aria-describedby` attribute in the inspected default state. Association and announcement behavior across states remains untested.

### Examples

#### Example: Labeled single-line input and event handling

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/textInput';

const field = document.createElement('kyn-text-input');
field.setAttribute('label', 'Service name');
field.setAttribute('name', 'serviceName');
field.setAttribute('size', 'md');
field.addEventListener('on-input', (event) => {
  const value = event.detail.value;
  // Use value in application state.
});
document.body.append(field);
```

#### Example: Required email field

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/textInput';

const field = document.createElement('kyn-text-input');
field.setAttribute('label', 'Email address');
field.setAttribute('name', 'email');
field.setAttribute('type', 'email');
field.setAttribute('required', '');
document.body.append(field);
```

#### Example: Password input

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/textInput';

const field = document.createElement('kyn-text-input');
field.setAttribute('label', 'Password');
field.setAttribute('name', 'password');
field.setAttribute('type', 'password');
document.body.append(field);
```

### Common mistakes

| Common mistake | Correct usage |
|---|---|
| Using placeholder as the only label | Must provide a meaningful label. |
| Setting a density name as input size | Must use a documented size enum. |
| Recreating password or clear controls | Must use the shipped component controls. |
| Treating Figma variant names as attributes | Must use documented API only. |
| Assuming the warning state is invalid | Must not infer validity from visual state. |
| Listening to a guessed change event | Must listen directly to `on-input`. |

## API

### Import

Storybook screenshot 1 documents the following import; the manifest includes the corresponding source module and index export. Published package resolution is not independently verified.

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/textInput';
```

### `kyn-text-input` properties

Declared members and attribute-only entries from the supplied custom-elements manifest. Reflection is not recorded; absence of reflection metadata is not proof of false. Attribute-only entries do not establish a writable JavaScript property contract.

| Property | Type | Default | Attribute | Reflects | Status | Effect |
|---|---|---|---|---|---|---|
| Not declared as member | `string` | `''` | `value` | not documented | verified | The value of the input. |
| Not declared as member | `string` | `''` | `name` | not documented | verified | The name of the input, used for form submission. |
| Not declared as member | `string` | `''` | `invalidText` | not documented | verified | The custom validation message when the input is invalid. |
| Not declared as member | `string` | `''` | `warnText` | not documented | verified | The custom warning message when the input is in a warning state. |
| `label` | `string` | `''` | `label` | not documented | verified | Label text. |
| `type` | `'text' \| 'password' \| 'email' \| 'search' \| 'tel' \| 'url'` | `'text'` | `type` | not documented | verified | Input type, limited to options that are "text like". |
| `size` | `string` | `'md'` | `size` | not documented | verified | Input size. "xs", "sm", "md", or "lg". |
| `caption` | `string` | `''` | `caption` | not documented | verified | Optional text beneath the input. |
| `placeholder` | `string` | `''` | `placeholder` | not documented | verified | Input placeholder. |
| `required` | `boolean` | `false` | `required` | not documented | verified | Makes the input required. |
| `disabled` | `boolean` | `false` | `disabled` | not documented | verified | Input disabled state. |
| `readonly` | `boolean` | `false` | `readonly` | not documented | verified | Input readonly state. |
| `pattern` | `string` | not documented | `pattern` | not documented | verified | RegEx pattern to validate. |
| `maxLength` | `number` | not documented | `maxLength` | not documented | verified | Maximum number of characters. |
| `minLength` | `number` | not documented | `minLength` | not documented | verified | Minimum number of characters. |
| `iconRight` | `boolean` | `false` | `iconRight` | not documented | verified | Place icon on the right. |
| `hideLabel` | `boolean` | `false` | `hideLabel` | not documented | verified | Visually hide the label. |
| `textStrings` | `object` | `{ requiredText: 'Required', clearAll: 'Clear all', errorText: 'Error', showPassword: 'Show password', hidePassword: 'Hide password', warning: 'Warning' }` | `textStrings` | not documented | verified | Customizable text strings. |
| `autoComplete` | `string` | `'off'` | `autoComplete` | not documented | verified | Control for native browser autocomplete. Use `on`, `off`, or a space-separated `token-list` describing autocomplete behavior. |

### `kyn-text-input` slots

| Slot | Content | Status |
|---|---|---|
| `icon` | Contextual icon | verified |
| `tooltip` | Tooltip | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
|---|---|---|---|---|---|---|
| `kyn-text-input` | `on-input` | `{ origEvent: InputEvent, value: string }` | not documented / not documented | Input event; clear and programmatic timing unverified | Directly on `kyn-text-input` | verified |
| `kyn-text-input` | `on-input` propagation and additional triggers | not documented | not documented / not documented | Programmatic updates, clear, blur and password toggle unverified | Directly on host until confirmed | gap |

### Properties on multiple elements

None.

### `kyn-text-input` methods and inherited contract

| Member | Type / signature | Effect | Status |
|---|---|---|---|
| `setValueAndNotify` | `(val: string)`; return not documented | Public manifest method; exact event and validation semantics not documented | verified |
| `checkValidity` | `() => boolean` | Storybook screenshot 6 documents validity check via ElementInternals; implementation not inspected | observed |
| `reportValidity` | `() => boolean` | Storybook screenshot 6 documents validity check and error reporting | observed |
| `validity` | Read-only `ValidityState` | Storybook screenshot 6 documents getter | observed |
| `validationMessage` | Read-only `string` | Storybook screenshot 6 documents getter | observed |
| `FormMixin` | Manifest mixin declaration | Inherited API not included in supplied manifest | verified |
| `warning` | Storybook example binds a value; type/default not independently documented | Not part of manifest contract; do not use until confirmed | gap |

## Visual QA reference

### Density

Component Size governs the internal proportions and spacing of individual form controls. Density governs spacing of layouts, containers and groups of controls, including internal container padding where appropriate. At a fixed Text Input size, inherited density must not change the control height, radius, padding, typography or internal gaps. Parent layout density may change spacing between fields or applicable container padding; it does not resize individual controls. Width remains controlled by the available layout.

Current Figma binds the label-to-field, field-to-supporting-row and internal icon gaps to `density-XS`. The design owner additionally identified the current `.Input Base` horizontal padding binding as `Density / Page / section-gap-M`. These are current Figma parity gaps, not design targets. Must use the target Component Size `Gap` and fixed `Spacing / spacer-16` mapping for the library design; must not treat approved design changes as shipped behavior.

| Property | Token | Comfort | Compact | Dense | Status |
|---|---|---|---|---|---|
| Label-to-field gap (current Figma) | `density-XS` | `8px` | `4px` | `4px` | figma |
| Field-to-caption/counter row (current Figma) | `density-XS` | `8px` | `4px` | `4px` | figma |
| Icon-to-text and trailing-icon gap (current Figma) | `density-XS` | `8px` | `4px` | `4px` | figma |
| Horizontal padding (current Figma; incorrect binding) | `Density / Page / section-gap-M` | `16px` | `8px` | `8px` | figma |
| Horizontal padding (Design-confirmed target) | `Spacing / spacer-16` | `16px` | `16px` | `16px` | figma |
| Target internal spacing (Design-confirmed) | Component Size `Gap` | size-dependent only | size-dependent only | size-dependent only | figma |
| Input shell height | Component Size `Height` | independent of density | independent of density | independent of density | figma |
| Spacing between controls / applicable container padding (parent-owned) | Parent layout density tokens; exact mapping belongs to parent | parent-defined | parent-defined | parent-defined | figma |

### Layout and spacing

The Figma screenshots inspect the L base. The Component Size export supplies the values for other modes; bindings outside the inspected L base are targets to verify, not confirmed CSS mappings.

| Element / property | Figma variable | L / lg | M / md | S / sm | XS / xs | Status |
|---|---|---|---|---|---|---|
| Shell height | Component Size `Height` | `56px` | `48px` | `32px` | `24px` | figma |
| Vertical padding | Component Size `Vertical Padding` | `16px` | `12px` | `4px` | `2px` | figma |
| Horizontal padding, Design-confirmed | `Spacing / spacer-16` | `16px` | `16px` | `16px` | `16px` | figma |
| Shell radius, Design-confirmed | `Radius/radius-XS` | `4px` | `4px` | `4px` | `4px` | figma |
| Label-to-input gap (target) | Component Size `Gap` | `8px` | `8px` | `4px` | `4px` | figma |
| Input-to-supporting-text gap (caption/counter target) | Component Size `Gap` | `8px` | `8px` | `4px` | `4px` | figma |
| Input-to-validation-message gap (proposed design target; implementation unverified) | Component Size `Gap` | `8px` | `8px` | `4px` | `4px` | figma |
| Icon-to-input text / between trailing icons (target) | Component Size `Gap` | `8px` | `8px` | `4px` | `4px` | figma |
| Contextual/clear/password icon | Component Size `Icon` | `16px` | `16px` | `14px` | `14px` | figma |
| Sample shell width | Fill container | `320px` sample only | not documented | not documented | not documented | observed |

- Must not set explicit heights, widths or padding to reproduce screenshots; use component sizing and layout container.
- Must not assign the generic Component Size radius or Horizontal Padding variable to the input shell; Design confirms fixed `4px` radius and `16px` horizontal padding across all sizes and density modes.
- Must use `Spacing / spacer-16` for horizontal field padding rather than `Density / Page / section-gap-M` or hard-coded pixel values. The target token is a Figma/design token; its exact CSS equivalent is unverified.
- Must keep Component Size `Gap` unchanged at a fixed size when inherited density changes. Supporting text includes captions, character counters and validation messages; validation-message spacing is a proposed design target requiring implementation verification.
- Must use Density for spacing between fields and within applicable layout containers, not for internal Text Input spacing. Must not use custom CSS to simulate unsupported density or size variations.
- Must not override the shipped component to force parity.

Current Storybook evidence (inspector declarations and design owner confirmation on 2026-12-14; not confirmed CSS token bindings):

| Property | lg | md | sm | xs | Status |
|---|---|---|---|---|---|
| Height | `56px` | `48px` | `32px` | `26px` | observed |
| Horizontal padding (all sizes confirmed by design owner in Storybook) | `16px` | `16px` | `16px` | `16px` | observed |
| Radius | not inspected | `4px` | not inspected | not inspected | observed |
| Vertical padding | not inspected | `0px` | not inspected | not inspected | observed |

Storybook horizontal padding matches the design target across all four sizes; no engineering sizing change is required for horizontal padding. The actual CSS token mapping and independence from inherited density still require verification. Figma correction to the fixed spacing token has not been confirmed.

XS height differs from the Figma `24px` target. Must not set explicit heights or padding; use the shipped size until UI resolves parity.

### Typography

| Element | Figma variable / style | L | M | S | XS | Status |
|---|---|---|---|---|---|---|
| Input/placeholder font size | Component Size `Font` | `16px` | `16px` | `14px` | `12px` | figma |
| Input/placeholder line height | Component Size `Line Height` | `24px` | `24px` | `18px` | `16px` | figma |
| Placeholder family and weight (L inspected) | Roboto Regular | Regular | not documented | not documented | not documented | figma |
| Label/caption/counter typography | not documented | not documented | not documented | not documented | not documented | gap |

- Must not override component font size or line height to force visual parity.
- Must not assume label and caption typography scales with the input value.

### States and tokens

Figma screenshots 7–16 identify semantic variables in selected variants. CSS names and state-specific precedence are not present in the manifest. No hard-coded color values are implementation targets.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
|---|---|---|---|---|
| Default shell | `Background/Forms/Default` | not documented | not measured | figma |
| Default border | `Border/Forms/Default` | not documented | not measured | figma |
| Hover border | `Border/UI/Hover` | not documented | not measured | figma |
| Focus border | `Border/Variants/Focus` | not documented | not measured | figma |
| Placeholder | `Text/Variant/Placeholder` | not documented | not measured | figma |
| Filled text | `Text/Forms/Input Field Text` | not documented | not measured | figma |
| Primary label | `Text/Forms/Label-Primary` | not documented | not measured | figma |
| Secondary label / supporting text | `Text/Forms/Label-Secondary` | not documented | not measured | figma |
| Error border | `Border/Variants/Destructive` | not documented | not measured | figma |
| Error icon | `Icon/Destructive` | not documented | not measured | figma |
| Error variant text color present | `Text/Variant/Destructive` | not documented | not measured | figma |
| Warning icon | `Status/Warning/Dark` | not documented | not measured | figma |
| Disabled shell | `Background/Forms/Disabled` | not documented | not measured | figma |
| Disabled text | `Text/Level/Disabled` | not documented | not measured | figma |
| Read-only shell | `Background/Forms/Disabled` | not documented | not measured | figma |
| Read-only border | `Border/Variants/Light` | not documented | not measured | figma |
| Read-only variant primary text color present | `Text/Level/Primary` | not documented | not measured | figma |

- Must not hard-code hex values.
- Must not assume the warning variant has an error border; Figma shows the default border and warning icon.
- Must not infer combined focus/error or disabled/error precedence from standalone variants.

## Library maintainer notes

- Must verify compiled text input and FormMixin source against manifest, including property reflection and API version.
- Must confirm Storybook `warning` usage versus absent manifest declaration.
- Must verify size-specific typography, fixed radius and exact CSS token mappings before claiming Figma parity.
- Design must correct the Figma `.Input Base` horizontal padding binding from `Density / Page / section-gap-M` to `Spacing / spacer-16` and confirm the change. Storybook already matches the `16px` target for all sizes; no engineering horizontal-padding sizing change is requested. UI must verify the exact CSS token mapping and independence from inherited density.
- Must verify the Figma character counter and any implementation behavior tied to maximum length.
- Must update Figma internal spacing bindings from `density-XS` to Component Size `Gap` (L/M `8px`, S/XS `4px`); UI must verify runtime parity and address only actual mismatches. At a fixed size, internal gaps must not change with density. Validation-message gap mapping is a proposed design target; verify implementation before claiming parity.
- Must reconcile observed XS height and L/XS line-height differences against the Figma targets; confirm internal CSS overrides and final computed styles.

## Acceptance criteria

#### Text entry and validation

| Given | When | Expected result | Status |
|---|---|---|---|
| Enabled labeled input | User enters text | Value is displayed and `on-input` exposes the string value | verified |
| Disabled input | User attempts edit | Value does not change | figma |
| Read-only input | User attempts edit | Displayed value does not change | figma |
| Empty input | User views the field | Label remains identifiable; placeholder appears when provided | figma |
| Password input | User views field | Password presentation includes shipped visibility control | observed |
| Required field left empty | Validation is triggered | Error reporting and timing match verified native/mixin behavior once established | gap |
| Warning and error together | Both messages are configured | Expected precedence not yet defined; test pending | gap |
| Keyboard-only user | User navigates field and controls | Focus remains visible and editing works; exact tab order pending verification | gap |
| Loading operation | App awaits a response | No loading API is established for Text Input; app handles loading externally | gap |

#### Text input visual QA

| Given | When | Expected result | Status |
|---|---|---|---|
| L Figma base | QA inspects shell | Height `56px`, radius `4px`, vertical padding `16px` | figma |
| Design-confirmed input proportions (target) | Density changes Comfort / Compact / Dense at each fixed component size, with available width and content held constant | Height, padding, radius, typography and internal gaps remain unchanged | figma |
| Design-confirmed internal gaps (target) | Size changes L / M / S / XS in each density mode | Label-to-input, input-to-caption/counter, icon-to-input-text and trailing-icon gaps resolve to `8px` / `8px` / `4px` / `4px` regardless of density | figma |
| Proposed validation-message gap (target; runtime verification pending) | Validation message is visible for each size and density mode | Input-to-validation-message gap follows Component Size `Gap`: L/M `8px`, S/XS `4px` | figma |
| Design-confirmed horizontal padding (target) | QA checks every L / M / S / XS and Comfort / Compact / Dense combination | Horizontal padding is `16px` in all 12 combinations; Figma binding is `Spacing / spacer-16` | figma |
| Storybook horizontal padding (existing behavior) | Owner checks all four sizes in Storybook | All four sizes use `16px` horizontal padding; density cross-check and exact CSS token mapping remain unverified | observed |
| Design-confirmed shell radius (target) | Size changes | Radius remains `4px` | figma |
| Parent form with density-responsive spacing (target) | Parent density changes while Text Input size is held fixed | Spacing between fields follows the parent layout density mapping; individual control proportions remain unchanged | figma |
| User-relevant character limit | User edits a constrained value | Visible character count reflects current length and maximum; runtime support pending | figma |
| Figma error/warning variants | QA inspects standalone states | Error uses destructive border/icon; warning has warning icon and default border | figma |
| Figma size modes | QA inspects input value | Font and line height match Figma Component Size targets; actual code parity remains open | figma |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
|---|---|---|---|---|
| TI-01 | Published versions, import resolution, reflected attributes and FormMixin implementation not verified | Must use documented manifest attributes and Storybook import; must not invent reflected properties or inherited methods | gap | UI |
| TI-02 | Event propagation, clear and programmatic event behavior not verified | Must listen on host; must not depend on bubbling or synthetic notification | gap | UI |
| TI-03 | Validation timing, warning activation/precedence, form reset and submission behavior not verified | Must not assume warning blocks submission or fabricate a warning API | gap | UI |
| TI-04 | Native default label/ARIA markup observed; state-specific associations, announcements and focus order unverified | Must supply meaningful label and test accessibility; must not add guessed ARIA forwarding attributes | gap | UI |
| TI-05 | Design parity: Figma `.Input Base` incorrectly uses `Density / Page / section-gap-M` (Comfort/Compact/Dense `16px` / `8px` / `8px`); correction to `Spacing / spacer-16` pending confirmation. Current Figma internal gaps use `density-XS`; approved target uses Component Size `Gap`. Proposed validation-message spacing requires implementation verification. Storybook horizontal padding already matches `16px` across all four sizes; no engineering sizing change requested for horizontal padding. Exact CSS token mappings, density independence and internal gap parity unverified; observed XS height and L/XS line-height differences remain open | Must use shipped size configuration; must not use page density tokens, generic Component Size Horizontal Padding or hard-coded values for field horizontal padding; must not use custom CSS to simulate unsupported size/density variations. Must use parent density for layout spacing and preserve individual control proportions | gap | Design: Figma binding corrections; UI: verification and actual parity mismatches only |
| TI-06 | Counter design requirement confirmed; Storybook DOM includes a supporting row but display trigger and API unverified | Must not invent counter or filled attributes; use documented caption and constraints only | gap | UI / Design |
| TI-07 | Label/caption/counter sizing not yet implemented in Figma or Storybook; exact supporting typography pending | Must not impose foundation values as component-specific CSS | gap | Design |
| TI-08 | Required/optional indicator policy and tooltip composition unverified | Must use documented label/required API and avoid custom markers or tooltip internals until confirmed | gap | Design / UI |
| TI-09 | Clear control conditions, password toggle focus and disabled/readonly interactions unverified | Must rely on built-in controls; must not recreate controls | gap | UI |
| TI-10 | No loading state API documented | Must manage operation loading outside the input | gap | UI |
| TI-11 | Live GitBook and Storybook/Figma pages unavailable during review | Must treat attached evidence as snapshot; must not claim current runtime verification | gap | Design / UI |

## References

- Design owner confirmations, 2026-12-14: reusable Component Size/Density principle, incorrect Figma `.Input Base` horizontal-padding binding and resolved values, fixed `Spacing / spacer-16` target, Storybook horizontal padding confirmed across all four sizes, and proposed validation-message gap mapping.

- Design owner confirmations and six supplied Figma/Storybook inspector screenshots, 2026-12-09: fixed radius and padding, size-specific CSS declarations, current internal density bindings and approved Component Size Gap target, supporting typography status and character count requirement.

- Supplied `custom-elements(5).json`: declaration `src/components/reusable/textInput/textInput.ts`; index export `src/components/reusable/textInput/index.ts`.
- Supplied `Text input screens.zip`: Storybook screenshots 1–17 (documentation and examples); Figma screenshots 1–21 (base bindings, variants, semantic colors, icons and typography).
- Supplied `Component Size.zip`, `Density.zip`, `Themes.zip`: exported Figma collections; foundation values are design evidence, not proof of compiled CSS.
- [Storybook](https://shidoka-applications.netlify.app/?path=/docs/components-form-inputs-text-input--docs&args=size:sm)
- [GitBook](https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/form-inputs/text-inputs)
- [Figma](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?node-id=32615-114390)
- Live pages could not be retrieved; package versions are not established by the supplied manifest. Status remains draft.
