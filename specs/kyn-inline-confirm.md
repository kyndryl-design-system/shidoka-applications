---
id: kyn-inline-confirm
type: component
title: Inline Confirm
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: "2.124.2"
foundation-version: "2.8.21"
module: "@kyndryl-design-system/shidoka-applications/components/reusable/inlineConfirm"
owner: Diana
last-reviewed: 2026-12-23
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-buttons-actions-inline-confirm--docs"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/buttons-and-actions/inline-confirm#themes"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=30758-45249&t=IDwgoafk49HKSzog-1"
aliases: ["inline confirmation", "inline delete action", "confirm and cancel", "chat history deletion"]
related: []
---

# Inline Confirm

## Usage

### Purpose

Inline Confirm lets a user confirm or cancel one action while keeping the affected item in view. The app owns the operation and its outcome.

### When to use

- **Should** use Inline Confirm for a quick decision whose consequences are clear from context, such as deleting one chat or archiving a shared conversation that remains recoverable.
- **Should** use the same confirmation pattern for equivalent actions in a flow.
- **Should** reserve non-destructive confirmation for a meaningful consequence, such as removing a conversation from the entire team's active queue while preserving its history.

### When not to use

- **Should** use a modal when risk or complexity requires an explanation before the user commits.
- **Should** use a form or wizard when the decision requires additional input or several steps.
- **Should** use a regular Button for an action that needs no confirmation.

### Content rules

- **Must** name the action and distinguish the affected item in repeated controls.
- **Should** use an outcome verb such as `Delete` or `Archive` for confirmation. **Should not** use `Yes` or `OK`.
- **Must** provide localized, nonempty names for the trigger, confirmation and cancellation controls. The labels are accessible names and titles, not visible button copy.

### Composition

- **Must** provide a noninteractive trigger icon as direct, unnamed content. The trigger has no fallback artwork.
- **May** supply a decorative confirmation icon when it clarifies the action. Without a custom confirmation icon, the built-in check appears even for destructive actions. The Storybook delete example supplies a trash icon explicitly.
- **Must not** nest buttons or links inside the icon slots. The library supplies all three buttons.
- **Should** choose the opening direction that keeps both choices visible within the parent.

### Behavior handled by the component

The trigger toggles an animated pair of icon buttons. Cancel occupies the trigger position. Confirm slides to the left by default or to the right when configured. Cancel closes the pair without requesting the operation. Confirm initiates closing and dispatches the confirmation event.

- **Must** start the app operation only from the confirmation event on the relevant instance. A click on the host can also originate from opening or canceling.
- **Must** keep pending work, duplicate-request protection, error feedback and successful removal in app state.
- **Must not rebuild or restyle: the trigger, Cancel, Confirm, focus treatment, spacing or transition.**

### Accessibility

| Responsibility | Behavior or requirement | Status |
| --- | --- | --- |
| Button names | Inline Confirm passes descriptions to `kyn-button`, which sets `aria-label` and `title` on its native `button`. | verified |
| Disclosure | The anchor `kyn-button` host carries `aria-controls="confirmation"` and `aria-expanded` reflecting open state. The wrapper has `id="confirmation"`. | verified |
| Focus | Opening schedules focus on Cancel. Closing schedules focus on the anchor. Button delegates focus into its shadow root. | verified |
| Keyboard | Native buttons support activation with `Enter` and `Space`. Cancel precedes Confirm in DOM order in both directions. Inline Confirm has no dedicated `Escape` handler. | verified |
| Runtime accessibility | The anchor fades to zero opacity while open. Keyboard traversal of the faded anchor and announcement of host disclosure attributes on the nested button remain untested. | gap |

- **Must** keep decorative icons out of the accessible name and supply meaningful button descriptions.
- **Must** provide a logical focus destination if the app removes the trigger after success. Library focus return depends on the trigger remaining mounted.
- **Must not** add a second disclosure control, custom focus trap or duplicate keyboard activation.

### Examples

