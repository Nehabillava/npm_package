/// <reference types="vite/client" />

import styles from './radio-button.css?inline';

export type RadioType = 'Selected' | 'Unselected';
export type RadioState =
  | 'Default'
  | 'Enabled'
  | 'Disabled'
  | 'Hovered'
  | 'Focused'
  | 'Pressed'
  | 'Hover'
  | 'Focus';

export interface RadioChangeDetail {
  selected: boolean;
  checked: boolean;
  value: string;
  name: string;
  originalEvent?: Event;
}

/**
 * <cg-radio-button> Web Component
 * Matches Figma component "Radio buttons" (Node 6571:175)
 * Variants:
 *  - Type: Selected | Unselected
 *  - State: Enabled | Disabled | Hovered | Focused | Pressed
 */
export class RadioButton extends HTMLElement {
  static formAssociated = true;

  static get observedAttributes(): string[] {
    return [
      'selected',
      'checked',
      'type',
      'disabled',
      'states',
      'state',
      'name',
      'value',
      'label',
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
      this.setAttribute('role', 'radio');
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
    if (name === 'selected' || name === 'checked' || name === 'type') {
      this.updateAria();
    }
    if (name === 'disabled') {
      this.updateAria();
    }
    this.render();
  }

  // --- Properties ---

  get selected(): boolean {
    const typeAttr = this.getAttribute('type');
    if (typeAttr === 'Selected') return true;
    if (typeAttr === 'Unselected') return false;

    const checkedAttr = this.getAttribute('checked');
    if (checkedAttr !== null && checkedAttr !== 'false') return true;

    const selectedAttr = this.getAttribute('selected');
    return selectedAttr === 'true' || selectedAttr === '';
  }
  set selected(val: boolean) {
    if (val) {
      this.setAttribute('selected', 'true');
      this.setAttribute('checked', 'true');
      this.setAttribute('type', 'Selected');
    } else {
      this.removeAttribute('selected');
      this.removeAttribute('checked');
      this.setAttribute('type', 'Unselected');
    }
    this.updateAria();
  }

  /**
   * Alias for `selected` to align with native input[type="radio"]
   */
  get checked(): boolean {
    return this.selected;
  }
  set checked(val: boolean) {
    this.selected = val;
  }

  /**
   * Figma property "Type" ('Selected' | 'Unselected')
   */
  get type(): RadioType {
    return this.selected ? 'Selected' : 'Unselected';
  }
  set type(val: RadioType) {
    this.selected = val === 'Selected';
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
    this.updateAria();
  }

  get states(): RadioState {
    const val = this.getAttribute('states') || this.getAttribute('state');
    if (
      val === 'Hovered' ||
      val === 'Hover' ||
      val === 'Focused' ||
      val === 'Focus' ||
      val === 'Pressed' ||
      val === 'Disabled'
    ) {
      return val as RadioState;
    }
    return 'Default';
  }
  set states(val: RadioState) {
    this.setAttribute('states', val);
  }

  /**
   * Alias for `states`
   */
  get state(): RadioState {
    return this.states;
  }
  set state(val: RadioState) {
    this.states = val;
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
    this.setAttribute('value', val);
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

  private updateAria(): void {
    const isSelected = this.selected;
    const isDisabled = this.disabled;

    this.setAttribute('aria-checked', isSelected ? 'true' : 'false');

    if (isDisabled) {
      this.setAttribute('aria-disabled', 'true');
      this.setAttribute('tabindex', '-1');
    } else {
      this.removeAttribute('aria-disabled');
      // If selected or no other radio in group is selected, tabindex is 0
      this.setAttribute('tabindex', isSelected ? '0' : '0');
    }

    if (this._internals) {
      try {
        this._internals.setFormValue?.(isSelected ? this.value : null);
      } catch {
        // ignore
      }
    }
  }

  /**
   * Unselects all other radio buttons sharing the same name in the same root context.
   */
  private unselectSiblings(): void {
    const groupName = this.name;
    if (!groupName) return;

    const root = this.getRootNode() as Document | ShadowRoot;
    if (!root || !root.querySelectorAll) return;

    const siblings = Array.from(
      root.querySelectorAll<RadioButton>(
        `cg-radio-button[name="${groupName}"], radio-button[name="${groupName}"], cg-radio[name="${groupName}"]`
      )
    );

    siblings.forEach((radio) => {
      if (radio !== this && radio.selected) {
        radio.selected = false;
        radio.dispatchEvent(
          new CustomEvent<RadioChangeDetail>('change', {
            bubbles: true,
            composed: true,
            detail: {
              selected: false,
              checked: false,
              value: radio.value,
              name: radio.name,
            },
          })
        );
      }
    });
  }

  private dispatchChangeEvent(originalEvent?: Event): void {
    const detail: RadioChangeDetail = {
      selected: this.selected,
      checked: this.selected,
      value: this.value,
      name: this.name,
      originalEvent,
    };

    this.dispatchEvent(
      new CustomEvent<RadioChangeDetail>('radio-change', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail,
      })
    );

    this.dispatchEvent(
      new CustomEvent<RadioChangeDetail>('change', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail,
      })
    );
  }

