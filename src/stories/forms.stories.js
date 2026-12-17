import { unsafeSVG } from 'lit-html/directives/unsafe-svg.js';
import { html } from 'lit';
import '../components/reusable/radioButton';
import '../components/reusable/checkbox';
import '../components/reusable/toggleButton';
import '../components/reusable/textInput';
import '../components/reusable/textArea';
import '../components/reusable/numberInput';
import '../components/reusable/dropdown';
import '../components/reusable/timepicker';
import '../components/reusable/datePicker';
import '../components/reusable/daterangepicker';
import '../components/reusable/tooltip';
import '../components/reusable/button';
import '../components/reusable/sliderInput';
import '../components/reusable/fileUploader';
import '../components/reusable/colorInput';
import '../components/reusable/multiInputField';
import '../components/reusable/divider';
import '../components/reusable/link';
import '../components/reusable/modal';
import infoIcon from '@kyndryl-design-system/shidoka-icons/svg/monochrome/16/information.svg';
import { action } from 'storybook/actions';

export default {
  title: 'Patterns/Forms',
  parameters: {
    density: true,
  },
};

export const Default = {
  render: () => {
    return html`
      <style>
        .info-icon {
          display: flex;
        }
      </style>
      <form
        @submit=${(e) => {
          e.preventDefault();
          action('submit')(e);
          handleFileSubmit();
          const formData = new FormData(e.target);
          console.log(...formData);
          // console.log(e.submitter);
          // submitter is not accessible with form associated custom elements, see https://github.com/WICG/webcomponents/issues/814

          return false;
        }}
      >
        <kyn-radio-button-group
          name="radio"
          @on-radio-group-change=${(e) =>
            action(e.type)({ ...e, detail: e.detail })}
          label="Radio buttons"
        >
          <kyn-tooltip slot="tooltip">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
          <kyn-radio-button value="1"> Option 1 </kyn-radio-button>
          <kyn-radio-button value="2"> Option 2 </kyn-radio-button>
          <kyn-radio-button value="3"> Option 3 </kyn-radio-button>
        </kyn-radio-button-group>

        <br />

        <kyn-checkbox-group
          name="checkbox"
          label="Checkboxes"
          @on-checkbox-group-change=${(e) =>
            action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-checkbox value="1"> Option 1 </kyn-checkbox>
          <kyn-checkbox value="2"> Option 2 </kyn-checkbox>
          <kyn-checkbox value="3"> Option 3 </kyn-checkbox>
        </kyn-checkbox-group>

        <br />

        <kyn-toggle-button
          label="Toggle button"
          name="toggle"
          value="example"
          @on-change=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
        </kyn-toggle-button>

        <br /><br />

        <kyn-dropdown
          label="Dropdown"
          name="dropdown"
          openDirection="down"
          value="1"
          caption="Dropdown example"
          @on-change=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>

          <kyn-dropdown-option value="1">Option 1</kyn-dropdown-option>
          <kyn-dropdown-option value="2">Option 2</kyn-dropdown-option>
          <kyn-dropdown-option value="3" disabled>
            Disabled Option
          </kyn-dropdown-option>
          <kyn-dropdown-option value="4">Option 4</kyn-dropdown-option>
          <kyn-dropdown-option value="5">Option 5</kyn-dropdown-option>
          <kyn-dropdown-option value="6">Option 6</kyn-dropdown-option>
          <kyn-dropdown-option value="7">Option 7</kyn-dropdown-option>
        </kyn-dropdown>

        <br /><br />

        <kyn-dropdown
          name="dropdownMulti"
          label="Multi-select dropdown (auto open direction)"
          openDirection="auto"
          multiple
          searchable
          caption="Searchable Multi-Select Dropdown example"
          @on-change=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-dropdown-option value="1">Option 1</kyn-dropdown-option>
          <kyn-dropdown-option value="2">Option 2</kyn-dropdown-option>
          <kyn-dropdown-option value="3" disabled>
            Disabled Option
          </kyn-dropdown-option>
          <kyn-dropdown-option value="4">Option 4</kyn-dropdown-option>
          <kyn-dropdown-option value="5">Option 5</kyn-dropdown-option>
          <kyn-dropdown-option value="6">Option 6</kyn-dropdown-option>
          <kyn-dropdown-option value="7">Option 7</kyn-dropdown-option>
        </kyn-dropdown>

        <br /><br />

        <kyn-dropdown
          name="dropdownMulti"
          label="Multi-select dropdown (opens up)"
          openDirection="up"
          multiple
          searchable
          caption="Searchable Multi-Select Dropdown example"
          @on-change=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-dropdown-option value="1">Option 1</kyn-dropdown-option>
          <kyn-dropdown-option value="2">Option 2</kyn-dropdown-option>
          <kyn-dropdown-option value="3" disabled>
            Disabled Option
          </kyn-dropdown-option>
          <kyn-dropdown-option value="4">Option 4</kyn-dropdown-option>
          <kyn-dropdown-option value="5">Option 5</kyn-dropdown-option>
          <kyn-dropdown-option value="6">Option 6</kyn-dropdown-option>
          <kyn-dropdown-option value="7">Option 7</kyn-dropdown-option>
        </kyn-dropdown>

        <br /><br />

        <kyn-text-input
          name="textInput"
          placeholder="Placeholder text"
          caption="Text input example"
          label="Text input"
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-text-input>
        <br /><br />

        <kyn-text-area
          name="textArea"
          placeholder="Placeholder text"
          caption="Text area example"
          label="Text area"
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          @keydown=${(e) => e.stopPropagation()}
        >
          <kyn-tooltip slot="tooltip">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-text-area>
        <br /><br />

        <kyn-text-input
          name="password-form-input"
          label="Password"
          type="password"
          placeholder="Enter password"
          minLength="8"
          pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{8,}$"
          caption="Password must contain at least 8 characters, including uppercase, lowercase, and numbers"
          style="width: 95%; max-width: 350px;"
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Password must be at least 8 characters.
          </kyn-tooltip>
        </kyn-text-input>
        <br /><br />

        <kyn-number-input
          name="numberInput"
          caption="Number input example"
          label="Number input"
          style="max-width: 300px"
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-number-input>
        <br /><br />

        <kyn-time-picker
          name="time-picker"
          label="Time Picker"
          dateFormat="H:i"
          caption="Time picker example"
          ?twentyFourHourFormat=${true}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-time-picker>

        <br /><br />

        <kyn-date-picker
          name="date-picker"
          label="Date Picker"
          dateFormat="Y-m-d"
          caption="Date picker example"
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        ></kyn-date-picker>

        <br /><br />

        <kyn-date-picker
          name="date-picker"
          label="Multi-Date Picker"
          dateFormat="Y-m-d"
          mode="multiple"
          caption="Date picker example"
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        ></kyn-date-picker>

        <br /><br />

        <kyn-date-picker
          name="date-time-picker"
          label="Date + Time Picker"
          dateFormat="Y-m-d h:i K"
          caption="Date time picker example"
          ?twentyFourHourFormat=${false}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-date-picker>

        <br /><br />

        <kyn-date-range-picker
          label="Date Range Picker"
          name="date-range"
          dateFormat="Y-m-d"
          caption="Date range picker example"
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-date-range-picker>

        <br /><br />

        <kyn-date-range-picker
          name="date-time-range"
          label="Date + Time Range Picker"
          dateFormat="Y-m-d h:i K"
          caption="Date time range picker example"
          ?twentyFourHourFormat=${false}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-date-range-picker>

        <br /><br />

        <h3 class="kd-type--headline-08">
          Pre-selected Date/Time/Date-Range Inputs
        </h3>

        <br />

        <kyn-time-picker
          name="time-picker-pre-selected"
          label="Time Picker"
          dateFormat="H:i"
          caption="Time picker example (pre-selected)"
          ?twentyFourHourFormat=${true}
          defaultMinute=${30}
          defaultHour=${12}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-time-picker>

        <br /><br />

        <kyn-date-picker
          name="date-picker-pre-selected"
          label="Multi-Date Picker"
          dateFormat="Y-m-d"
          mode="multiple"
          caption="Date picker example (multi, pre-selected)"
          .defaultDate=${'2022-01-03T00:00:00Z'}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        ></kyn-date-picker>

        <br /><br />

        <kyn-date-picker
          name="date-picker-pre-selected-1"
          label="Multi-Date Picker"
          dateFormat="Y-m-d"
          mode="multiple"
          caption="Date picker example (multi, pre-selected)"
          .defaultDate=${['2022-01-02', '2022-01-03']}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        ></kyn-date-picker>

        <br /><br />

        <kyn-date-range-picker
          name="date-time-range--pre-selected"
          label="Date + Time Range Picker"
          dateFormat="Y-m-d h:i K"
          caption="Date time range picker example"
          ?twentyFourHourFormat=${false}
          .defaultDate=${['2025-01-02T00:00:00Z', '2025-01-13T00:00:00Z']}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
          style="min-width: 425px;"
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-date-range-picker>

        <br /><br />

        <kyn-slider-input
          name="slider range input"
          value="0"
          caption="Slider input example"
          label="Slider Input"
          min="0"
          max="100"
          ?enableTooltip=${true}
          ?enableTickMarker=${false}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-slider-input>
        <br /><br />

        <kyn-slider-input
          name="slider input with discrete step"
          value="0"
          caption="Slider input with discrete step example"
          label="Slider Input with discrete step example"
          step="10"
          min="0"
          max="100"
          ?enableTooltip=${true}
          ?enableTickMarker=${true}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-slider-input>
        <br /><br />

        <kyn-slider-input
          name="slider input with custom labels"
          value="0"
          caption="Slider input with custom labels example"
          label="Slider Input with custom labels example"
          step="10"
          min="0"
          max="100"
          .customLabels=${['Low', 'Medium', 'High']}
          ?enableTooltip=${true}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-slider-input>
        <br /><br />

        <kyn-slider-input
          name="Slider with editable input"
          value="0"
          caption="Slider with editable input example"
          label="Slider With Editable Input"
          min="0"
          max="100"
          ?editableInput=${true}
          ?enableTooltip=${true}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-slider-input>
        <br /><br />

        <kyn-slider-input
          name="Slider input with discrete step"
          value="0"
          caption="Slider with editable input example"
          label="Slider Input with discrete step"
          step="10"
          min="0"
          max="100"
          ?editableInput=${true}
          ?enableTooltip=${false}
          ?enableTickMarker=${true}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-slider-input>
        <br /><br />

        <h3 class="kd-type--headline-08">
          Pre-selected Slider Input with Editable Input
        </h3>
        <br />
        <kyn-slider-input
          name="Slider Input with Pre-selected value"
          caption="Slider input example"
          label="Slider Input"
          min="0"
          max="100"
          value="30"
          ?editableInput=${true}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-slider-input>
        <br /><br />

        <kyn-slider-input
          name="Slider Input with Pre-selected value"
          caption="Slider input example"
          label="Slider Input"
          step="10"
          min="0"
          max="100"
          value="30"
          ?editableInput=${true}
          ?enableTooltip=${false}
          ?enableTickMarker=${true}
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-slider-input>

        <br /><br />
        <kyn-color-input
          name="colorInput"
          value=""
          caption="Color input example"
          label="Color input"
          @on-input=${(e) => action(e.type)({ ...e, detail: e.detail })}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Tooltip example.
          </kyn-tooltip>
        </kyn-color-input>
        <br /><br />

        <kyn-multi-input-field
          name="inviteEmails"
          inputType="email"
          label="Email Invites"
          caption="Enter email addresses and press Enter after each one."
          placeholder="Enter email addresses"
          @on-change=${(e) => action('email-change')(e.detail)}
        >
          <kyn-tooltip slot="tooltip" anchorPosition="start">
            <span slot="anchor" class="info-icon">${unsafeSVG(infoIcon)}</span>
            Enter multiple email addresses
          </kyn-tooltip>
        </kyn-multi-input-field>

        <br /><br />

        <kyn-file-uploader
          name="file-uploader"
          .accept=${['image/jpeg', 'image/png']}
          .textStrings=${{
            dragAndDropText: 'Drag files here to upload',
            separatorText: 'or',
            buttonText: 'Browse files',
            maxFileSizeText: 'Max file size',
            supportedFileTypeText: 'Supported file type: ',
            fileTypeDisplyText: '.jpeg, .png',
            invalidFileListLabel: 'Some files could not be added:',
            validFileListLabel: 'Files added:',
            clearListText: 'Clear list',
            fileTypeErrorText: 'Invaild file type',
            fileSizeErrorText: 'Max file size exceeded',
            customFileErrorText: 'Custom file error',
            inlineConfirmAnchorText: 'Delete',
            inlineConfirmConfirmText: 'Confirm',
            inlineConfirmCancelText: 'Cancel',
            validationNotificationTitle: 'Multiple files not allowed',
            validationNotificationMessage: 'Please select only one file.',
          }}
          .validFiles=${validFiles}
          ?multiple=${true}
          @selected-files=${(e) => {
            validFiles = e.detail.validFiles;
          }}
        ></kyn-file-uploader>

        <kyn-button
          type="submit"
          name="test"
          @on-click=${() => {
            // check validity of the overall form
            console.log(
              document.querySelector('form').reportValidity()
                ? 'valid'
                : 'invalid'
            );
          }}
        >
          Submit
        </kyn-button>
      </form>
    `;
  },
};

