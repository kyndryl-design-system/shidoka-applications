---
id: kyn-file-uploader
type: component
title: File Uploader
status: draft
spec-schema: 1
library: "@kyndryl-design-system/shidoka-applications"
library-version: 2.124.2
foundation-version: 2.8.21
module: "@kyndryl-design-system/shidoka-applications/components/reusable/fileUploader"
owner: Diana
last-reviewed: 2026-12-10
links:
  storybook: "https://shidoka-applications.netlify.app/?path=/docs/components-form-inputs-file-uploader--docs"
  gitbook: "https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/form-inputs/file-uploader"
  figma: "https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=34051-384064&t=92ciebiMmsjnnQdv-1"
aliases: ["file upload", "file picker", "drag and drop upload", "upload attachments", "file selection", "file upload status"]
related: []
---

# File Uploader

## Usage

### Purpose

The File Uploader lets users select, validate and review local files before submitting them to an application. It renders selection and status feedback; the consuming application owns the actual transfer and its outcome.

### When to use

- **Should** use File Uploader for adding one or more local documents, images, archives or other files to a form or workflow.
- **Should** use File Uploader within the application's form layout when form structure and validation consistency matter.
- **Must** separate staging files from committing the upload; the application provides the submission action and upload logic (GitBook Overview and Guidelines).

### When not to use

- **Should not** use File Uploader to select existing records or remote assets; use an appropriate selection list or Dropdown instead.
- **Should not** use File Uploader for a download-only workflow; use a Link or Button.
- **Should not** mount File Uploader only to show the status of an existing background process; use the appropriate Loader, Progress Bar or Notification.

### Content rules

- **Must** make permitted file types and the maximum size accurate and consistent with actual selection validation; the displayed file-type string is independently configured.
- **Should** retain the shipped browse and drag instructions unless localization or context requires a change.
- **Must** distinguish files added (staged) from files successfully uploaded (transferred); do not tell users that selection alone completed an upload.
- **Should** describe the reason for rejection in plain language, including the relevant size or type restriction where applicable.
- **Should** use meaningful file names and distinguish validation errors from transfer errors.
- **Must** preserve the exact public keys when customizing text, including the shipped spelling of the file-type display key. The default invalid-type message contains a spelling error; an approved correction may be supplied through the public text configuration.

### Composition

- **Must** mount the shipped `kyn-file-uploader` for file selection; its dropzone, Browse files button, file input, constraints, accepted and rejected lists, list expansion, delete confirmation and per-file actions are internal.
- **Must not** supply manual list rows inside `kyn-file-uploader`; the component renders rows from its own selection state and supported file-array inputs.
- **May** supply application-controlled upload feedback inside the `upload-status` slot; the slot is rendered after the file lists and component validation notification.
- **Should** place the application-owned Start upload or form submission action in the workflow, separate from Browse files; the component does not ship a transfer CTA.
- **May** use `kyn-file-uploader-list-container` standalone when a documented workflow needs a file-details list; provide rows in the default slot and an optional action through `action-button`. The main uploader creates its own list containers and does not expose their slots externally.

### Behavior handled by the component

- **Must** use the provided Browse files control as the non-drag alternative. In the published implementation the drag instructions and styled dropzone are shown for a fine pointer; the browse option remains available for other pointers.
- **Must** configure single or multiple selection according to the task. Current single-file behavior replaces the prior lists on a new one-file selection; a batch of more than one file triggers the inline validation notification and leaves existing files unchanged.
- **Must** use supported file restrictions; the published validator accepts an empty type list (unrestricted), exact MIME matches, exact filename extension matches, and the special MIME patterns documented in the API. Maximum file size is inclusive and evaluated per file.
- **Must** treat the component's client-side checks as selection feedback only; the application must independently validate files at upload time.
- **Must** consume the emitted selection arrays as the current selection snapshot; selection is not evidence of transfer success. The input arrays are not automatically rewritten by user actions.
- **Must** retain stable unique file IDs when supplying updated file objects. The shipped validator uses file names as generated IDs and deduplicates by name within each list; applications requiring two different files with the same name need a supported library change.
- **Must** treat rejected files as excluded from the upload candidates, and use the supplied Clear list action to dismiss rejected entries.
- **Must** retain the built-in confirmation for removal of staged files. The published version renders delete confirmation only for the `new` status; the remaining supported valid-file statuses show an inline loader, success icon or error icon rather than a delete action.
- **Must** implement actual upload, progress, cancellation, retry and outcome state at application level where the workflow requires them. Do not treat the GitBook/Figma aggregate states as uploader properties.
- **Should** represent aggregate transfer status using the supported status slot and existing Shidoka feedback components rather than reimplementing the uploader.
- **Must** use the component's existing list expand/collapse behavior. The list container starts constrained to a scrollable region and provides an expand control when more than three assigned elements exist.
- **Must not** assume the disabled property disables every list action or aborts an in-flight transfer; the published code disables Browse files and rejects drops, but does not pass disabled to the clear/delete/expand actions.
- **Must** attach selection listeners directly to the uploader host; the shipped custom event does not bubble or cross a shadow boundary.
- **Must not rebuild or restyle:** dropzone, Browse files, file input, constraints, validation lists, file rows, delete confirmation, expansion control, inline loaders or status icons.

