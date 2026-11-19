/// <reference types="vite/client" />

import styles from './filter-chips.css?inline';
import '../../icon/icon';

export type FilterChipsState =
  | 'Default'
  | 'Hover'
  | 'Focused'
  | 'Pressed'
  | 'Disabled';

export type FilterChipsSize = 'Default' | 'Small';

export interface FilterChipsChangeDetail {
  selected: boolean;
  label: string;
  originalEvent?: Event;
}

/**
 * <filter-chips> Web Component
 * Matches Figma component "Filter Chips" (Node 6609:21)
 */
export class FilterChips extends HTMLElement {
  static get observedAttributes(): string[] {
    return [
      'state',
      'selected',
      'size',
      'label',
      'leading-icon',
      'dropdown',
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

  get state(): FilterChipsState {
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
  set state(val: FilterChipsState) {
    this.setAttribute('state', val);
  }

  get selected(): boolean {
    const val = this.getAttribute('selected');
    // Figma lists "false", "true", and "True" (treated as true)
    if (val === 'true' || val === 'True' || val === '') return true;
    return false; // default false in Figma
  }
  set selected(val: boolean) {
    this.setAttribute('selected', val ? 'true' : 'false');
  }

  get size(): FilterChipsSize {
    const val = this.getAttribute('size');
    if (val === 'Small' || val === 'small') {
      return 'Small';
    }
    return 'Default'; // default Default in Figma
  }
  set size(val: FilterChipsSize) {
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

  get dropdown(): boolean {
    const val = this.getAttribute('dropdown');
    if (val === 'true' || val === '') return true;
    return false; // default false in Figma
  }
  set dropdown(val: boolean) {
    this.setAttribute('dropdown', val ? 'true' : 'false');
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

    const changeDetail: FilterChipsChangeDetail = {
      selected: this.selected,
      label: this.label,
      originalEvent: e,
    };

    this.dispatchEvent(
      new CustomEvent<FilterChipsChangeDetail>('chip-change', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: changeDetail,
      })
    );

    this.dispatchEvent(
      new CustomEvent<FilterChipsChangeDetail>('change', {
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

  private render(): void {
    if (!this.shadowRoot) return;

    const currentState = this.state;
    const currentSize = this.size;
    const isSelected = this.selected;
    const isDisabled = this.disabled;

    const sizeClass =
      currentSize === 'Small'
        ? 'cg-filter-chips--small'
        : 'cg-filter-chips--default';

    const selectedClass = isSelected ? 'cg-filter-chips--selected' : '';

    const stateClass =
      currentState === 'Hover'
        ? 'cg-filter-chips--hover'
        : currentState === 'Focused'
          ? 'cg-filter-chips--focused'
          : currentState === 'Pressed'
            ? 'cg-filter-chips--pressed'
            : isDisabled
              ? 'cg-filter-chips--disabled'
              : '';

    const disabledAttr = isDisabled ? 'disabled aria-disabled="true"' : 'aria-disabled="false"';
    const tabindex = isDisabled ? '-1' : '0';

    // Checkmark: shown when Selected is true (size: 16x16 for Default, 14x14 for Small)
    const checkmarkHtml = isSelected
      ? `<cg-icon class="cg-filter-chips__checkmark" name="check" size="16" aria-hidden="true"></cg-icon>`
      : '';

    // Leading icon: shown when leadingIcon is true (Base icons/star: 16x16)
    const leadingIconHtml = this.leadingIcon
      ? `<cg-icon class="cg-filter-chips__leading-icon" name="star" size="16" aria-hidden="true"></cg-icon>`
      : '';

    // Label: text
    const labelHtml = `<span class="cg-filter-chips__label">${this.label}</span>`;

    // Dropdown icon: shown when dropdown is true (Base icons/chevron-down: 16x16)
    const dropdownHtml = this.dropdown
      ? `<cg-icon class="cg-filter-chips__dropdown-icon" name="chevron-down" size="16" aria-hidden="true"></cg-icon>`
      : '';

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div
        class="cg-filter-chips ${sizeClass} ${selectedClass} ${stateClass}"
        role="checkbox"
        tabindex="${tabindex}"
        aria-checked="${isSelected ? 'true' : 'false'}"
        ${disabledAttr}
      >
        ${checkmarkHtml}
        ${leadingIconHtml}
        ${labelHtml}
        ${dropdownHtml}
      </div>
    `;

    const rootEl = this.shadowRoot.querySelector('.cg-filter-chips');
    rootEl?.addEventListener('click', this.handleClick as EventListener);
    rootEl?.addEventListener('keydown', this.handleKeyDown as EventListener);
  }
}

// Define the element once, guarded with customElements.get
if (!customElements.get('filter-chips')) {
  customElements.define('filter-chips', FilterChips);
}

// Global TypeScript interface registration
declare global {
  interface HTMLElementTagNameMap {
    'filter-chips': FilterChips;
  }
}
