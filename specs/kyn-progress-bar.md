---
id: kyn-progress-bar
type: component
title: Progress Bar
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/progressBar"
owner: Diana
last-reviewed: 2026-12-14
links:
  storybook: https://shidoka-applications.netlify.app/?path=/docs/components-feedback-status-progress-bar--docs
  gitbook: https://kyndryl.gitbook.io/shidoka-design-system/components/feedback-and-status/progress-bar
  figma: https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=19723-26869&t=92ciebiMmsjnnQdv-1
aliases: [progress bar, determinate progress, indeterminate progress, upload progress, task completion]
related: []
---

# Progress Bar

## Usage

### Purpose

A progress bar tells people which task is running and how much work has finished.

### When to use

- **Should** place the bar near the affected action or content when work is likely to take more than `3s` (GitBook guidance).
- **Must** use reliable progress data and a stable positive total. **Should** normalize progress to a scale of `0` to `100` to avoid inconsistent visual and accessible values.
- **Must** use the task result to determine completion. **Must not** send the maximum until success is confirmed.

### When not to use

- **Should** omit feedback for instantaneous work or use a spinner for a short wait.
- **Should** use a labeled loader for unknown totals until the library confirms a persistent indeterminate configuration.

### Content rules

- **Must** name the task or affected item. **May** visually hide the label when adjacent text already identifies the task.
- **Should** keep supporting text to one short line. **Should** explain what happened and how to recover when a task fails.
- **Must not** put essential status information only in a tooltip.

### Composition

- **Must** configure one `kyn-progress-bar` per tracked task. No child is required.
- **Must** keep the bar independent of Density and Component Size. **May** vary surrounding layout spacing.
- **May** place a `kyn-tooltip` in `slot="unnamed"` beside a visible label. **Must not** hide a label containing an interactive tooltip because the label wrapper is visually clipped.

### Behavior handled by the component

The published component animates progress toward the supplied value. Active progress reaching the maximum switches to success. Explicit warning and error take priority. The active percentage requires the inline loader. The spinner can appear alone. Success, warning and error use status icons. Custom helper text takes precedence over generated counts.

**Must not rebuild or restyle: label row, percentage, inline loader, status icons, track, animated fill or helper text.**

### Accessibility

| Published behavior | Source | Status |
| --- | --- | --- |
| The inner container has `role="progressbar"`, an ID and an `aria-label` from the label string. The visual label uses the same ID in `for`. | `renderProgressBar`, `renderProgressBarLabel` | verified |
| `aria-valuemin` uses the supplied value or `0`. `aria-valuemax` uses the maximum or `100`. | `renderProgressBar` | verified |
| `aria-valuenow` uses animated progress while active and the maximum otherwise. `aria-valuetext` appends `% complete` to that raw quantity. Numeric attributes remain present in the indeterminate branch. | `renderProgressBar` | verified |
| The bar adds no keyboard handlers, tab stop or live region. Helper text is a sibling with no explicit description link. | Published render templates | verified |

- **Must** provide a nonempty accessible label and a unique, stable progress ID.
- **Must** communicate failures and warnings in accessible task text outside the bar so a reported maximum cannot obscure the actual outcome.
- **Must not** move focus to the bar during updates or assume the helper is announced automatically.

### Examples

#### Example: Measured progress with an active percentage

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/progressBar';

const upload = document.createElement('kyn-progress-bar');
Object.assign(upload, {
  progressBarId: 'report-upload',
  label: 'Uploading report',
  value: 65,
  max: 100,
  showInlineLoadStatus: true,
  helperText: '13 of 20 MB uploaded'
});
document.body.append(upload);
```

#### Example: Failed operation with accessible task feedback

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/progressBar';

const message = document.createElement('p');
message.textContent = 'Backup failed at 22%. Check your connection and retry.';
const backup = document.createElement('kyn-progress-bar');
Object.assign(backup, {
  progressBarId: 'project-backup',
  label: 'Project backup',
  status: 'error',
  value: 22,
  max: 100
});
document.body.append(backup, message);
```

### Common mistakes

