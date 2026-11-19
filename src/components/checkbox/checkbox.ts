/// <reference types="vite/client" />

import styles from './checkbox.css?inline';
import '../icon/icon';

export type CheckboxType = 'Selected' | 'Intermediate' | 'Indeterminate' | 'Unselected';
export type CheckboxState =
  | 'Default'
  | 'Enabled'
  | 'Disabled'
  | 'Hovered'
  | 'Focused'
  | 'Pressed'
  | 'Hover'
  | 'Focus';

export interface CheckboxChangeDetail {
  checked: boolean;
  selected: boolean;
  indeterminate: boolean;
  type: CheckboxType;
  value: string;
  name: string;
  originalEvent?: Event;
}

/**
 * <cg-checkbox> Web Component
 * Matches Figma component "Checkboxes" (Node 6469:392)
 *
 * Types:
 *  - Selected (18px box with 16px tick/check icon)
 *  - Intermediate / Indeterminate (18px box with 16px minus icon)
 *  - Unselected (18px box with 1px border and empty surface)
 *
 * States:
 *  - Default / Enabled
 *  - Disabled
 *  - Hovered
 *  - Focused
 *  - Pressed
 */
export class Checkbox extends HTMLElement {
  static formAssociated = true;

  static get observedAttributes(): string[] {
    return [
      'checked',
      'selected',
      'indeterminate',
      'intermediate',
      'type',
      'disabled',
      'states',
      'state',
      'name',
      'value',
      'label',
      'icon-name',
      'icon-instance',
      'aria-label',
      'aria-labelledby',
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
        // ElementInternals not supported in test/SSR environment
      }
    }
  }

  connectedCallback(): void {
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'checkbox');
    }
    if (!this.hasAttribute('tabindex') && !this.disabled) {
      this.setAttribute('tabindex', '0');
    }
    this.updateAria();
    this.render();
  }

  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null
  ): void {
    if (oldValue === newValue) return;
    if (
      name === 'checked' ||
      name === 'selected' ||
      name === 'indeterminate' ||
      name === 'intermediate' ||
      name === 'type' ||
      name === 'disabled'
    ) {
      this.updateAria();
    }
    this.render();
  }

  // --- Properties ---

  get indeterminate(): boolean {
    const typeAttr = this.getAttribute('type');
    if (typeAttr === 'Intermediate' || typeAttr === 'Indeterminate') return true;

    const indAttr = this.getAttribute('indeterminate');
    if (indAttr !== null && indAttr !== 'false') return true;

    const interAttr = this.getAttribute('intermediate');
    return interAttr !== null && interAttr !== 'false';
  }
  set indeterminate(val: boolean) {
    if (val) {
      this.setAttribute('indeterminate', 'true');
      this.removeAttribute('checked');
      this.removeAttribute('selected');
    } else {
      this.removeAttribute('indeterminate');
      this.removeAttribute('intermediate');
    }
  }

  get intermediate(): boolean {
    return this.indeterminate;
  }
  set intermediate(val: boolean) {
    this.indeterminate = val;
  }

  get checked(): boolean {
    if (this.indeterminate) return false;

    const typeAttr = this.getAttribute('type');
    if (typeAttr === 'Selected') return true;
    if (typeAttr === 'Unselected') return false;

    const checkedAttr = this.getAttribute('checked');
    if (checkedAttr !== null && checkedAttr !== 'false') return true;

    const selectedAttr = this.getAttribute('selected');
    return selectedAttr !== null && selectedAttr !== 'false';
  }
  set checked(val: boolean) {
    if (val) {
      this.setAttribute('checked', 'true');
      this.removeAttribute('indeterminate');
      this.removeAttribute('intermediate');
      if (this.getAttribute('type') === 'Unselected') {
        this.setAttribute('type', 'Selected');
      }
    } else {
      this.removeAttribute('checked');
      this.removeAttribute('selected');
      if (this.getAttribute('type') === 'Selected') {
        this.setAttribute('type', 'Unselected');
      }
    }
  }

  get selected(): boolean {
    return this.checked;
  }
  set selected(val: boolean) {
    this.checked = val;
  }

  get type(): CheckboxType {
    if (this.indeterminate) return 'Intermediate';
    if (this.checked) return 'Selected';
    return 'Unselected';
  }
  set type(val: CheckboxType) {
    if (val === 'Intermediate' || val === 'Indeterminate') {
      this.indeterminate = true;
      this.setAttribute('type', 'Intermediate');
    } else if (val === 'Selected') {
      this.indeterminate = false;
      this.checked = true;
      this.setAttribute('type', 'Selected');
    } else {
      this.indeterminate = false;
      this.checked = false;
      this.setAttribute('type', 'Unselected');
    }
  }

  get disabled(): boolean {
    const statesAttr = this.getAttribute('states') || this.getAttribute('state');
    if (statesAttr === 'Disabled') return true;
    const attr = this.getAttribute('disabled');
    return attr !== null && attr !== 'false';
  }
  set disabled(val: boolean) {
    if (val) {
      this.setAttribute('disabled', '');
      this.setAttribute('tabindex', '-1');
    } else {
      this.removeAttribute('disabled');
      this.setAttribute('tabindex', '0');
    }
  }

  get states(): CheckboxState {
    const attr = this.getAttribute('states') || this.getAttribute('state');
    if (
      attr === 'Disabled' ||
      attr === 'Hovered' ||
      attr === 'Hover' ||
      attr === 'Focused' ||
      attr === 'Focus' ||
      attr === 'Pressed' ||
      attr === 'Enabled' ||
      attr === 'Default'
    ) {
      return attr;
    }
    return this.disabled ? 'Disabled' : 'Default';
  }
  set states(val: CheckboxState) {
    if (val && val !== 'Default' && val !== 'Enabled') {
      this.setAttribute('states', val);
    } else {
      this.removeAttribute('states');
      this.removeAttribute('state');
    }
  }

  get name(): string {
    return this.getAttribute('name') || '';
  }
  set name(val: string) {
    if (val) {
      this.setAttribute('name', val);
    } else {
      this.removeAttribute('name');
    }
  }

  get value(): string {
    return this.getAttribute('value') || 'on';
  }
  set value(val: string) {
    if (val) {
      this.setAttribute('value', val);
    } else {
      this.removeAttribute('value');
    }
  }

  get label(): string {
    return this.getAttribute('label') || '';
  }
  set label(val: string) {
    if (val) {
      this.setAttribute('label', val);
    } else {
      this.removeAttribute('label');
    }
  }

  get iconName(): string {
    return this.getAttribute('icon-name') || this.getAttribute('icon-instance') || '';
  }
  set iconName(val: string) {
    if (val) {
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

  // --- Internal Methods & ARIA ---

  private updateAria(): void {
    this.setAttribute('role', 'checkbox');

    if (this.indeterminate) {
      this.setAttribute('aria-checked', 'mixed');
    } else if (this.checked) {
      this.setAttribute('aria-checked', 'true');
    } else {
      this.setAttribute('aria-checked', 'false');
    }

    if (this.disabled) {
      this.setAttribute('aria-disabled', 'true');
      this.setAttribute('tabindex', '-1');
    } else {
      this.removeAttribute('aria-disabled');
      if (!this.hasAttribute('tabindex')) {
        this.setAttribute('tabindex', '0');
      }
    }

    if (this._internals) {
      try {
        this._internals.setFormValue(this.checked ? this.value : null);
      } catch {
        // ElementInternals setFormValue not supported in environment
      }
    }
  }

  public toggle(): void {
    if (this.disabled) return;

    if (this.indeterminate) {
      // Transition from intermediate to selected
      this.indeterminate = false;
      this.checked = true;
    } else {
      this.checked = !this.checked;
    }

    this.dispatchEvents();
  }

  private dispatchEvents(originalEvent?: Event): void {
    const detail: CheckboxChangeDetail = {
      checked: this.checked,
      selected: this.checked,
      indeterminate: this.indeterminate,
      type: this.type,
      value: this.value,
      name: this.name,
      originalEvent,
    };

    this.dispatchEvent(
      new CustomEvent('change', {
        detail,
        bubbles: true,
        composed: true,
      })
    );
    this.dispatchEvent(
      new CustomEvent('input', {
        detail,
        bubbles: true,
        composed: true,
      })
    );
    this.dispatchEvent(
      new CustomEvent('checkbox-change', {
        detail,
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleClick = (e: MouseEvent): void => {
    if (this.disabled) return;
    this.toggle();
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (this.disabled) return;
    if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      this.toggle();
    }
  };

  public render(): void {
    if (!this.shadowRoot) return;

    const isIndeterminate = this.indeterminate;
    const isChecked = this.checked;
    const isDisabled = this.disabled;
    const currentStates = this.states;

    // Type classes: cg-checkbox--selected | cg-checkbox--intermediate | cg-checkbox--unselected
    let typeClass = 'cg-checkbox--unselected';
    if (isIndeterminate) {
      typeClass = 'cg-checkbox--intermediate';
    } else if (isChecked) {
      typeClass = 'cg-checkbox--selected';
    }

    // State classes: cg-checkbox--hovered | cg-checkbox--focused | cg-checkbox--pressed | cg-checkbox--disabled
    let stateClass = '';
    if (isDisabled) {
      stateClass = 'cg-checkbox--disabled';
    } else if (currentStates === 'Hovered' || currentStates === 'Hover') {
      stateClass = 'cg-checkbox--hovered';
    } else if (currentStates === 'Focused' || currentStates === 'Focus') {
      stateClass = 'cg-checkbox--focused';
    } else if (currentStates === 'Pressed') {
      stateClass = 'cg-checkbox--pressed';
    }

    const wrapperDisabledClass = isDisabled ? 'cg-checkbox-wrapper--disabled' : '';
    const labelText = this.label;
    const ariaLabel = this.getAttribute('aria-label');
    const ariaLabelAttr = ariaLabel ? `aria-label="${ariaLabel}"` : '';

    // Icon handling:
    // - Selected displays check icon with icon/on-fill (#ffffff) across all states (including disabled)
    // - Intermediate displays minus icon with icon/on-fill (#ffffff), or disabled-fg (#9ca3af) when disabled
    // - Unselected displays NO icon
    let iconHtml = '';
    const iconColor =
      isIndeterminate && isDisabled
        ? 'var(--cg-color-disabled-fg)'
        : 'var(--cg-color-icon-on-fill)';

    if (isIndeterminate) {
      const resolvedIcon =
        this.iconName && this.iconName !== '(default)' ? this.iconName : 'minus';
      iconHtml = `
        <span class="cg-checkbox__icon">
          <cg-icon name="${resolvedIcon}" size="16" color="${iconColor}" aria-hidden="true"></cg-icon>
        </span>
      `;
    } else if (isChecked) {
      const resolvedIcon =
        this.iconName && this.iconName !== '(default)' ? this.iconName : 'check';
      iconHtml = `
        <span class="cg-checkbox__icon">
          <cg-icon name="${resolvedIcon}" size="16" color="${iconColor}" aria-hidden="true"></cg-icon>
        </span>
      `;
    }

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <label class="cg-checkbox-wrapper ${wrapperDisabledClass}">
        <input
          type="checkbox"
          class="cg-checkbox__native"
          name="${this.name}"
          value="${this.value}"
          ${isChecked ? 'checked' : ''}
          ${isDisabled ? 'disabled' : ''}
          ${ariaLabelAttr}
          tabindex="-1"
        />
        <span class="cg-checkbox ${typeClass} ${stateClass}">
          <span class="cg-checkbox__state-layer" aria-hidden="true"></span>
          <span class="cg-checkbox__container">
            ${iconHtml}
          </span>
        </span>
        <span class="cg-checkbox__label">
          <slot>${labelText}</slot>
        </span>
      </label>
    `;

    // Sync indeterminate property onto native input
    const nativeInput = this.shadowRoot.querySelector<HTMLInputElement>('.cg-checkbox__native');
    if (nativeInput) {
      nativeInput.indeterminate = isIndeterminate;
    }

    const wrapper = this.shadowRoot.querySelector('.cg-checkbox-wrapper');
    wrapper?.addEventListener('click', this.handleClick as EventListener);

    this.removeEventListener('keydown', this.handleKeyDown as EventListener);
    this.addEventListener('keydown', this.handleKeyDown as EventListener);
  }
}

// Custom element registrations (W3C custom elements require a hyphen in the name)
if (!customElements.get('cg-checkbox')) {
  customElements.define('cg-checkbox', Checkbox);
}
if (!customElements.get('cg-check-box')) {
  class CgCheckBoxAlias extends Checkbox {}
  customElements.define('cg-check-box', CgCheckBoxAlias);
}
if (!customElements.get('ui-checkbox')) {
  class UiCheckboxAlias extends Checkbox {}
  customElements.define('ui-checkbox', UiCheckboxAlias);
}

export { Checkbox as CgCheckbox };
