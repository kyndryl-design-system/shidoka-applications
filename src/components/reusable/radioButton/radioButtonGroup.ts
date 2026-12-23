import { unsafeSVG } from 'lit-html/directives/unsafe-svg.js';
import { LitElement, html, unsafeCSS } from 'lit';
import {
  customElement,
  property,
  state,
  queryAssignedElements,
} from 'lit/decorators.js';
import { deepmerge } from 'deepmerge-ts';
import RadioButtonGroupScss from './radioButtonGroup.scss?inline';
import { FormMixin } from '../../../common/mixins/form-input';
import errorIcon from '@kyndryl-design-system/shidoka-icons/svg/monochrome/16/error-filled.svg';
import warningIcon from '@kyndryl-design-system/shidoka-icons/svg/monochrome/16/warning-filled.svg';

const _defaultTextStrings = {
  required: 'Required',
  error: 'Error',
  warning: 'Warning',
};

/**
 * Radio button group container.
 * @fires on-radio-group-change - Captures the change event and emits the selected value.`detail:{ value: string }`
 * @slot unnamed - Slot for individual radio buttons.
 * @slot description - Slot for description text.
 * @slot tooltip - Slot for tooltip.
 * @attr {string} [value=''] - The selected value of the radio group.
 * @attr {string} [name=''] - The name of the input, used for form submission.
 * @attr {string} [invalidText=''] - The custom validation message when the input is invalid.
 * @attr {string} [warnText=''] - The custom warning message when the input is in a warning state.
 */
@customElement('kyn-radio-button-group')
export class RadioButtonGroup extends FormMixin(LitElement) {
  static override styles = unsafeCSS(RadioButtonGroupScss);

  /** Label text */
  @property({ type: String })
  accessor label = '';

  /** Makes the input required. */
  @property({ type: Boolean })
  accessor required = false;

  /** Radio button group disabled state. */
  @property({ type: Boolean })
  accessor disabled = false;

  /** Radio button group readonly state. */
  @property({ type: Boolean })
  accessor readonly = false;

  /** Radio button group horizontal layout. */
  @property({ type: Boolean })
  accessor horizontal = false;

  /** Visually hides the label while keeping it accessible to screen readers. */
  @property({ type: Boolean })
  accessor hideLabel = false;

  /** Text string customization. */
  @property({ type: Object })
  accessor textStrings = _defaultTextStrings;

  /** Internal text strings.
   * @internal
   */
  @state()
  accessor _textStrings = _defaultTextStrings;

  /** Whether description slot has content.
   * @internal
   */
  @state()
  accessor _hasDescription = false;

  /**
   * Queries for slotted radio buttons.
   * @ignore
   */
  @queryAssignedElements()
  accessor radioButtons!: Array<any>;

  override render() {
    return html`
      <fieldset
        ?disabled=${this.disabled}
        role="radiogroup"
        aria-disabled=${this.disabled ? 'true' : 'false'}
      >
        <legend class="label-text${this.hideLabel ? ' sr-only' : ''}">
          ${this.required
            ? html`<abbr
                class="required"
                title=${this._textStrings.required}
                aria-label=${this._textStrings.required}
                >*</abbr
              >`
            : null}
          <span>${this.label}</span>
          <slot name="tooltip"></slot>
        </legend>

        <div class="description-text ${this._hasDescription ? '' : 'empty'}">
          <slot
            name="description"
            @slotchange=${(e: Event) =>
              (this._hasDescription =
                (e.target as HTMLSlotElement).assignedNodes().length > 0)}
          ></slot>
        </div>

        ${this._isInvalid
          ? html`
              <div class="error">
                <span
                  class="error-icon"
                  title=${this._textStrings.error}
                  aria-label=${this._textStrings.error}
                >
                  ${unsafeSVG(errorIcon)}
                </span>
                ${this.invalidText || this._internalValidationMsg}
              </div>
            `
          : null}

        <div class="${this.horizontal ? 'horizontal' : ''}">
          <slot @slotchange=${this._handleSlotChange}></slot>
        </div>

        ${this.warnText
          ? html`
              <div
                class="warn warn-text"
                role="alert"
                title=${this._textStrings.warning || 'Warning'}
                tabindex="0"
              >
                <span
                  class="warning-icon"
                  role="img"
                  aria-label=${this._textStrings.warning ||
                  'Warning message icon'}
                >
                  ${unsafeSVG(warningIcon)}
                </span>
                ${this.warnText}
              </div>
            `
          : null}
      </fieldset>
    `;
  }

  private _handleSlotChange() {
    this._updateChildren();
  }

  private _updateChildren() {
    this.radioButtons.forEach((radio) => {
      radio.disabled = radio.hasAttribute('disabled') || this.disabled;
      radio.readonly = radio.hasAttribute('readonly') || this.readonly;
      radio.checked = radio.value === this.value;
      radio.name = this.name;
      radio.required = this.required;
      radio.invalid = this._isInvalid;
    });
  }

  override willUpdate(changedProps: any) {
    if (changedProps.has('textStrings')) {
      this._textStrings = deepmerge(_defaultTextStrings, this.textStrings);
    }
  }

  override updated(changedProps: any) {
    this._onUpdated(changedProps);
    if (
      changedProps.has('value') ||
      changedProps.has('name') ||
      changedProps.has('required') ||
      changedProps.has('disabled') ||
      changedProps.has('readonly') ||
      changedProps.has('invalidText') ||
      changedProps.has('internalValidationMsg')
    ) {
      this._updateChildren();
    }
  }

  private _validate(interacted: Boolean, report: Boolean) {
    const Validity = {
      customError: this.invalidText !== '',
      valueMissing: this.required && this.value === '',
    };
    const InternalMsg =
      this.required && this.value === '' ? 'A selection is required.' : '';
    const ValidationMessage =
      this.invalidText !== '' ? this.invalidText : InternalMsg;
    this._internals.setValidity(
      Validity,
      ValidationMessage,
      this.radioButtons?.[0]
    );
    if (interacted) this._internalValidationMsg = InternalMsg;
    if (report) this._internals.reportValidity();
  }

  private _handleRadioChange(
    e: CustomEvent<{ value: string; checked: boolean }>
  ) {
    if (this.readonly || this.disabled) {
      e.stopPropagation();

      this.radioButtons.forEach((rb) => (rb.checked = rb.value === this.value));
      return;
    }

    this.value = e.detail.value;
    this._validate(true, false);

    this.dispatchEvent(
      new CustomEvent('on-radio-group-change', {
        detail: { value: this.value },
      })
    );
  }

  override connectedCallback() {
    super.connectedCallback();
    this._onConnected();
    this.addEventListener('on-radio-change', (e: any) =>
      this._handleRadioChange(e)
    );
  }

  override disconnectedCallback() {
    this._onDisconnected();
    this.removeEventListener('on-radio-change', (e: any) =>
      this._handleRadioChange(e)
    );
    super.disconnectedCallback();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'kyn-radio-button-group': RadioButtonGroup;
  }
}