| Common mistake | Correct usage | Status |
| --- | --- | --- |
| Using `helperTxt` from GitBook | **Must** set `helperText`. | verified |
| Treating `unnamed` as a default slot | **Must** assign `slot="unnamed"` to tooltip content. | verified |
| Expecting an active percentage with the loader off | **Must** enable `showInlineLoadStatus` and leave `hidePercentageValue` false for active numeric feedback. | verified |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/progressBar';
```

### `kyn-progress-bar` properties

The supplied manifest and package declaration provide the field names, defaults and attribute spelling. Published Lit decorators do not enable reflection. Effects come from the published render and update methods.

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `showInlineLoadStatus` | `boolean` | `false` | `showInlineLoadStatus` | No | verified | Shows the active spinner and eligible percentage. |
| `showActiveHelperText` | `boolean` | `false` | `showActiveHelperText` | No | verified | Enables generated counts when custom text is empty and progress is determinate. |
| `progressBarId` | `string` | `''` | `progressBarId` | No | verified | Sets the inner ID and label target. |
| `status` | `'active' \| 'success' \| 'warning' \| 'error'` | `'active'` | `status` | No | verified | Selects the state. Active progress at the maximum resolves to success. |
| `value` | `number \| null` | `null` | `value` | No | verified | Sets the animation target. Active null input can advance to the maximum. |
| `max` | `number` | `100` | `max` | No | verified | Sets the total used for the rounded percentage. |
| `label` | `string` | `''` | `label` | No | verified | Supplies visible text and the accessible name. |
| `helperText` | `string` | `''` | `helperText` | No | verified | Overrides the generated helper in any state. |
| `unit` | `string` | `''` | `unit` | No | verified | Appends a suffix to both generated quantities. |
| `hideLabel` | `boolean` | `false` | `hideLabel` | No | verified | Visually clips the label and its slot. |
| `hidePercentageValue` | `boolean` | `false` | `hidePercentageValue` | No | verified | Suppresses the readout while retaining eligible icons or loader. |

### `kyn-progress-bar` slots

| Slot | Content | Status |
| --- | --- | --- |
| `unnamed` | Named slot inside the label after its text. Storybook supplies a `kyn-tooltip` with an `anchor` child. | verified |

### Events

None. The manifest and compiled class expose no component-specific events.

### Properties on multiple elements

None.

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Vertical gaps around track | Fixed | `8px` | `8px` | `8px` | verified |
| Icons and inline loader | Fixed | `16px` | `16px` | `16px` | figma |

**Must** verify that Density and Component Size changes leave spacing, icon sizes, track height and typography unchanged.

### Layout and spacing

| Part | Reference | Status |
| --- | --- | --- |
| Host and header | Inline block at `100%` width. Header vertically centers label and trailing status with space between. | verified |
| Track | `4px` high with `4px` radius and `8px` vertical margins. Active fill has a square trailing edge. | verified |
| Track radius | Figma 5 binds `Radius/radius-XS` to `4px`. Code uses a literal. | figma |
| Header details | Label to tooltip and percentage to icon gaps are `8px`. Status area has `2px` right padding. | verified |
| Indeterminate styling | A `55px` segment moves back and forth over `3s` per cycle when the indeterminate class applies. | verified |
| All icons and inline loader | Diana confirmed `16px` square. Figma 7 shows the Small loader. | figma |
| Sample dimensions | Figma 3 shows `280px` fill width and `54px` hug height. Figma 7-8 show a `16px` square loader and success icon. | observed |

**Must not** set explicit host heights, sample widths or icon overrides from screenshot measurements.

### Typography

Storybook inspector captures confirm label and helper styles. Percentage typography comes from published styles. Figma style names remain unverified.

| Part | Published Applications and Foundation styles | Status |
| --- | --- | --- |
| Label | Roboto, Utility 2, medium (`500`), `0.875rem` / `1.125rem`. | verified |
| Percentage | Roboto, Utility 3, regular (`400`), `0.75rem`. Line height is `1` at the base and `1rem` from `42rem`. | verified |
| Helper | Roboto, Utility 3, regular (`400`), `0.75rem` with `16px` line height and fixed `16px` box. | verified |

### States and tokens

Figma 4 lists selection colors for the track set. The selection does not establish individual layer bindings. Published CSS and Figma evidence are recorded separately.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Track background | Layer unconfirmed | `--kd-color-background-loader-bar-secondary` | n/a | verified |
| Active and indeterminate fill | Layer unconfirmed | `--kd-color-background-loader-bar-primary` | n/a | verified |
| Success fill and icon | Layer unconfirmed | `--kd-color-status-success-dark` | n/a | verified |
| Warning fill and icon | Layer unconfirmed | `--kd-color-status-warning-dark` | n/a | verified |
| Error fill and icon, design target | `Icon/Destructive` | `--kd-color-icon-destructive` exists in Foundation. Adoption pending. | n/a | figma |
| Error fill and icon, published | Design target differs | `--kd-color-status-error-dark` | n/a | verified |
| Label | Layer unconfirmed | `--kd-color-text-forms-label-primary` | n/a | verified |
| Percentage and non-error helper | Layer unconfirmed | `--kd-color-text-level-secondary` | n/a | verified |
| Error helper | Layer unconfirmed | `--kd-color-text-variant-destructive` | n/a | verified |
| Track set selection | `Background/Loader/Bar/Primary`, `Background/Loader/Bar/Secondary`, `Status/Success/Dark`, `Status/Warning/Dark`, `Icon/Destructive` | Layer mapping unconfirmed | Figma 4 | figma |
| Error color comparison, Light / Dark | `Icon/Destructive` | No binding inferred | `#CC1800` / `#FF6B57` | observed |
| Error color comparison, Light / Dark | `Status/Error/Dark` | Theme export only | `#891000` / `#FF9688` | observed |