### Accessibility

- **Must** preserve the visible text of the Browse files control and its native keyboard-operable button implementation; drag-only interaction is not sufficient.
- **Must** keep a visible description of the accepted types and size restrictions aligned with the actual configuration.
- **Should** provide a clear external form field heading or accessible grouping if the surrounding workflow needs context; no dedicated label or accessible-name property is declared on File Uploader.
- **Must** ensure the application-owned transfer CTA and aggregate messages have meaningful accessible names and non-color-only feedback.
- **Must not** assume the uploader announces file-list changes or transfer outcomes automatically. The uploader source has no explicit live-region binding for the file lists, and the status slot does not supply one itself.
- **Must not** override shadow DOM or focus behavior. The form mixin uses focus delegation; the collapsed list's scroll region has `tabindex="0"`, and the expanded region has `tabindex="-1"`. The expand/collapse button supplies changing description text; the list container does not explicitly set `aria-expanded`.
- **Should** test keyboard access to the browse action, native file picker, delete confirmation, clear and expand controls, and the application CTA. Focus restoration after picker dismissal, deletion, and list removal, and the screen-reader announcements require runtime QA.

### Examples

#### Example: Single-file selection and application-owned staging

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/fileUploader';
import { html } from 'lit';

let stagedFiles = [];
let rejectedFiles = [];

const view = html`
  <kyn-file-uploader
    name="attachment"
    .accept=${['application/pdf']}
    .maxFileSize=${10485760}
    .textStrings=${{
      fileTypeDisplyText: 'PDF',
      fileTypeErrorText: 'Invalid file type'
    }}
    @selected-files=${({ detail }) => {
      stagedFiles = [...detail.validFiles];
      rejectedFiles = [...detail.invalidFiles];
    }}
  ></kyn-file-uploader>
`;
```

#### Example: Multiple-file selection and application-controlled status

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/fileUploader';
import { html } from 'lit';

let selected = [];

const view = html`
  <kyn-file-uploader
    name="attachments"
    .multiple=${true}
    .accept=${['image/jpeg', 'image/png']}
    .textStrings=${{ fileTypeDisplyText: 'JPEG, PNG' }}
    @selected-files=${({ detail }) => {
      selected = [...detail.validFiles];
    }}
  >
    <div slot="upload-status" role="status"></div>
  </kyn-file-uploader>
`;

function showTransferStatus(uploader, fileId, status, message) {
  // Called by the application's transfer workflow, not by the selection event.
  // status is one of: 'new', 'uploading', 'uploaded', 'error'.
  selected = selected.map(item =>
    item.id === fileId ? { ...item, status } : item
  );
  uploader.validFiles = selected;
  uploader.querySelector('[slot="upload-status"]').textContent = message;
}
```

Both examples stage files only; an application-specific submission control and transfer service are outside the component contract.

### Common mistakes

| Common mistake | Correct usage |
| --- | --- |
| Treating selection as a completed upload | **Must** implement transfer in the application and update per-file statuses from real outcomes. |
| Creating a synthetic uploader state or density property | **Must** use the declared API; aggregate status and density are not public uploader controls. |
| Relying on displayed type text to restrict files | **Must** configure validation separately and keep the visible restriction text accurate. |
| Rebuilding accepted/rejected rows or the delete control | **Must** use the internally rendered lists and supported array properties. |
| Delegating the selection listener to a parent | **Must** listen directly on the uploader. |
| Mutating a status object in place and expecting a reactive update | **Must** assign a new array containing updated objects, preserving file IDs. |
| Relying on the disabled flag to lock every action | **Must** account for current list-action limitations; escalate full-lock requirements to the library team. |
| Using a success icon to infer an accessible announcement | **Must** provide textual application feedback and test screen-reader behavior. |

## API

### Import

```js
import '@kyndryl-design-system/shidoka-applications/components/reusable/fileUploader';
```

Import registers `kyn-file-uploader` and `kyn-file-uploader-list-container` (published module entry point, Storybook screenshot 1). Status: `verified`.

### `kyn-file-uploader` properties