#### Example: Delete one chat with a custom confirmation icon

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/inlineConfirm';

export function addDeleteAction(container, chat, trashIcon, deleteChat, reportError, nextFocus) {
  const control = document.createElement('kyn-inline-confirm');
  control.destructive = true;
  control.anchorText = `Delete chat: ${chat.title}`;
  control.confirmText = `Confirm deletion of ${chat.title}`;
  control.cancelText = 'Cancel deletion';
  const trigger = trashIcon.cloneNode(true);
  trigger.removeAttribute('slot');
  trigger.setAttribute('aria-hidden', 'true');
  const confirm = trigger.cloneNode(true);
  confirm.slot = 'confirmIcon';
  control.append(trigger, confirm);
  let pending = false;
  control.addEventListener('on-confirm', async () => {
    if (pending) return;
    pending = true;
    try {
      await deleteChat(chat.id);
      control.remove();
      nextFocus.focus();
    } catch (error) {
      pending = false;
      reportError(error);
    }
  });
  container.append(control);
}
```

#### Example: Open right and use the default check for a local archive action

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/inlineConfirm';

export function addArchiveAction(container, item, archiveIcon, markArchived) {
  const control = document.createElement('kyn-inline-confirm');
  control.openRight = true;
  control.anchorText = `Archive ${item.name}`;
  control.confirmText = `Confirm archive of ${item.name}`;
  control.cancelText = 'Cancel archive';
  const icon = archiveIcon.cloneNode(true);
  icon.removeAttribute('slot');
  icon.setAttribute('aria-hidden', 'true');
  control.append(icon);
  control.addEventListener('on-confirm', () => markArchived(item.id));
  container.append(control);
}
```

### Common mistakes

| Common mistake | Correct usage | Status |
| --- | --- | --- |
| Listening for a bubbling confirmation on a list | **Must** attach the listener directly to each `kyn-inline-confirm`. | verified |
| Treating the default slot as a text label | **Must** supply an icon and a meaningful `anchorText`. | verified |
| Expecting `destructive` to select a trash icon | **Must** supply `confirmIcon` when a trash icon is required. | verified |
| Passing `destructive="false"` | **Must** omit the Boolean attribute or set the JavaScript property to `false`. | verified |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/inlineConfirm';
```

### `kyn-inline-confirm` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `destructive` | `boolean` | `false` | `destructive` | No | verified | Selects `secondary-destructive` instead of `primary` for Confirm. |
| `anchorText` | `string` | `''` | `anchorText` | No | verified | Trigger description. **Must** supply a nonempty name. |
| `confirmText` | `string` | `'Confirm'` | `confirmText` | No | verified | Confirm description. |
| `cancelText` | `string` | `'Cancel'` | `cancelText` | No | verified | Cancel description. |
| `openRight` | `boolean` | `false` | `openRight` | No | verified | Moves Confirm to the right of Cancel. Does not open the component. |

### `kyn-inline-confirm` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (manifest `unnamed`) | Trigger icon, no fallback. **Must** omit the `slot` attribute. | verified |
| `confirmIcon` | Optional confirmation artwork replacing the default check. | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-inline-confirm` | `on-confirm` | `{ origEvent: CustomEvent }` wrapping the child Button's `on-click`. The native click is nested at `detail.origEvent.detail.origEvent`. | `false` / `true`, cancelable `true` | Confirm activation, including a click dispatched through the inner button. Opening, Cancel and property changes do not emit it. | Directly on `kyn-inline-confirm` | verified |

| Event contract | Consumer implication | Status |
| --- | --- | --- |
| Manifest and Storybook describe `origEvent` as `PointerEvent`. The compiled handler passes the Button event instead. | **Must not** depend on pointer fields or the nested event structure. **Should** capture the item identifier in the listener. | gap |
| Closing begins before dispatch and the handler ignores the dispatch result. | **Must not** rely on `preventDefault()` to keep the choices open. | verified |

### Properties on multiple elements

None.