**Must not** hard-code hex values. **Should** check both Light and Dark themes. Wireframe export availability alone does not establish component support.

## Library maintainer notes

- **Must** update the error fill and icon to `--kd-color-icon-destructive` in the shared component. **Must** preserve the error helper color and unfilled track. **Should** check the Storybook Error story in Light first, the primary Kyndryl Bridge theme, then Dark.

- **Should** test omitted and null values against the Indeterminate story. Active rendering reads numeric internal progress initialized to zero. The animation targets the maximum when the input is null.
- **Should** test a warning or error at `25` of `200`. The fill uses raw `25%`, the rounded readout reaches `13%`, and accessible text reports `200% complete`.
- **Should** review minimum, current value, unit conversion and indeterminate semantics together. **Should** test a maximum-only update because only status and value changes restart progress.
- **Should** confirm whether generated counts should remain visible outside the active state. The helper method has no active-only guard.

## Acceptance criteria

#### Determinate progress and outcomes

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| One task at `0` of `100` | The active loader is enabled | The empty track, spinner and `0%` appear. | verified |
| Active progress at `65` of `100` | Animation settles with default visibility settings | The fill reaches `65%`. The spinner and numeric readout are absent. | verified |
| Active loader enabled | Percentage is hidden | The spinner remains without a number. | verified |
| Active progress reaches the maximum | No warning or error overrides completion | A success icon replaces the loader and the track is full. | verified |
| Warning at `70` or error at `22` of `100` | Animation settles | The corresponding icon appears with `70%` or `22%`. The helper shows supplied text. | verified |
| Generated helper enabled with `unit="MB"` | A custom message is supplied | The custom message replaces the count. | verified |
| A task has no measurable total | The application uses the fallback | A labeled loader appears without a fabricated completion estimate. | gap |

#### Progress Bar visual QA

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Label, track, helper and status indicator | Parent Density or Component Size changes | Both vertical gaps remain `8px`, the track stays `4px` high and icons and loader remain `16px` square. Typography is unchanged. | figma |
| The Error story | Light and Dark are inspected | The target fill and error icon match `Icon/Destructive` in each theme. The published version still uses `Status/Error/Dark`. | gap |

#### Accessibility and interaction

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| A named bar with a visually hidden label | The inner progress role is inspected | The accessible label retains the task name. | verified |
| A bar without slotted controls | A user tabs through the page | The bar adds no focus stop. | verified |
| A disabled initiating control | Its task continues | The bar exposes no disabled property or user action. | verified |
| A task fails before completion | Accessible task feedback is inspected | The application states the actual failure and progress independently of the bar's reported maximum. | gap |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| PB-01 | Persistent indeterminate configuration is unconfirmed despite Storybook 7. | **Must not** rely on omitted or null progress for unknown work. **Should** use a labeled loader. | gap | Library |
| PB-02 | Minimum follows input, non-active values report the maximum and raw units are announced as percentages. | **Must** provide independent accessible task feedback for misleading values. **Must not** patch shadow DOM. | gap | Library |
| PB-03 | Warning and error widths use raw percentages. A maximum-only change does not restart animation. | **Should** keep `max` at `100` and update normalized `value` from the task. | gap | Library |
| PB-05 | Error fill and icon use `Status/Error/Dark`. The confirmed target is `Icon/Destructive`. | **Must** retain shipped styles until the library fix. **Must not** override colors locally. | gap | Library / Storybook |

## References

- Supplied `custom-elements(9).json` and Applications `2.124.2` package manifest, `src/components/reusable/progressBar/progressBar.ts` declaration.
- Published Applications `2.124.2`, `components/reusable/progressBar/index.js` and `progressBar.js` including embedded styles. Foundation `2.8.21`, published CSS. Versions follow the supplied prompt.
- [Storybook](https://shidoka-applications.netlify.app/?path=/docs/components-feedback-status-progress-bar--docs) and supplied Storybook captures 1-10, including controls and story source. Story index checked. Runtime interactions were not tested.
- [GitBook](https://kyndryl.gitbook.io/shidoka-design-system/components/feedback-and-status/progress-bar) for usage, content and states.
- [Figma](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=19723-26869&t=92ciebiMmsjnnQdv-1) via supplied Figma captures 1-8. Theme exports in `Themes(4).zip` provide color references, not layer bindings.
- Diana, 2026-12-14, confirmed design requirements for sizing, spacing and error color. Design targets pending implementation checks use the `figma` status. Additional Storybook inspector captures from 13:12 document typography.