const patternStyles = html`
  <style>
    .form-pattern {
      display: flex;
      flex-direction: column;
      gap: var(--kd-density-page-section-gap-l, 32px);
      padding: 16px 16px 32px;
      max-width: 864px;
    }
    .form-pattern__section {
      display: flex;
      flex-direction: column;
      gap: 40px;
    }
    .form-pattern__section--sections {
      gap: 24px;
    }
    .form-pattern__header {
      display: flex;
      flex-direction: column;
      gap: var(--kd-density-xs, 8px);
      margin: 0;
      color: var(--kd-color-text-level-primary);
    }
    .form-pattern__header > * {
      margin: 0;
    }
    .form-pattern__fields {
      display: flex;
      flex-direction: column;
      gap: var(--kd-density-page-section-gap-l, 32px);
    }
    .form-pattern__fields--fixed {
      gap: 24px;
    }
    .form-pattern__fields > * {
      max-width: 416px;
    }
    .form-pattern__fields > .form-pattern__row {
      max-width: none;
    }
    .form-pattern__row {
      display: flex;
      flex-wrap: wrap;
      gap: 32px;
    }
    .form-pattern__row > * {
      flex: 1 1 300px;
      max-width: 416px;
    }
    .form-pattern__notifications {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }
    .form-pattern__sub-block {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .form-pattern__inputs {
      display: flex;
      flex-direction: column;
      gap: var(--kd-density-l, 24px);
    }
    .form-pattern__legal p {
      margin: 0 0 12px;
    }
    .form-pattern__legal p:last-child {
      margin-bottom: 0;
    }
    .form-pattern__footer {
      display: flex;
      gap: 16px;
      padding-top: 16px;
    }
  </style>
`;

