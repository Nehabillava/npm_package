/// <reference types="vite/client" />

import styles from './alert.css?inline';
import '../button/button';
import '../icon/icon';
import type { IconName } from '../icon/icon';

export type AlertType = 'Default' | 'Success' | 'Warning' | 'Error';

export interface AlertClickDetail {
  alert: AlertBox;
  type: AlertType;
  originalEvent: Event;
}

/**
 * <alert-box> Web Component
 * Matches Figma component "Alert" (Node 6282:75)
 */
export class AlertBox extends HTMLElement {
  static get observedAttributes(): string[] {
    return [
      'type',
      'title',
      'description',
      'show-description',
      'show description',
      'show-leading-icon',
      'show leading icon',
      'leading-icon',
      'leading icon',
      'show-primary-button',
      'show primary button',
      'show-secondary-button',
      'show secondary button',
      'show-close',
      'show close',
    ];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null
  ): void {
    if (oldValue === newValue) return;
    this.render();
  }

  // --- Properties with Figma exact names and defaults ---

  get type(): AlertType {
    const val = this.getAttribute('type');
    if (val === 'Success' || val === 'Warning' || val === 'Error') {
      return val;
    }
    if (val?.toLowerCase() === 'success') return 'Success';
    if (val?.toLowerCase() === 'warning') return 'Warning';
    if (val?.toLowerCase() === 'error') return 'Error';
    return 'Default';
  }
  set type(val: AlertType) {
    this.setAttribute('type', val);
  }

  get title(): string {
    return this.getAttribute('title') ?? 'Item added successfully';
  }
  set title(val: string) {
    this.setAttribute('title', val);
  }

  get description(): string {
    return (
      this.getAttribute('description') ??
      'This is an alert with icon, title and description.'
    );
  }
  set description(val: string) {
    this.setAttribute('description', val);
  }

  get showDescription(): boolean {
    return this._getBoolean('show-description', 'show description', true);
  }
  set showDescription(val: boolean) {
    this._setBoolean('show-description', val);
  }

  get showLeadingIcon(): boolean {
    return this._getBoolean('show-leading-icon', 'show leading icon', true);
  }
  set showLeadingIcon(val: boolean) {
    this._setBoolean('show-leading-icon', val);
  }

  get leadingIcon(): string {
    return (
      this.getAttribute('leading-icon') ||
      this.getAttribute('leading icon') ||
      'check-square'
    );
  }
  set leadingIcon(val: string) {
    this.setAttribute('leading-icon', val);
  }

  get showPrimaryButton(): boolean {
    return this._getBoolean('show-primary-button', 'show primary button', true);
  }
  set showPrimaryButton(val: boolean) {
    this._setBoolean('show-primary-button', val);
  }

  get showSecondaryButton(): boolean {
    return this._getBoolean(
      'show-secondary-button',
      'show secondary button',
      true
    );
  }
  set showSecondaryButton(val: boolean) {
    this._setBoolean('show-secondary-button', val);
  }

  get showClose(): boolean {
    return this._getBoolean('show-close', 'show close', true);
  }
  set showClose(val: boolean) {
    this._setBoolean('show-close', val);
  }

  private _getBoolean(kebab: string, space: string, defaultVal: boolean): boolean {
    const val = this.getAttribute(kebab) ?? this.getAttribute(space);
    if (val === null) return defaultVal;
    if (val === 'false' || val === '0') return false;
    return true;
  }

  private _setBoolean(kebab: string, val: boolean): void {
    if (val) {
      this.setAttribute(kebab, 'true');
    } else {
      this.setAttribute(kebab, 'false');
    }
  }