Published declarations and runtime decorators are authoritative. Attribute spelling follows Lit's lowercase default for unaliased attributes; manifest/Storybook display the camelCase property names. No reflected properties are declared.

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `accept` | `string[]` | `[]` | `accept` | No | verified | Empty permits any type. Exact MIME/extension match; special patterns `image/*`, `audio/*`, `video/*`. Use JS property binding for arrays. |
| `multiple` | `boolean` | `false` | `multiple` | No | verified | Allows multiple files and accumulates selection; false permits one per selection. |
| `textStrings` | Object; exact keys/defaults documented in the text configuration table | Default text dictionary | `textstrings` | No | verified | Deep-merges supplied text with defaults. Use JS property binding. |
| `maxFileSize` | `number` | `10485760` | `maxfilesize` | No | verified | Inclusive maximum per file in bytes (10 MiB, displayed as 10 MB). |
| `disabled` | `boolean` | `false` | `disabled` | No | verified | Disables Browse files and prevents drop selection. Does not disable internal list actions. |
| `validFiles` | `{ id: string; file: File; status: 'new' \| 'uploading' \| 'uploaded' \| 'error' }[]` | `[]` | `validfiles` | No | verified | Seeds or updates valid-file display and form data. Use JS property binding, never serialized File objects. |
| `invalidFiles` | `{ id: string; file: File; status: 'sizeError' \| 'typeError' \| 'unknownError'; customErrorMsg?: string }[]` | `[]` | `invalidfiles` | No | verified | Seeds or updates rejected-file display. A nonempty custom error message overrides the default. |
| `name` (FormMixin) | `string` | `''` | `name` | No | verified | Name used when building FormData from valid entries. |
| `invalidText` (FormMixin) | `string` | `''` | `invalidtext` | No | verified | Used in internal validity calculation; not rendered as a dedicated message by the uploader. Not listed in the uploader's manifest. |
| `warnText` (FormMixin) | `string` | `''` | `warntext` | No | verified | Inherited field; no uploader-specific warning rendering is implemented. Not listed in uploader manifest. |
| `value` (FormMixin; uploader declaration marks internal) | `FormData` after uploader update; mixin initially string | `''` before file-state update | `value` | No | verified | Derived from the valid entries. Consumers must not set it directly. |
| `validity` (read-only getter) | `ValidityState` | Derived | None | No | verified | Delegates to ElementInternals validity. |
| `validationMessage` (read-only getter) | `string` | Derived | None | No | verified | Delegates to ElementInternals validation message. |

#### `kyn-file-uploader` text configuration

All keys are strings in the shipped dictionary. The exact defaults, including typographical errors and trailing whitespace, are code values, not recommended copy.

| Key | Default | Status |
| --- | --- | --- |
| `dragAndDropText` | `'Drag files here to upload'` | verified |
| `separatorText` | `'or'` | verified |
| `buttonText` | `'Browse files'` | verified |
| `maxFileSizeText` | `'Max file size'` | verified |
| `supportedFileTypeText` | `'Supported file type: '` | verified |
| `fileTypeDisplyText` | `'Any file type'` | verified |
| `invalidFileListLabel` | `'Some files could not be added:'` | verified |
| `validFileListLabel` | `'Files added:'` | verified |
| `clearListText` | `'Clear list'` | verified |
| `fileTypeErrorText` | `'Invaild file type'` | verified |
| `fileSizeErrorText` | `'Max file size exceeded'` | verified |
| `customFileErrorText` | `'Custom file error'` | verified |
| `inlineConfirmAnchorText` | `'Delete'` | verified |
| `inlineConfirmConfirmText` | `'Confirm'` | verified |
| `inlineConfirmCancelText` | `'Cancel'` | verified |
| `validationNotificationTitle` | `'Multiple files not allowed'` | verified |
| `validationNotificationMessage` | `'Please select only one file.'` | verified |

#### `kyn-file-uploader` methods

| Method | Return | Status | Effect |
| --- | --- | --- | --- |
| `checkValidity()` | `boolean` | verified | Delegates to ElementInternals. Native form invalidation for uploader rejection needs QA; it is not sufficient for upload eligibility. |
| `reportValidity()` | `boolean` | verified | Delegates to ElementInternals and reports validity. |
| `handleDragOver(event: DragEvent)` | `void` | verified | Declared handler; prevents default and updates internal drag state. Not an application control. |
| `handleDrop(event: DragEvent)` | `void` | verified | Declared handler; processes drop files when enabled. Not an application control. |
| `handleFileChange(event: Event)` | `void` | verified | Declared native file-input change handler. Not an application control. |

### `kyn-file-uploader` slots

| Slot | Content | Status |
| --- | --- | --- |
| `upload-status` | Application-owned aggregate status or notification after the selection UI. | verified |

### `kyn-file-uploader-list-container` properties

| Property | Type | Default | Attribute | Reflects | Status | Effect |
| --- | --- | --- | --- | --- | --- | --- |
| `titleText` | `string` | `'File details'` | `titletext` | No | verified | List header title. |
| `textStrings` | `{ expand: string; collapse: string }` | `{ expand: 'Expand', collapse: 'Collapse' }` | `textstrings` | No | verified | Deep-merges labels for expand/collapse button description. |

### `kyn-file-uploader-list-container` slots

| Slot | Content | Status |
| --- | --- | --- |
| Default (manifest: `unnamed`) | Individual file-detail elements. Omit the slot attribute. | verified |
| `action-button` | Optional action control in the list header. | verified |

### Events

| Emitter | Event | detail | Bubbles/composed | Fires on | Listen on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `kyn-file-uploader` | `selected-files` | `{ validFiles: { id: string; file: File; status: 'new' \| 'uploading' \| 'uploaded' \| 'error' }[]; invalidFiles: { id: string; file: File; status: 'sizeError' \| 'typeError' \| 'unknownError'; customErrorMsg?: string }[] }` | No / No (CustomEvent options specify detail only) | Native input change with a FileList; enabled drop with a FileList; confirmed deletion; Clear list. Also emits on rejected multi-file batch in single mode, with unchanged arrays. Does not emit when file-array properties are set programmatically. | Directly on `kyn-file-uploader` | verified |
| `kyn-file-uploader-list-container` | No custom event declared | Not applicable | Not applicable | Expand/collapse is internal; no public event documented or dispatched by container | Not applicable | verified |