const submitPattern = (e) => {
  e.preventDefault();
  action('submit')(e);
  const formData = new FormData(e.target);
  for (const pair of formData.entries()) {
    console.log(pair[0] + ', ' + pair[1]);
  }
};

const consentCheckboxes = html`
  <kyn-checkbox-group
    name="consent"
    label="Consent"
    hideLegend
    @on-checkbox-group-change=${(e) =>
      action(e.type)({ ...e, detail: e.detail })}
  >
    <kyn-checkbox value="email">
      I allow Kyndryl to use my contact data and keep me informed of services
      and offerings by email
    </kyn-checkbox>
    <kyn-checkbox value="phone">
      I also allow to be contacted by phone
    </kyn-checkbox>
  </kyn-checkbox-group>
`;

const countryDropdown = html`
  <kyn-dropdown
    label="Country"
    name="country"
    placeholder="Select an option"
    required
    @on-change=${(e) => action(e.type)({ ...e, detail: e.detail })}
  >
    <kyn-dropdown-option value="us">United States</kyn-dropdown-option>
    <kyn-dropdown-option value="ca">Canada</kyn-dropdown-option>
    <kyn-dropdown-option value="uk">United Kingdom</kyn-dropdown-option>
    <kyn-dropdown-option value="in">India</kyn-dropdown-option>
  </kyn-dropdown>
`;