## Visual QA reference

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Current internal Button size | Fixed `small` in the template | `small` | `small` | `small` | verified |
| Current pair gap | Literal CSS gap | `8px` | `8px` | `8px` | verified |
| Design, fixed Component Size | `S` | `32px` | `32px` | `32px` | figma |
| Design, fixed pair gap | `spacer-8` | `8px` | `8px` | `8px` | figma |

- **Must** keep Inline Confirm independent of density. The surrounding layout may change spacing without resizing the controls or changing the pair gap.

### Layout and spacing

| Subject | Reference | Status |
| --- | --- | --- |
| Trigger and expanded pair | Figma Component Size `S`. The exported `Height` aliases `Height/height-S` at `32px`. | figma |
| Space between Cancel and Confirm | Figma auto layout uses `spacer-8` at `8px`. | figma |
| Captured artwork | Trigger `32px` × `32px`, expanded pair `72px` × `32px`. **Must not** set explicit dimensions from the screenshots. | observed |
| Small icon Button | Button CSS specifies `32px` × `32px`, `6px` padding and `4px` corner radius. | verified |
| Wrapper | Inline block with `42px` reserved on the opening side. The pair is absolutely positioned with an `8px` gap. Reserved padding is distinct from the gap. | verified |
| Motion | Opening uses `800ms`, closing uses `300ms`. The anchor fades and Confirm slides in the configured direction. | verified |

### Typography

| Subject | Reference | Status |
| --- | --- | --- |
| Visible text | The template renders icon controls only. No visible label typography is exposed. | verified |

### States and tokens

| Element/state | Figma variable or variant | CSS custom property or implementation | Observed value | Status |
| --- | --- | --- | --- | --- |
| Trigger | `Ghost` | `ghost` | Trash icon in delete example | verified |
| Default icon color | Button variable `Label/Default` | Resolved by each Button variant | The same local name can resolve to different colors | figma |
| Cancel | `Ghost` | `ghost` | Close icon | verified |
| Destructive Confirm, confirmed design | `Error: Primary` | Exact fill alias unverified | Trash icon in delete example | figma |
| Updated selection colors | Visible prefix `Background/Button/Secondary/Destructive` | Full path and selected layer unverified | Selection includes multiple colors | observed |
| Destructive Confirm, implementation | Design requires `Error: Primary` | `secondary-destructive` | Custom artwork optional | verified |
| Standard Confirm, implementation | Design gap, no Figma example | `primary` | Default check | verified |