### Properties on multiple elements

| Property | Element | Consumer rule | Status |
| --- | --- | --- | --- |
| `textStrings` | Both elements | **Must** configure uploader text on the uploader and standalone list text on the list container. Dictionaries are different; uploader text customization does not propagate to the internally created list container's expand/collapse labels. | verified |

## Visual QA reference

Audience: visual QA and design. Figma bindings are design targets only. Published applications package values describe current behavior, not instructions to reproduce styles. The three provided Density JSON exports define the design targets; they are not proof of implementation. No density mode or size selector is exposed by either element.

### Density

| Property | Token | Comfort | Compact | Dense | Status |
| --- | --- | --- | --- | --- | --- |
| Dropzone wrapper: zone-to-constraints vertical gap (Figma 1) | `density-M` | `16px` | `8px` | `4px` | figma |
| Overall uploader vertical layout gap (Figma 2) | `density-L` | `24px` | `16px` | `8px` | figma |
| File-list vertical padding, top and bottom (Figma 3) | `Page/section-gap-M` | `16px` | `8px` | `8px` | figma |
| File-list stack gap (Figma 4) | `density-XS` | `8px` | `4px` | `4px` | figma |
| Success and failed file-item horizontal internal gap (Figma 14/15) | `density-XS` | `8px` | `4px` | `4px` | figma |
| Valid and rejected file-item vertical padding, top and bottom (owner-confirmed design requirement, 2026-12-10; Figma updated per owner confirmation) | `density-XS` | `8px` | `4px` | `4px` | figma |
| Shipped dropzone wrapper gap | Fixed CSS, no density binding | `16px` | `16px` | `16px` | verified |
| Shipped uploader outer gap | Fixed CSS, no density binding | `24px` | `24px` | `24px` | verified |
| Shipped file-info top padding (when files exist) and gap | Fixed CSS, no density binding | `16px` | `16px` | `16px` | verified |
| Shipped file row top/bottom padding and error-info gap | Fixed CSS, no density binding | `8px` | `8px` | `8px` | verified |
| Mode activation and published density aliases | Not established in inspected package | Not implemented for uploader | Not implemented for uploader | Not implemented for uploader | gap |

The exported Compact `density-L` is `16px` (not the earlier `8px` value discussed in prior work). The selected foundation version does not establish a matching published density-spacing custom property. **Must not** fabricate a density selector, force nested button sizes, or emulate Compact/Dense with application CSS. Nested controls follow their own component contracts; Figma bindings here govern layout within the composite uploader, not general form-control size.

### Layout and spacing

| Element / property | Value | Status | Evidence / note |
| --- | --- | --- | --- |
| Fine-pointer dropzone padding | `32px` | verified | Compiled uploader CSS. |
| Fine-pointer dropzone border | `1px` dashed, radius `16px` | verified | Drag-over changes to a `1px` solid border. |
| Figma drag-over stroke | `2px` inside, radius `16px` | figma | Layer-level Figma inspector (2026-12-10, 1:17:18 PM); differs from current code stroke width. |
| Dropzone internal and explanation gaps | `6px` | verified | Compiled CSS; Figma target not established for both nested gaps. |
| Upload icon surface | `56px × 56px`, radius `32px` | verified | Compiled CSS. |
| File-row padding (top/right/bottom/left) | `8px 16px 8px 0` | verified | Compiled `.file-uploader-item-container` CSS; the `16px` value is right padding, not top padding. |
| Populated file-info wrapper padding | `16px` top | verified | Compiled `.file-info-container.border-and-padding` CSS; separate from file-row padding. |
| Rejected row icon right margin | `8px` | verified | Compiled CSS. |
| List header bottom margin | `8px` | verified | List container CSS. |
| List collapsed max height | `200px` | verified | Vertical scrolling, horizontal overflow hidden; expanded max-height is none. |
| List expand button | More than 3 assigned elements | verified | Actual count threshold, not overflow-height detection. |
| File list divider | `1px` top when either list populated; `1px` bottom per list container | verified | Compiled CSS. |
| Previous Figma file-row padding (top/right/bottom/left) | `11px 16px 11px 0` | observed | Figma 14/15 capture the superseded vertical padding, before the owner-confirmed change; not a design target. |
| Approved file-row padding (top/right/bottom/left) | Comfort `8px 16px 8px 0`; Compact `4px 16px 4px 0`; Dense `4px 16px 4px 0` | figma | Owner-confirmed design requirement: bind top and bottom of valid and rejected rows to `density-XS`; horizontal padding is unchanged. Figma updated per owner confirmation; code parity update pending. |
| Figma file-row sample | `424px` wide, `64px` high (Hug) | observed | Figma 14/15; not a fixed target. |
| Figma default uploader sample | `424px` wide, `256px` high (Hug) | observed | Figma 1/7; not a fixed target. |
| Browse button | `secondary`, `medium` via Button default | verified | Uploader does not pass size; Button constructor defaults to medium, matching the GitBook change log. |
| Clear and Expand/Collapse buttons | `ghost`, `small` | verified | Internal compiled markup. |