const formFooter = html`
  <div class="form-pattern__footer">
    <kyn-button type="submit" kind="primary">Sign Up</kyn-button>
    <kyn-button kind="secondary">Back</kyn-button>
  </div>
`;

export const InPageForm = {
  render: () => html`
    ${patternStyles}
    <form class="form-pattern" @submit=${submitPattern}>
      <div class="form-pattern__section">
        <div class="form-pattern__header">
          <h2 class="kd-type--body-01">Get Started!</h2>
          <p class="kd-type--body-02">
            Sign up now to start your journey with us. We're excited to have you
            on board!
          </p>
        </div>
        <div class="form-pattern__fields">
          <div class="form-pattern__row">
            <kyn-text-input
              label="First name"
              name="firstName"
              placeholder="Placeholder text"
              maxLength="100"
              required
            ></kyn-text-input>
            <kyn-text-input
              label="Last name"
              name="lastName"
              placeholder="Placeholder text"
              maxLength="100"
              required
            ></kyn-text-input>
          </div>
          <kyn-text-input
            type="email"
            label="Email address"
            name="email"
            placeholder="name@kyndryl.com"
            maxLength="100"
            required
          ></kyn-text-input>
          <kyn-text-input
            type="password"
            label="Password"
            name="password"
            minLength="8"
            invalidText="Password too short"
            required
          ></kyn-text-input>
          ${countryDropdown}
          <kyn-text-input
            type="tel"
            label="Phone number"
            name="phone"
            placeholder="123456789"
            caption="Optional text"
          ></kyn-text-input>
        </div>
      </div>
      <div class="form-pattern__inputs">
        ${consentCheckboxes}
        <div class="form-pattern__legal kd-type--ui-02">
          <p>
            Your consent is optional, and you can withdraw it at any time by
            submitting an
            <kyn-link
              href="https://www.kyndryl.com/us/en/opt-out"
              target="_blank"
              >opt-out request</kyn-link
            >. Also you may unsubscribe from receiving marketing emails by
            clicking the unsubscribe link in each email.
          </p>
          <p>
            By submitting this, you acknowledge you have read and understood the
            <kyn-link
              href="https://www.kyndryl.com/us/en/privacy"
              target="_blank"
              >Kyndryl Privacy Statement</kyn-link
            >.
          </p>
        </div>
      </div>
      ${formFooter}
    </form>
  `,
};