The following state references describe the published Button styles used by Inline Confirm. Theme paths identify corresponding exported values where available. A matching path does not establish a Figma instance binding.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Trigger and Cancel / Default / `color` | `Text/Link/Level/Default` | `--kd-color-text-link-level-default` | - | verified |
| Trigger and Cancel / Hover / `background-color` | `Background/Button/Ghost/State/Hover` | `--kd-color-background-button-ghost-state-hover` | - | verified |
| Trigger and Cancel / Pressed / `background-color` | `Background/Button/Ghost/State/Pressed` | `--kd-color-background-button-ghost-state-pressed` | - | verified |
| Trigger and Cancel / Pressed / `color` | `Text/Button/Dark/Primary` | `--kd-color-text-button-dark-primary` | - | verified |
| Trigger and Cancel / Focus / `background-color` | `Background/Button/Ghost/State/Hover` | `--kd-color-background-button-ghost-state-hover` | - | verified |
| Trigger and Cancel / Focus / `border` | No matching export | `--kd-color-background-page-dashboard-dashboard-default` | - | verified |
| Trigger and Cancel / Focus / `color` | `Text/Button/Light/Primary` | `--kd-color-text-button-light-primary` | - | verified |
| Trigger and Cancel / Focus / `box-shadow` | No matching export | `--kd-color-button-tertiary-state-focused` | CSS fallback present | verified |
| Standard Confirm / Default / `background-color` | `Background/Button/Primary/State/Default` | `--kd-color-background-button-primary-state-default` | - | verified |
| Standard Confirm / Default / `color` | `Text/Button/Dark/Primary` | `--kd-color-text-button-dark-primary` | - | verified |
| Standard Confirm / Hover / `background-color` | `Background/Button/Primary/State/Hover` | `--kd-color-background-button-primary-state-hover` | - | verified |
| Standard Confirm / Pressed / `background-color` | `Background/Button/Primary/State/Pressed` | `--kd-color-background-button-primary-state-pressed` | - | verified |
| Standard Confirm / Focus / `outline-color` | `Border/Button/Primary/State/Focused` | `--kd-color-border-button-primary-state-focused` | - | verified |
| Destructive Confirm / Default / `background-color` | `Background/Button/Secondary/Destructive/Default` | `--kd-color-background-button-secondary-destructive-default` | - | verified |
| Destructive Confirm / Default / `color` | `Text/Level/Primary` | `--kd-color-text-level-primary` | - | verified |
| Destructive Confirm / Hover / `background-color` | `Background/Button/Secondary/Destructive/Hover` | `--kd-color-background-button-secondary-destructive-hover` | - | verified |
| Destructive Confirm / Pressed / `background-color` | `Background/Button/Secondary/Destructive/Pressed` | `--kd-color-background-button-secondary-destructive-pressed` | - | verified |
| Destructive Confirm / Focus / `outline-color` | `Border/Button/Primary/Destructive/Default` | `--kd-color-border-button-primary-destructive-default` | - | verified |

- **Must** compare the default Light theme and Dark theme using the active Button styles.
- **Must not** hard-code hex values or infer equivalent semantic tokens from similar colors.

## Library maintainer notes

- **Should** reconcile the manifest and Storybook payload type with the dispatched Button event. A contract change needs compatibility review.
- **Should** align destructive Confirm with the confirmed `Error: Primary` Button variant. Trigger and Cancel already match `Ghost`.
- **Should** test focus delegation, reverse tabbing onto the transparent anchor and disclosure announcements in the accessibility tree. The compiled template places disclosure attributes on the Button host.
- **Should** check Ghost focus border and shadow aliases against both theme exports. The compiled shadow declaration includes a fallback.
- **Should** review the fixed pair gap against the Figma spacing binding. The numeric values match. The compiled CSS uses a literal.

## Acceptance criteria

#### Inline Confirm activation and direction

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| One closed instance | The trigger is activated | The choices appear without an operation. Cancel occupies the trigger position and Confirm appears to its left. | verified |
| `openRight` is `true` | The trigger is activated | Confirm appears to the right of Cancel. | verified |
| An open instance | Cancel is activated | The trigger returns and no `on-confirm` fires. | verified |
| An open instance | Confirm is activated once | Closing begins and the instance emits one `on-confirm`. A parent bubble listener receives none. | verified |
| No custom confirmation icon | The choices appear | Confirm displays the built-in check, including in destructive mode. | verified |
| A custom `confirmIcon` is provided | The choices appear | The supplied artwork replaces the check. | verified |

#### Inline Confirm keyboard and accessibility

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Three distinct descriptions | Native buttons are inspected | Each has the corresponding accessible label and title. | verified |
| A keyboard user on the trigger | The trigger is activated with `Enter` or `Space` | Focus is requested on Cancel. The anchor host reports `aria-expanded="true"`. | verified |
| The trigger remains mounted | Cancel or Confirm closes the pair | Focus is requested on the trigger and its host reports `aria-expanded="false"`. | verified |
| The pair is open | QA navigates forward and backward with a screen reader | The faded trigger does not create an invisible focus stop and disclosure state is announced. Runtime validation pending. | gap |