**Must not** set explicit uploader or row heights or screenshot widths; size to content inside the available form column. **Must not** reimplement fixed list height or shadows outside the shipped container. **Should** verify layout with narrow containers, long file names, long translated labels, multiple rows and coarse pointers.

### Typography

Published typography uses responsive foundation aliases; Figma semantic styles are design mappings at the inspected size, not new CSS aliases.

| Element | Figma role / inspected metrics | Published CSS token family | Status |
| --- | --- | --- | --- |
| Drag instruction | `Title/Page Section`, `Body-01-Md (400)`, `20px/28px` (Figma 18) | `--kd-font-family-primary`; `--kd-font-size-body-1-*`, `--kd-line-height-body-1-*` | figma |
| Separator | `Body/Body Readable`, `Body-02-Md (400)`, `16px/24px` (Figma 19) | `--kd-font-family-secondary`; `--kd-font-size-body-2-*`, `--kd-line-height-body-2-*` | figma |
| Constraints regular text | `Body/Body Compact`, `UI-02-Md (400)`, `14px/18px` (Figma 20) | `--kd-font-family-secondary`; `--kd-font-size-utility-2-*`, `--kd-line-height-utility-2-*` | figma |
| Constraints emphasized values | `Body/Body Compact Strong`, `UI-02-Md (500)`, `14px/18px` (Figma 21) | Native `strong` elements; no uploader-specific medium-weight alias | figma |
| File name | Figma semantic style pending; Storybook LG: 16px/24px | `--kd-font-family-secondary`; `--kd-font-size-body-2-lg`, `--kd-line-height-body-2-lg` at LG; responsive body-2 family | verified |
| File size and validation error | Figma semantic style pending; Storybook LG file size: 14px/18px | `--kd-font-family-secondary`; `--kd-font-size-utility-2-lg`, `--kd-line-height-utility-2-lg` at LG; responsive utility-2 family | verified |
| List header | Figma semantic style pending; Storybook LG: 16px/24px | Inherits body style in Storybook: `--kd-font-size-body-2-lg`, `--kd-line-height-body-2-lg`; no explicit uploader list-header typography rule | verified |
| Drag instruction at LG | Storybook LG: 20px/28px | `--kd-font-size-body-1-lg`, `--kd-line-height-body-1-lg` | verified |
| Separator at LG | Storybook LG: 16px/24px | `--kd-font-size-body-2-lg`, `--kd-line-height-body-2-lg` | verified |
| Constraints at LG, including emphasized values | Storybook LG: 14px/18px; emphasized values use native `strong` | `--kd-font-size-utility-2-lg`, `--kd-line-height-utility-2-lg` | verified |
| Font family resolution | Primary: TWK Everett; secondary: Roboto | `--kd-font-family-primary`, `--kd-font-family-secondary` | verified |
| Current weight/spacing | Regular; body letter spacing `--kd-letter-spacing-4`, utility `--kd-letter-spacing-5` | `--kd-font-weight-regular` | verified |
| Responsive typography variants | Figma mapping beyond inspected Md not documented | `sm`, `md`, `lg`, `xlg`, `max` (CSS media min-widths `42rem`, `74rem`, `82rem`, `99rem` after base) | verified |

**Must not** hard-code font metrics or redefine internal typography in application CSS. Figma style mappings for file rows, list header, and status content require design confirmation.

### States and tokens

Figma screenshots 5/6/10/13 establish visual variant names. Figma selection-color panels 7–9/16–17 show variables across selected frames, not a per-layer binding map. Follow-up layer-level screenshots (2026-12-10, 1:17:18 PM and 1:17:39 PM) directly confirm the drag-over fill/stroke and rejected-file leading icon bindings. Current CSS bindings are verified independently. A matching semantic name is not proof of parity.

