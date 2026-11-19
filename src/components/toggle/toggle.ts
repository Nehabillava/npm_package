/// <reference types="vite/client" />

import styles from './toggle.css?inline';
import '../icon/icon';

export type ToggleState =
  | 'Default'
  | 'Hovered'
  | 'Focussed'
  | 'Pressed'
  | 'Disabled'
  | 'Hover'
  | 'Focused';

export interface ToggleChangeDetail {
  selected: boolean;
  checked: boolean;
  originalEvent?: Event;
}

/**
 * <toggle-switch> Web Component
 * Matches Figma component "Toggle switch"
 */
export class ToggleSwitch extends HTMLElement {
  static get observedAttributes(): string[] {
    return [
      'selected',
      'checked',
      'icon',
      'icon-name',
      'icon-instance',
      'states',
      'state',
      'disabled',
      'aria-label',
      'aria-labelledby',
      'name',
      'value',
    ];
  }

  private _internals?: ElementInternals;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    if ('attachInternals' in this) {
      try {
        this._internals = this.attachInternals();
      } catch {
        // ElementInternals not supported in this environment
      }
    }
  }

  connectedCallback(): void {
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'switch');
    }
    this.updateAriaAttributes();
    this.render();
  }

  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null
  ): void {
    if (oldValue === newValue) return;
    this.updateAriaAttributes();
    this.render();
  }

  // --- Properties with Figma exact names and defaults ---

  get selected(): boolean {
    const val = this.getAttribute('selected');
    if (val === 'true' || val === '') return true;
    const checkedVal = this.getAttribute('checked');
    if (checkedVal === 'true' || checkedVal === '') return true;
    return false;
  }
  set selected(val: boolean) {
    if (val) {
      this.setAttribute('selected', 'true');
    } else {
      this.removeAttribute('selected');
      this.removeAttribute('checked');
    }
  }

  /**
   * Alias for `selected` matching standard HTML boolean attribute
   */
  get checked(): boolean {
    return this.selected;
  }
  set checked(val: boolean) {
    this.selected = val;
  }

  get icon(): boolean {
    const val = this.getAttribute('icon');
    return val === 'true' || val === '';
  }
  set icon(val: boolean) {
    if (val) {
      this.setAttribute('icon', 'true');
    } else {
      this.removeAttribute('icon');
    }
  }

  get iconName(): string {
    return this.getAttribute('icon-name') || this.getAttribute('icon-instance') || '';
  }
  set iconName(val: string) {
    if (val && val !== '(default)') {
      this.setAttribute('icon-name', val);
    } else {
      this.removeAttribute('icon-name');
      this.removeAttribute('icon-instance');
    }
  }

  get iconInstance(): string {
    return this.iconName;
  }
  set iconInstance(val: string) {
    this.iconName = val;
  }

  get states(): ToggleState {
    const val = this.getAttribute('states') || this.getAttribute('state');
    if (
      val === 'Hovered' ||
      val === 'Hover' ||
      val === 'Focussed' ||
      val === 'Focused' ||
      val === 'Pressed' ||
      val === 'Disabled'
    ) {
      return val as ToggleState;
    }
    return 'Default';
  }
  set states(val: ToggleState) {
    this.setAttribute('states', val);
  }

  /**
   * Alias for `states`
   */
  get state(): ToggleState {
    return this.states;
  }
  set state(val: ToggleState) {
    this.states = val;
  }

  get disabled(): boolean {
    const isStateDisabled = this.states === 'Disabled';
    const hasAttr = this.hasAttribute('disabled') && this.getAttribute('disabled') !== 'false';
    return isStateDisabled || hasAttr;
  }
  set disabled(val: boolean) {
    if (val) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
      if (this.states === 'Disabled') {
        this.states = 'Default';
      }
    }
  }

  get value(): string {
    return this.getAttribute('value') || 'on';
  }
  set value(val: string) {
    this.setAttribute('value', val);
  }

  get name(): string | null {
    return this.getAttribute('name');
  }
  set name(val: string | null) {
    if (val) {
      this.setAttribute('name', val);
    } else {
      this.removeAttribute('name');
    }
  }

  public toggle(): void {
    if (this.disabled) return;
    this.selected = !this.selected;
    this.dispatchChangeEvent();
  }

  private updateAriaAttributes(): void {
    this.setAttribute('aria-checked', this.selected ? 'true' : 'false');
    if (this.disabled) {
      this.setAttribute('aria-disabled', 'true');
      this.setAttribute('tabindex', '-1');
    } else {
      this.removeAttribute('aria-disabled');
      if (!this.hasAttribute('tabindex')) {
        this.setAttribute('tabindex', '0');
      }
    }
  }

  private dispatchChangeEvent(originalEvent?: Event): void {
    const detail: ToggleChangeDetail = {
      selected: this.selected,
      checked: this.selected,
      originalEvent,
    };

    const toggleEvent = new CustomEvent<ToggleChangeDetail>('toggle-change', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail,
    });
    this.dispatchEvent(toggleEvent);

    const changeEvent = new CustomEvent<ToggleChangeDetail>('change', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail,
    });
    this.dispatchEvent(changeEvent);
  }

  private handleClick = (e: MouseEvent): void => {
    if (this.disabled) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    this.selected = !this.selected;
    this.dispatchChangeEvent(e);
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (this.disabled) return;
    if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') {
      e.preventDefault();
      this.selected = !this.selected;
      this.dispatchChangeEvent(e);
    }
  };

  private render(): void {
    if (!this.shadowRoot) return;

    const isSelected = this.selected;
    const showIcon = this.icon;
    const currentState = this.states;
    const isDisabled = this.disabled;

    const selectedClass = isSelected ? 'cg-toggle--selected' : 'cg-toggle--unselected';

    let stateClass = '';
    if (isDisabled || currentState === 'Disabled') {
      stateClass = 'cg-toggle--disabled';
    } else if (currentState === 'Hovered' || currentState === 'Hover') {
      stateClass = 'cg-toggle--hovered';
    } else if (currentState === 'Focussed' || currentState === 'Focused') {
      stateClass = 'cg-toggle--focused';
    } else if (currentState === 'Pressed') {
      stateClass = 'cg-toggle--pressed';
    }

    const disabledAttr = isDisabled ? 'disabled aria-disabled="true"' : '';
    const ariaLabel = this.getAttribute('aria-label');
    const ariaLabelAttr = ariaLabel ? `aria-label="${ariaLabel}"` : '';

    let resolvedIcon = this.iconName;
    if (!resolvedIcon || resolvedIcon === '(default)') {
      resolvedIcon = isSelected ? 'check' : 'x';
    }
    const iconHtml = showIcon
      ? `<cg-icon class="cg-toggle__icon" name="${resolvedIcon}" size="16" aria-hidden="true"></cg-icon>`
      : '';

    const haloHtml = `<span class="cg-toggle__halo" aria-hidden="true"></span>`;

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <button
        type="button"
        class="cg-toggle ${selectedClass} ${stateClass}"
        role="switch"
        aria-checked="${isSelected ? 'true' : 'false'}"
        ${disabledAttr}
        ${ariaLabelAttr}
      >
        <span class="cg-toggle__track">
          <span class="cg-toggle__thumb">
            ${haloHtml}
            ${iconHtml}
          </span>
        </span>
      </button>
    `;

    const btn = this.shadowRoot.querySelector('button');
    btn?.addEventListener('click', this.handleClick as EventListener);
    this.removeEventListener('keydown', this.handleKeyDown as EventListener);
    this.addEventListener('keydown', this.handleKeyDown as EventListener);
  }
}

// Define custom elements
if (!customElements.get('toggle-switch')) {
  customElements.define('toggle-switch', ToggleSwitch);
}

if (!customElements.get('cg-toggle-switch')) {
  customElements.define('cg-toggle-switch', class extends ToggleSwitch {});
}

// Global TypeScript interface registration
declare global {
  interface HTMLElementTagNameMap {
    'toggle-switch': ToggleSwitch;
    'cg-toggle-switch': ToggleSwitch;
  }
}