  private render(): void {
    if (!this.shadowRoot) return;

    const currentType = this.type;
    const typeClass = `cg-alert--${currentType.toLowerCase()}`;

    const leadingIconHtml = this.showLeadingIcon
      ? `
        <div class="cg-alert__icon" aria-hidden="true">
          <cg-icon class="cg-alert__leading-icon" name="${this.leadingIcon}" size="24x24"></cg-icon>
        </div>
      `
      : '';

    const descriptionHtml = this.showDescription
      ? `<p class="cg-alert__description">${this.description}</p>`
      : '';

    const primaryButtonHtml = this.showPrimaryButton
      ? `<cg-button class="cg-alert__primary-button" variant="primary" size="md">Button</cg-button>`
      : '';

    const secondaryButtonHtml = this.showSecondaryButton
      ? `<cg-button class="cg-alert__secondary-button" variant="ghost" size="md">Button</cg-button>`
      : '';

    const closeButtonHtml = this.showClose
      ? `<cg-button class="cg-alert__close-button" variant="ghost" size="sm" icon-only leading-icon="x" aria-label="Close"></cg-button>`
      : '';

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div class="cg-alert ${typeClass}" role="alert">
        <div class="cg-alert__inner">
          <div class="cg-alert__content">
            ${leadingIconHtml}
            <div class="cg-alert__text">
              <p class="cg-alert__title">${this.title}</p>
              ${descriptionHtml}
            </div>
          </div>
          <div class="cg-alert__actions">
            ${primaryButtonHtml}
            ${secondaryButtonHtml}
            ${closeButtonHtml}
          </div>
        </div>
        <span class="cg-alert__accent" aria-hidden="true"></span>
      </div>
    `;

    // Fire custom events for the primary, secondary and close buttons
    const primaryBtn = this.shadowRoot.querySelector(
      '.cg-alert__primary-button'
    );
    primaryBtn?.addEventListener('click', (e: Event) => {
      e.stopPropagation();
      this.dispatchEvent(
        new CustomEvent<AlertClickDetail>('primary-click', {
          bubbles: true,
          composed: true,
          detail: {
            alert: this,
            type: this.type,
            originalEvent: e,
          },
        })
      );
    });

    const secondaryBtn = this.shadowRoot.querySelector(
      '.cg-alert__secondary-button'
    );
    secondaryBtn?.addEventListener('click', (e: Event) => {
      e.stopPropagation();
      this.dispatchEvent(
        new CustomEvent<AlertClickDetail>('secondary-click', {
          bubbles: true,
          composed: true,
          detail: {
            alert: this,
            type: this.type,
            originalEvent: e,
          },
        })
      );
    });

    const closeBtn = this.shadowRoot.querySelector('.cg-alert__close-button');
    closeBtn?.addEventListener('click', (e: Event) => {
      e.stopPropagation();
      const closeEvent = new CustomEvent<AlertClickDetail>('close', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: {
          alert: this,
          type: this.type,
          originalEvent: e,
        },
      });
      this.dispatchEvent(closeEvent);
      if (!closeEvent.defaultPrevented) {
        this.remove();
      }
    });
  }
}

// Define custom elements
if (!customElements.get('alert-box')) {
  customElements.define('alert-box', AlertBox);
}

// Global TypeScript interface registration
declare global {
  interface HTMLElementTagNameMap {
    'alert-box': AlertBox;
  }
}

// Optional functional export for backward compatibility
export interface AlertProps {
  type?: AlertType;
  title?: string;
  description?: string;
  showDescription?: boolean;
  showLeadingIcon?: boolean;
  leadingIcon?: string;
  showPrimaryButton?: boolean;
  showSecondaryButton?: boolean;
  showClose?: boolean;
  className?: string;
}

export const Alert = (props: AlertProps = {}): AlertBox => {
  const el = document.createElement('alert-box');
  if (props.type) el.type = props.type;
  if (props.title !== undefined) el.title = props.title;
  if (props.description !== undefined) el.description = props.description;
  if (props.showDescription !== undefined) el.showDescription = props.showDescription;
  if (props.showLeadingIcon !== undefined) el.showLeadingIcon = props.showLeadingIcon;
  if (props.leadingIcon) el.leadingIcon = props.leadingIcon;
  if (props.showPrimaryButton !== undefined) el.showPrimaryButton = props.showPrimaryButton;
  if (props.showSecondaryButton !== undefined) el.showSecondaryButton = props.showSecondaryButton;
  if (props.showClose !== undefined) el.showClose = props.showClose;
  if (props.className) el.className = props.className;
  return el;
};

export default AlertBox;