| Element/state | Figma variable | CSS custom property | Observed value | Status |
| --- | --- | --- | --- | --- |
| Dropzone default fill | `Background/Accent/Subtle` | `--kd-color-background-accent-subtle` | Not measured | verified |
| Dropzone default border / list dividers | `Border/Accent/Secondary` | `--kd-color-border-accent-secondary` | Not measured | verified |
| Dropzone drag-over fill | `Background/Highlight/Fill` (layer binding confirmed) | `--kd-color-background-highlight-fill` | Not measured; exact export path not resolved | figma |
| Dropzone drag-over border (design) | `Border/Card/Clickable` (layer binding confirmed) | Foundation defines `--kd-color-border-card-clickable`; not currently used by uploader for drag-over | `2px` inside stroke per Figma inspector | figma |
| Dropzone drag-over border (implementation) | Design differs | `--kd-color-border-button-secondary-state-hover` | `1px` solid in compiled CSS | verified |
| Dropzone disabled fill | Selection panel: `Background/Card/Background` | `--kd-color-background-card-background` | Not measured | verified |
| Dropzone disabled border | `Border/UI/Disabled` | `--kd-color-border-ui-disabled` | Not measured | verified |
| Disabled text and constraints | `Text/Level/Disabled` | `--kd-color-text-level-disabled` | Not measured | verified |
| Disabled upload icon | `Icon/Disabled` | `--kd-color-icon-disabled` | Not measured | verified |
| Upload icon background | `Background/Container/Surface Tint` | `--kd-color-background-container-surface-tint` | Not measured | verified |
| Valid-file name | `Text/Link/Level/Default` | `--kd-color-text-link-level-default` | Not measured; name is text, not a link | verified |
| File size | `Text/Level/Secondary` | `--kd-color-text-level-secondary` | Not measured | verified |
| Valid uploaded status icon | `Status/Success/Dark` | `--kd-color-status-success-dark` | Not measured | verified |
| Rejected-file leading error icon (design) | `Icon/Destructive` (layer binding confirmed) | Foundation defines `--kd-color-icon-destructive`; not currently used for rejected-file icon | Not measured | figma |
| Rejected-file and transfer-error icons (implementation) | Rejected-file design differs; transfer-error icon design binding not independently confirmed | `--kd-color-status-error-dark` | Not measured | verified |
| Rejected error text | `Text/Variant/Destructive` | `--kd-color-text-variant-destructive` | Not measured | verified |
| List inset shadows | Not inspected | `--kd-color-utility-elevation-default-1` | Not measured | verified |
| Normal instruction/icon, nested controls | Selection panel includes `Text/Level/Primary`, `Icon/Primary`, `Label/Default`, `Background/Default`, `Border/Default` | No explicit matching uploader-level text/icon assignment; nested controls own styles | Layer mapping not established | figma |
| Dropzone variants | `Default`, `Drag over`, `Disabled` | CSS state classes/internal state; no state property | Figma 6 | figma |
| Overall uploader variants | `Default`, `Drag Over`, `Uploading`, `Success`, `Failed`, `Interrupted` | No aggregate state property | Figma 5 | figma |
| Aggregate feedback variants | `Uploading` (progress bar), `Success`, `Failed`, `Interrupted` (toast examples) | App-owned `upload-status` slot; no automatic progress API | Figma 10–12; GitBook Specs | figma |
| File-row variants | `Success`, `Failed` | Separate arrays and status enums; not a variant property | Figma 13–17 | figma |
| Themes | Light, Dark; Wireframe export supplied | Semantic CSS custom properties from foundation | Wireframe uploader runtime not verified | gap |

**Must not** hard-code hex values or assign tokens from a selection panel to individual layers without evidence. **Should** validate shipped behavior in Light and Dark and confirm whether Wireframe is a QA target. **Must not** interpret Figma state names as API enum strings.

## Library maintainer notes

Audience: library maintainers.

- **Should** implement the inspected density bindings at the correct internal layers and confirm foundation token availability/version, including the updated Compact `density-L` value. **Must** bind valid and rejected file-item top and bottom padding to `density-XS` for density parity (8px/4px/4px); preserve existing horizontal padding (16px right, 0px left). The owner confirmed the design requirement and completion of the Figma update on 2026-12-10; inspected code and older screenshots predate this change. Clarify whether the Figma file-list vertical padding and stack gaps map to the current file-info/list-container hierarchy.
- **Should** reconcile confirmed Figma drag-over border (`Border/Card/Clickable`, 2px inside) and rejected-file leading icon (`Icon/Destructive`) with current code; confirm intended transfer-error icon token separately. Confirm the row status placement and whether Figma's success-row leading icon and code's trailing uploaded icon represent the same state.
- **Should** preserve the current nested Browse button default (medium); confirm the Figma nested instance size. Keep component size separate from uploader density.
- **Should** review disabled semantics: drag-over handler still sets dragging state, clear/delete/expand controls are not disabled, and input change handler has no disabled guard. Decide whether selection-only or whole-component lock is intended.
- **Should** test validity behavior: rejected files generate internal validation messages but the code passes native validity flags to ElementInternals; clearing invalid entries does not explicitly revalidate. Confirm actual form validity and reset behavior. Review inherited `invalidText`/ `warnText` support.
- **Should** confirm server-error representation, interruption/cancel/retry lifecycle, and whether progress should remain app-owned; GitBook describes progress per file but published rendering only provides an indeterminate per-file loader.
- **Should** confirm local-file identity policy, extension case sensitivity, duplicate names, same-file reselection, boolean disabled after pre-existing selection, and keyboard focus recovery.
- **Should** correct the default `fileTypeErrorText` spelling; preserve the shipped `fileTypeDisplyText` key or introduce a documented backward-compatible migration.
- **Should** define accessible labeling, status announcement, expanded-state ARIA, keyboard/focus and icon-only action behavior; validate with assistive technology.
- **Should** reconcile manifest camelCase attribute metadata with lowercased Lit attribute names and document all supported inherited members. Consumer examples use properties for structured values.

## Acceptance criteria

Audience: visual QA; expected current behavior from static package inspection, not a claim that browser tests were executed. Design target tests are explicitly marked `figma` or `gap`.