export const FormWithSections = {
  render: () => html`
    ${patternStyles}
    <form class="form-pattern" @submit=${submitPattern}>
      <div class="form-pattern__section form-pattern__section--sections">
        <div class="form-pattern__header">
          <h2 class="kd-type--body-01">Set up new account</h2>
          <p class="kd-type--body-02">
            We will help guide you through the compliance steps in your state
            for setting up your account right away.
          </p>
        </div>
        <div class="form-pattern__fields form-pattern__fields--fixed">
          <div class="form-pattern__row">
            <kyn-text-input
              label="First name"
              name="firstName"
              required
            ></kyn-text-input>
            <kyn-text-input
              label="Last name"
              name="lastName"
              required
            ></kyn-text-input>
          </div>
          <kyn-text-input
            type="email"
            label="Email address"
            name="email"
            required
          ></kyn-text-input>
          <kyn-text-input
            type="password"
            label="Password"
            name="password"
            required
          ></kyn-text-input>
          ${countryDropdown}
          <kyn-text-input
            type="tel"
            label="Phone number"
            name="phone"
          ></kyn-text-input>
        </div>
      </div>
      <kyn-divider></kyn-divider>
      <div class="form-pattern__notifications">
        <div class="form-pattern__header">
          <h3 class="kd-type--body-01">Notifications</h3>
          <p class="kd-type--body-02">
            We'll always let you know about important changes, but you pick what
            else you want to hear about.
          </p>
        </div>
        <div class="form-pattern__sub-block">
          <div class="form-pattern__header">
            <h4 class="kd-type--body-02 kd-type--weight-medium">
              Push Notifications
            </h4>
            <p class="kd-type--body-02">
              These are delivered via SMS to your mobile phone.
            </p>
          </div>
          <kyn-radio-button-group
            name="push"
            label="Push Notifications"
            hideLabel
            @on-radio-group-change=${(e) =>
              action(e.type)({ ...e, detail: e.detail })}
          >
            <kyn-radio-button value="everything">Everything</kyn-radio-button>
            <kyn-radio-button value="email">Same as email</kyn-radio-button>
            <kyn-radio-button value="none">
              No push notifications
            </kyn-radio-button>
          </kyn-radio-button-group>
        </div>
        <div class="form-pattern__inputs">${consentCheckboxes}</div>
      </div>
      ${formFooter}
    </form>
  `,
};

export const ModalFormNarrow = {
  render: () => html`
    ${patternStyles}
    <kyn-modal size="md" titleText="Welcome!" hideFooter>
      <kyn-button slot="anchor">Open Narrow Modal Form</kyn-button>
      <form class="form-pattern__fields" @submit=${submitPattern}>
        <p class="kd-type--ui-02">Enter your work email to get started.</p>
        <kyn-text-input
          type="email"
          label="Work email"
          name="email"
          required
        ></kyn-text-input>
        <kyn-button type="submit" kind="primary">Continue</kyn-button>
      </form>
    </kyn-modal>
  `,
};

export const ModalFormWide = {
  render: () => html`
    ${patternStyles}
    <kyn-modal size="lg" titleText="Create account" okText="Submit">
      <kyn-button slot="anchor">Open Wide Modal Form</kyn-button>
      <form class="form-pattern__fields" @submit=${submitPattern}>
        <div class="form-pattern__row">
          <kyn-text-input
            label="First name"
            name="firstName"
            required
          ></kyn-text-input>
          <kyn-text-input
            label="Last name"
            name="lastName"
            required
          ></kyn-text-input>
        </div>
        <kyn-text-input
          type="email"
          label="Work email"
          name="email"
          required
        ></kyn-text-input>
      </form>
    </kyn-modal>
  `,
};

let validFiles = [];

const handleFileSubmit = () => {
  const fileUploader = document.querySelector('kyn-file-uploader');

  validFiles = validFiles.map((file) => ({
    ...file,
    status: 'uploaded',
  }));

  fileUploader.validFiles = validFiles;
};