  private handleSelect = (e?: Event): void => {
    if (this.disabled) {
      if (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      return;
    }

    if (!this.selected) {
      this.selected = true;
      this.unselectSiblings();
      this.dispatchChangeEvent(e);
    }
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (this.disabled) return;

    if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      this.handleSelect(e);
      return;
    }

    // Radio Group arrow navigation (W3C ARIA pattern)
    if (
      e.key === 'ArrowRight' ||
      e.key === 'ArrowDown' ||
      e.key === 'ArrowLeft' ||
      e.key === 'ArrowUp'
    ) {
      const groupName = this.name;
      if (!groupName) return;

      const root = this.getRootNode() as Document | ShadowRoot;
      if (!root || !root.querySelectorAll) return;

      const group = Array.from(
        root.querySelectorAll<RadioButton>(
          `cg-radio-button[name="${groupName}"], radio-button[name="${groupName}"], cg-radio[name="${groupName}"]`
        )
      ).filter((r) => !r.disabled);

      if (group.length <= 1) return;

      e.preventDefault();
      const currentIndex = group.indexOf(this);
      let targetIndex = currentIndex;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        targetIndex = (currentIndex + 1) % group.length;
      } else {
        targetIndex = (currentIndex - 1 + group.length) % group.length;
      }

      const targetRadio = group[targetIndex];
      if (targetRadio) {
        targetRadio.focus();
        targetRadio.handleSelect(e);
      }
    }
  };

  public render(): void {
    if (!this.shadowRoot) return;

    const isSelected = this.selected;
    const isDisabled = this.disabled;
    const currentState = this.states;
    const labelText = this.label;

    const selectedClass = isSelected ? 'cg-radio--selected' : 'cg-radio--unselected';

    let stateClass = '';
    if (isDisabled || currentState === 'Disabled') {
      stateClass = 'cg-radio--disabled';
    } else if (currentState === 'Hovered' || currentState === 'Hover') {
      stateClass = 'cg-radio--hovered';
    } else if (currentState === 'Focused' || currentState === 'Focus') {
      stateClass = 'cg-radio--focused';
    } else if (currentState === 'Pressed') {
      stateClass = 'cg-radio--pressed';
    }

    const wrapperDisabledClass = isDisabled ? 'cg-radio-wrapper--disabled' : '';
    const ariaLabel = this.getAttribute('aria-label');
    const ariaLabelAttr = ariaLabel ? `aria-label="${ariaLabel}"` : '';

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <label class="cg-radio-wrapper ${wrapperDisabledClass}">
        <input
          type="radio"
          class="cg-radio__native"
          name="${this.name}"
          value="${this.value}"
          ${isSelected ? 'checked' : ''}
          ${isDisabled ? 'disabled' : ''}
          ${ariaLabelAttr}
          tabindex="-1"
        />
        <span class="cg-radio ${selectedClass} ${stateClass}">
          <span class="cg-radio__state-layer" aria-hidden="true"></span>
          <span class="cg-radio__container">
            <span class="cg-radio__dot" aria-hidden="true"></span>
          </span>
        </span>
        <span class="cg-radio__label">
          <slot>${labelText}</slot>
        </span>
      </label>
    `;

    const wrapper = this.shadowRoot.querySelector('.cg-radio-wrapper');
    wrapper?.addEventListener('click', this.handleSelect as EventListener);

    this.removeEventListener('keydown', this.handleKeyDown as EventListener);
    this.addEventListener('keydown', this.handleKeyDown as EventListener);
  }
}

// Custom element registrations
if (!customElements.get('cg-radio-button')) {
  customElements.define('cg-radio-button', RadioButton);
}
if (!customElements.get('radio-button')) {
  class RadioButtonAlias extends RadioButton {}
  customElements.define('radio-button', RadioButtonAlias);
}
if (!customElements.get('cg-radio')) {
  class CgRadioAlias extends RadioButton {}
  customElements.define('cg-radio', CgRadioAlias);
}

export { RadioButton as CgRadioButton };