#### File Uploader selection and validation

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| No staged or rejected files | Uploader renders | No accepted/rejected list container is displayed; Browse files and constraints remain visible. | verified |
| Single-selection mode | One supported file within limit is selected | Valid array contains a new entry with file name as ID and status `new`; event carries both arrays. | verified |
| Single-selection mode with existing selection | A different single file is selected | Existing valid/rejected lists are replaced by results of new selection. | verified |
| Single-selection mode | Multiple files are dropped in one batch | Inline multiple-file error appears; original arrays remain unchanged; event still fires. | verified |
| Multiple-selection mode | Additional supported files are selected | New valid entries are appended, except duplicate names within the valid list. | verified |
| Type check fails | File is selected | Entry appears in the rejected list with `typeError`; it is not newly added to the valid list. | verified |
| Accepted type, file exactly at maximum | File is selected | File passes size validation. | verified |
| Accepted type, file over maximum | File is selected | Rejected entry status is `sizeError`. | verified |
| A file exceeds limit and fails type | File is selected | Type error takes precedence. | verified |
| Disabled uploader | User attempts Browse or drops a file | Browse is disabled and drop selection does not change arrays. Full list action lock is not guaranteed. | verified |
| Rejected file list populated | Clear list activated | Invalid list disappears and current arrays are emitted; valid list is retained. | verified |
| Staged file with `new` status | Delete is confirmed | Matching ID is removed, input value is cleared, form data updated and selection event emitted. | verified |
| Staged file with `new` status | Delete is cancelled | File remains in list. | verified |
| Selection has rejected files | Form validity is checked, then rejected list cleared | Expected browser form validity and validation-message clearing require agreement and runtime tests; rejected files are excluded from generated valid-file FormData. | gap |

#### File Uploader transfer and list behavior

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Valid file has `new` | App sets new arrays with status `uploading` | Indeterminate inline loader replaces delete confirmation; no selection event is emitted by assignment. | verified |
| Valid file has `uploading` | App sets status `uploaded` | Success icon replaces loader; success is an app-supplied state, not proof of transfer by component. | verified |
| Valid file has `uploading` | App sets status `error` | Error icon replaces loader; no automatic retry action. | verified |
| Invalid item has nonempty `customErrorMsg` | Rejected list renders | Custom text overrides shipped error label. | verified |
| One to three assigned rows | List renders | Expand button is not displayed; collapsed scroll-region constraint remains. | verified |
| Four or more assigned rows | Expand button activated | List max-height constraint is removed and control description becomes Collapse. | verified |
| Expanded list | Collapse activated | Scroll-region max-height is restored and control description becomes Expand. | verified |
| App supplies feedback within status slot | Uploader renders | Feedback is displayed after the built-in file lists and validation notification. | verified |
| Figma aggregate uploading/interrupted/success/failed | App changes transfer status | Approved aggregate feedback is visible in the slot; exact progress/cancel/retry behavior is app-owned and design needs confirmation. | figma |

#### File Uploader accessibility and visual QA

| Given | When | Expected result | Status |
| --- | --- | --- | --- |
| Coarse/non-fine pointer | Uploader renders | Drag explanation is hidden; Browse files and constraints remain. | verified |
| Fine pointer | File dragged over and away | Enabled dropzone highlights while dragging and returns to default on drag leave/drop. | verified |
| Fine-pointer drag-over and rejected-file icon | QA compares Figma to shipped component | Layer-level design bindings and 2px stroke differ from published border/icon aliases and 1px stroke; implementation parity remains open. | gap |
| Keyboard-only user | Browse, select, remove, clear or expand using keyboard | Controls and feedback are keyboard-accessible; focus and announcements are pending runtime QA. | gap |
| Compact or Dense Figma mode | Design QA inspects intended bindings | Wrapper gap, outer gap, vertical list padding, list-stack and item gaps resolve to the stated Figma density targets. | figma |
| Valid or rejected file item | Design QA switches Comfort, Compact, Dense | Top and bottom padding resolve to 8px, 4px, 4px respectively through `density-XS`; right and left remain 16px and 0px. Figma updated per owner confirmation; implementation parity pending. | figma |
| Compact or Dense application layout | Published uploader is mounted | Uploader internal gaps remain fixed; no consumer density selector exists. | verified |
| Light/Dark/Wireframe design export | Theme QA compares visual states | Semantic color tokens are used; exact layer parity and Wireframe runtime require confirmation. | gap |

## Known gaps