#### Inline Confirm visual parity

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Current package, either direction | The pair opens | Both buttons use `small` with an `8px` gap. | verified |
| Any supported density | The surrounding density changes | Controls remain `S` with the `spacer-8` gap. Default icons use the respective Button's `Label/Default` variable. | figma |
| Storybook delete example | The pair opens with a trash icon supplied in `confirmIcon` | The trash icon replaces the fallback check. | verified |
| Destructive design | The trigger opens the choices | Trigger and Cancel use `Ghost`. Only destructive Confirm uses `Error: Primary`. | figma |
| Published destructive configuration | The pair opens | Confirm uses `secondary-destructive` and Cancel uses `ghost`. | verified |

#### Inline Confirm application integration

| Given | When | Expected result |
| --- | --- | --- |
| No eligible items or an unavailable action | The app renders the list | No actionable trigger is mounted for an unavailable operation. |
| Several eligible items | One item is confirmed | Only the captured item identifier reaches the operation. |
| A pending request | The user confirms the same item again | The app starts no duplicate request. |
| A failed request | The app reports the error | The affected item remains available for retry. |
| Removal succeeds | The focused item disappears | Focus reaches a remaining logical control. |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| IC-01 | Implementation gap. Destructive Confirm uses `secondary-destructive` while the confirmed design requires `Error: Primary`. | **Must** use `destructive` for destructive actions and retain the shipped styling until the library updates it. **Must not** substitute buttons or override internal CSS. | gap | Library |
| IC-02 | Design gap. The non-destructive configuration and fallback check are supported in code but lack a supplied Figma example. | **May** use the existing standard configuration for a justified confirmation. **Must not** create a new variant or require a custom icon. | gap | Design follow-up after PTO |
| IC-03 | The documented pointer payload conflicts with the emitted Button wrapper. | **Must** use a direct confirmation listener with app-owned item identity. **Must not** depend on pointer fields. | gap | Library and docs |
| IC-04 | Keyboard traversal of the faded anchor and native disclosure announcement need runtime validation. | **Must** test the intended keyboard and assistive technology flow before release. **Must not** patch shadow DOM. | gap | Library accessibility QA |
| IC-05 | Global bindings for the captured local fills and two Ghost focus references are unconfirmed. | **Must** inherit Button theme styles. **Must not** create token aliases or copy raw colors. | gap | Design and foundation |
| IC-06 | No public disabled, loading or error state exists in the manifest. | **Must** gate unavailable actions and manage pending work, retries and feedback in the app. | gap | App integration |

## References

- Supplied `custom-elements(20261223-215518).json`, declaration `InlineConfirm`. Public fields, slots and event documentation match the packaged declaration.
- [Applications 2.124.2](https://www.npmjs.com/package/@kyndryl-design-system/shidoka-applications/v/2.124.2), `components/reusable/inlineConfirm/index.js`, `inlineConfirm/inlineConfirm.js` and `button/button.js` under `components/reusable`. Source for verified implementation rows. Inline Confirm behavior also checked against `2.129.2`.
- [Foundation 2.8.21](https://www.npmjs.com/package/@kyndryl-design-system/shidoka-foundation/v/2.8.21), `css/root.css`. Package versions use the supplied prompt baseline. The exact Storybook build is not documented in the captures.
- [Storybook Inline Confirm](https://shidoka-applications.netlify.app/?path=/docs/components-buttons-actions-inline-confirm--docs), supplied screenshots 1-5 for import, controls, slots and event wiring.
- [GitBook Inline Confirm](https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/buttons-and-actions/inline-confirm#themes), usage, content, motion and supported themes.
- [Figma Component Library](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=30758-45249&t=IDwgoafk49HKSzog-1), supplied screenshots 1-7 for Inline Delete Action, Component Size, spacing and Button variants. The December 23 design review confirms density independence and Button `Label/Default`. Diana confirmed `Ghost` for the trigger and Cancel and `Error: Primary` for destructive Confirm. This supersedes the earlier Cancel screenshot. The mixed selection does not establish a global fill alias.
- Supplied Component Size `S.tokens.json`, Size `Value.tokens.json` and Themes `Light.tokens.json` and `Dark.tokens.json` for aliases and theme path comparison.
