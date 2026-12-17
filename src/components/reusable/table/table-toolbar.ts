import { LitElement, html, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

import styles from './table-toolbar.scss?inline';

/**
 * `kyn-table-toolbar` Web Component.
 *
 * This component provides a toolbar for tables, primarily featuring a title and additional content.
 * The title is rendered prominently, while the slot can be used for controls, buttons, or other interactive elements.
 *
 * @slot unnamed - The primary content slot for controls, buttons, or other toolbar content.
 */
@customElement('kyn-table-toolbar')
export class TableToolbar extends LitElement {
  static override styles = unsafeCSS(styles);

  /**The title for the toolbar */
  @property({ type: String })
  accessor tableTitle = '';

  /**The subtitle for the toolbar */
  @property({ type: String })
  accessor tableSubtitle = '';

  /** @internal */
  @state()
  accessor _hasSlotContent = false;

  private _handleSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    this._hasSlotContent = slot
      .assignedNodes({ flatten: true })
      .some(
        (node) =>
          node.nodeType === Node.ELEMENT_NODE ||
          (node.textContent ?? '').trim() !== ''
      );
  }

  override render() {
    return html`
      <div
        class="title-wrapper"
        ?hidden=${!this.tableTitle && !this.tableSubtitle}
      >
        ${this.tableTitle
          ? html`<div class="title">${this.tableTitle}</div>`
          : ''}
        ${this.tableSubtitle
          ? html`<div class="subtitle">${this.tableSubtitle}</div>`
          : ''}
      </div>

      <div class="slot-wrapper" ?hidden=${!this._hasSlotContent}>
        <slot @slotchange=${this._handleSlotChange}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'kyn-table-toolbar': TableToolbar;
  }
}