| ID | Gap | Consumer directive | Status | Tracking |
| --- | --- | --- | --- | --- |
| FU-01 | Figma internal density variables are not wired in the inspected uploader; no public mode API. Owner-confirmed updated Figma file-item vertical padding uses `density-XS` (8px/4px/4px), but published rows remain fixed at 8px; earlier Figma rows show 11px before the design change. | **Must not** simulate density with overrides or invented properties; use shipped layout until library parity. | gap | Library + Design |
| FU-02 | Confirmed Figma drag-over border uses `Border/Card/Clickable` and 2px inside stroke vs code secondary-button hover border at 1px; confirmed rejected-file leading icon uses `Icon/Destructive` vs code status-error-dark. Transfer-error icon design token remains unconfirmed. | **Must not** replace aliases or hard-code colors; use shipped tokens pending implementation parity review. | gap | Library + Design |
| FU-03 | Figma/GitBook aggregate progress and interrupted status have no native uploader API; per-file code uses indeterminate loader. | **Must** manage progress, interruption, cancellation, retry and outcome in the app using supported feedback slot; no invented status enum. | gap | Library + Design |
| FU-04 | Disabled state does not lock all list actions; drag-over and file-change handlers differ in disabled checks. | **Must not** rely on disabled for global read-only/transfer lock; coordinate application transfer gating without modifying shadow DOM. | gap | Library + Design |
| FU-05 | Native validity, form reset and inherited warning/error behavior not fully established. | **Must** independently gate submission using app business rules and valid-file snapshot; do not rely solely on native validity or set internal value. | gap | Library |
| FU-06 | Screen-reader announcements, focus restoration, list expanded-state ARIA and status icon semantics need verification. | **Must** supply accessible app feedback, preserve built-in controls, and test keyboard/AT; request a library fix for uncovered component defects. | gap | Library + QA |
| FU-07 | Storybook typography tokens for file name, size, and list header are verified; Figma semantic styles, status placement, and nested control size parity remain open. File-item vertical padding is resolved in design and updated in Figma per owner confirmation; implementation parity remains under FU-01. | **Must not** derive typography or size overrides from screenshots; use shipped components and confirm design targets. | gap | Design |
| FU-08 | Duplicate identity uses filename; same-file reselection, case handling and distinct same-name files require product/library policy. | **Must** preserve IDs, respect shipped deduplication, and escalate alternate identity requirements; must not inject private state. | gap | Library + Design |
| FU-09 | Wireframe export is provided but GitBook only documents Dark and Light; Wireframe runtime is unverified. | **Must not** add a custom Wireframe property or force theme colors. | gap | Design + Library |
| FU-10 | Typo in default invalid-type message and public display-key spelling. | **May** override default message with approved copy; **Must** retain current exact public key. | gap | Content + Library |
| FU-11 | List expansion threshold is item count rather than measured overflow; long rows may overflow with three or fewer items. | **Must not** create a substitute expand control with private state; use scrollable shipped list and escalate edge cases. | gap | Library + Design |
| FU-12 | Uploader does not expose required or explicit label/name-of-control API; list labels cannot customize nested expand/collapse through uploader textStrings. | **Must** use existing form context and direct uploader text configuration; request library support for missing semantics/localization. | gap | Library + Design |

## References

- Published code (authoritative for current implementation): `@kyndryl-design-system/shidoka-applications@2.124.2`, downloaded from the npm registry; inspected `components/reusable/fileUploader/index.js`, `fileUploader.js`, `fileUploader.d.ts`, `fileUploaderListContainer.js`, `fileUploaderListContainer.d.ts` and `common/mixins/form-input.js` and `components/reusable/button/button.js` (nested Browse button default).
- Published foundation: `@kyndryl-design-system/shidoka-foundation@2.8.21`, `css/root.css` and package styles. Versions are the ones supplied as defaults in the generation prompt, not a claim about the latest deployed Storybook release.
- Attached `custom-elements(7).json`: `src/components/reusable/fileUploader/fileUploader.ts`, `fileUploaderListContainer.ts` and module index.
- [Storybook File Uploader](https://shidoka-applications.netlify.app/?path=/docs/components-form-inputs-file-uploader--docs): attached Storybook screenshots 1–9 show usage, primary example, properties, event, slots, methods and getters. Live web retrieval unavailable; screenshots used for documentation evidence. Follow-up Storybook inspector screenshots (2026-12-10, 1:18:13–1:20:37 PM) corroborate LG typography aliases for drag text, separator, constraints, inherited list header, file name and file size, including the valid-file link-color alias. LG values resolve from the inspected Foundation package at a 16px root font size.
- [GitBook File Uploader](https://kyndryl.gitbook.io/shidoka-design-system/copy-of-components/form-inputs/file-uploader): Overview, Specs and Guidelines tabs inspected on 2026-12-10.
- [Figma File Uploader](https://www.figma.com/design/qyPEUQckxj8LUgesi1OEES/Component-Library?m=auto&node-id=34051-384064&t=92ciebiMmsjnnQdv-1): attached Figma screenshots 1–21, including variable bindings, selection color panels, variants and typography styles. Follow-up Figma layer inspection screenshots (2026-12-10, 1:17:18 and 1:17:39 PM) verify drag-over fill, 2px inside stroke and border radius, and rejected-file icon fill. No direct live node inspection claimed.
- Attached `Density(2).zip`: Comfort, Compact and Dense exported JSON values.
- Owner decision (Diana, 2026-12-10): use `density-XS` for top and bottom padding of each valid and rejected file item. This supersedes the previously observed 11px vertical padding. Diana confirmed the Figma update is complete; the revised binding was not independently inspected. Published implementation remains fixed at 8px vertically.
- Attached `Themes(2).zip`: Light, Dark and Wireframe exported theme JSON variables; not evidence of internal layer bindings.
