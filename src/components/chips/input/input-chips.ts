/// <reference types="vite/client" />

import styles from './input-chips.css?inline';
import '../../icon/icon';

export type InputChipsState =
  | 'Default'
  | 'Hover'
  | 'Focused'
  | 'Pressed'
  | 'Disabled';

export type InputChipsSize = 'Default' | 'small';

export interface InputChipsChangeDetail {
  selected: boolean;
  label: string;
  originalEvent?: Event;
}

export interface InputChipsRemoveDetail {
  label: string;
  originalEvent?: Event;
}

/**
 * <input-chips> Web Component
 * Matches Figma component "Input Chips" (Node 6580:699)
 */
export class InputChips extends HTMLElement {
  static get observedAttributes(): string[] {
    return [
      'state',
      'selected',
      'size',
      'label',
      'leading-icon',
      'close',
      'avatar',
      'disabled',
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

  // --- Properties with Figma exact names, values and defaults ---

  get state(): InputChipsState {
    if (this.hasAttribute('disabled')) return 'Disabled';
    const val = this.getAttribute('state');
    if (
      val === 'Hover' ||
      val === 'Focused' ||
      val === 'Pressed' ||
      val === 'Disabled' ||
      val === 'Default'
    ) {
      return val;
    }
    return 'Default';
  }
  set state(val: InputChipsState) {
    this.setAttribute('state', val);
  }

  get selected(): boolean {
    const val = this.getAttribute('selected');
    if (val === 'true' || val === '') return true;
    return false; // default false in Figma
  }
  set selected(val: boolean) {
    this.setAttribute('selected', val ? 'true' : 'false');
  }

  get size(): InputChipsSize {
    const val = this.getAttribute('size');
    if (val === 'small' || val === 'Default') {
      return val;
    }
    return 'Default'; // default Default in Figma
  }
  set size(val: InputChipsSize) {
    this.setAttribute('size', val);
  }

  get label(): string {
    return this.getAttribute('label') ?? 'Label'; // default "Label" in Figma
  }
  set label(val: string) {
    this.setAttribute('label', val);
  }

  get leadingIcon(): boolean {
    const val = this.getAttribute('leading-icon');
    if (val === 'true' || val === '') return true;
    return false; // default false in Figma
  }
  set leadingIcon(val: boolean) {
    this.setAttribute('leading-icon', val ? 'true' : 'false');
  }

  get close(): boolean {
    const val = this.getAttribute('close');
    if (val === 'false') return false;
    return true; // default true in Figma
  }
  set close(val: boolean) {
    this.setAttribute('close', val ? 'true' : 'false');
  }

  get avatar(): boolean {
    const val = this.getAttribute('avatar');
    if (val === 'true' || val === '') return true;
    return false; // default false in Figma
  }
  set avatar(val: boolean) {
    this.setAttribute('avatar', val ? 'true' : 'false');
  }

  get disabled(): boolean {
    return this.state === 'Disabled' || this.hasAttribute('disabled');
  }
  set disabled(val: boolean) {
    if (val) {
      this.setAttribute('disabled', '');
      this.setAttribute('state', 'Disabled');
    } else {
      this.removeAttribute('disabled');
      if (this.getAttribute('state') === 'Disabled') {
        this.setAttribute('state', 'Default');
      }
    }
  }

  private handleClick = (e: MouseEvent): void => {
    if (this.disabled) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    this.selected = !this.selected;

    const changeDetail: InputChipsChangeDetail = {
      selected: this.selected,
      label: this.label,
      originalEvent: e,
    };

    this.dispatchEvent(
      new CustomEvent<InputChipsChangeDetail>('chip-change', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: changeDetail,
      })
    );

    this.dispatchEvent(
      new CustomEvent<InputChipsChangeDetail>('change', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: changeDetail,
      })
    );
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (this.disabled) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this.handleClick(e as unknown as MouseEvent);
    }
  };

  private handleCloseClick = (e: MouseEvent): void => {
    e.stopPropagation();
    e.preventDefault();

    if (this.disabled) return;

    const removeDetail: InputChipsRemoveDetail = {
      label: this.label,
      originalEvent: e,
    };

    this.dispatchEvent(
      new CustomEvent<InputChipsRemoveDetail>('chip-remove', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: removeDetail,
      })
    );

    this.dispatchEvent(
      new CustomEvent<InputChipsRemoveDetail>('remove', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: removeDetail,
      })
    );
  };

  private handleCloseKeyDown = (e: KeyboardEvent): void => {
    if (this.disabled) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Backspace' || e.key === 'Delete') {
      e.stopPropagation();
      e.preventDefault();
      this.handleCloseClick(e as unknown as MouseEvent);
    }
  };

  private render(): void {
    if (!this.shadowRoot) return;

    const currentState = this.state;
    const currentSize = this.size;
    const isSelected = this.selected;
    const isDisabled = this.disabled;

    const sizeClass =
      currentSize === 'small'
        ? 'cg-input-chips--small'
        : 'cg-input-chips--default';

    const selectedClass = isSelected ? 'cg-input-chips--selected' : '';

    const stateClass =
      currentState === 'Hover'
        ? 'cg-input-chips--hover'
        : currentState === 'Focused'
          ? 'cg-input-chips--focused'
          : currentState === 'Pressed'
            ? 'cg-input-chips--pressed'
            : isDisabled
              ? 'cg-input-chips--disabled'
              : '';

    const disabledAttr = isDisabled ? 'disabled aria-disabled="true"' : 'aria-disabled="false"';
    const tabindex = isDisabled ? '-1' : '0';

    const avatarHtml = this.avatar
      ? `<span class="cg-input-chips__avatar" aria-hidden="true"><slot name="avatar"><span class="cg-input-chips__avatar-placeholder"></span></slot></span>`
      : '';

    const leadingIconHtml = this.leadingIcon
      ? `<cg-icon class="cg-input-chips__leading-icon" name="star" size="16" aria-hidden="true"></cg-icon>`
      : '';

    const labelHtml = `<span class="cg-input-chips__label">${this.label}</span>`;

    // Size of the close X: 24 for default-size disabled unselected chip, 20.57 for all others
    const closeIconSize = !isSelected && !isDisabled && currentSize === 'Default' ? '24' : '24';

    const closeHtml = this.close
      ? `<button
          type="button"
          class="cg-input-chips__close-btn"
          aria-label="Remove ${this.label}"
          tabindex="${tabindex}"
          ${isDisabled ? 'disabled' : ''}
        >
          <cg-icon class="cg-input-chips__close-icon" name="x" size="${closeIconSize}" aria-hidden="true"></cg-icon>
        </button>`
      : '';

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div
        class="cg-input-chips ${sizeClass} ${selectedClass} ${stateClass}"
        role="button"
        tabindex="${tabindex}"
        aria-pressed="${isSelected ? 'true' : 'false'}"
        ${disabledAttr}
      >
        ${avatarHtml}
        ${leadingIconHtml}
        ${labelHtml}
        ${closeHtml}
      </div>
    `;

    const rootEl = this.shadowRoot.querySelector('.cg-input-chips');
    rootEl?.addEventListener('click', this.handleClick as EventListener);
    rootEl?.addEventListener('keydown', this.handleKeyDown as EventListener);

    const closeBtn = this.shadowRoot.querySelector('.cg-input-chips__close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', this.handleCloseClick as EventListener);
      closeBtn.addEventListener('keydown', this.handleCloseKeyDown as EventListener);
    }
  }
}

// Define the element once, guarded with customElements.get
if (!customElements.get('input-chips')) {
  customElements.define('input-chips', InputChips);
}

// Global TypeScript interface registration
declare global {
  interface HTMLElementTagNameMap {
    'input-chips': InputChips;
  }
}