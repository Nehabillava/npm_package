/// <reference types="vite/client" />

import styles from './checkbox-group.css?inline';
import '../checkbox/checkbox';
import type { Checkbox, CheckboxType, CheckboxState } from '../checkbox/checkbox';

export type CheckboxGroupSelected = 'Yes' | 'Intermediate' | 'No';
export type CheckboxGroupOrientation = 'horizontal' | 'vertical';

export interface CheckboxGroupOption {
  label: string;
  value: string;
  selected?: CheckboxGroupSelected | boolean;
  disabled?: boolean;
}

export interface CheckboxGroupChangeDetail {
  selected: CheckboxGroupSelected;
  checked: boolean;
  indeterminate: boolean;
  type: CheckboxType;
  value: string;
  name: string;
  label: string;
  values?: string[];
  originalEvent?: Event;
}

/**
 * <cg-checkbox-group> Web Component
 * Matches Figma component "Checkbox Group" (Node 6477:458)
 *
 * Variants:
 *  - Selected: Yes | Intermediate | No
 *
 * Uses <cg-checkbox> internally and combines it with text/label-lg:
 *  - Font: Inter Medium 16px/20px (var(--cg-typography-label-lg-*))
 *  - Gap: 4px (var(--cg-space-100))
 *  - Color: #1f2937 (var(--cg-color-text-strongest))
 *
 * Also supports multi-item grouping via options property or slotted items.
 */
export class CheckboxGroup extends HTMLElement {
  static formAssociated = true;

  static get observedAttributes(): string[] {
    return [
      'selected',
      'checked',
      'indeterminate',
      'intermediate',
      'type',
      'label',
      'disabled',
      'states',
      'state',
      'name',
      'value',
      'icon-name',
      'icon-instance',
      'orientation',
      'legend',
      'aria-label',
      'variants',
      'frame',
    ];
  }

  private _internals?: ElementInternals;
  private _options: CheckboxGroupOption[] = [];
  private _slotChangeHandler = () => this.handleSlotChange();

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
      const isMulti = this.isMultiGroup();
      this.setAttribute('role', isMulti ? 'group' : 'checkbox');
    }
    if (!this.disabled && !this.isMultiGroup() && !this.hasAttribute('tabindex')) {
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
      name === 'selected' ||
      name === 'checked' ||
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
    const selectedAttr = this.getAttribute('selected');
    if (selectedAttr === 'Intermediate') return true;

    const indAttr = this.getAttribute('indeterminate');
    if (indAttr !== null && indAttr !== 'false') return true;

    const interAttr = this.getAttribute('intermediate');
    if (interAttr !== null && interAttr !== 'false') return true;

    const typeAttr = this.getAttribute('type');
    return typeAttr === 'Intermediate' || typeAttr === 'Indeterminate';
  }
  set indeterminate(val: boolean) {
    if (val) {
      this.setAttribute('selected', 'Intermediate');
    } else if (this.selected === 'Intermediate') {
      this.setAttribute('selected', 'No');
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

    const selectedAttr = this.getAttribute('selected');
    if (selectedAttr === 'Yes' || selectedAttr === 'true') return true;
    if (selectedAttr === 'No' || selectedAttr === 'false') return false;

    const typeAttr = this.getAttribute('type');
    if (typeAttr === 'Selected') return true;
    if (typeAttr === 'Unselected') return false;

    const checkedAttr = this.getAttribute('checked');
    return checkedAttr !== null && checkedAttr !== 'false';
  }
  set checked(val: boolean) {
    this.selected = val ? 'Yes' : 'No';
  }

  get selected(): CheckboxGroupSelected {
    const selectedAttr = this.getAttribute('selected');
    if (selectedAttr === 'Yes' || selectedAttr === 'Selected') return 'Yes';
    if (selectedAttr === 'Intermediate' || selectedAttr === 'Indeterminate') return 'Intermediate';
    if (selectedAttr === 'No' || selectedAttr === 'Unselected') return 'No';

    if (this.indeterminate) return 'Intermediate';
    if (this.checked) return 'Yes';
    return 'No';
  }
  set selected(val: CheckboxGroupSelected | CheckboxType | boolean | string) {
    let resolved: CheckboxGroupSelected = 'No';
    if (typeof val === 'boolean') {
      resolved = val ? 'Yes' : 'No';
    } else if (val === 'Yes' || val === 'Selected' || val === 'true') {
      resolved = 'Yes';
    } else if (val === 'Intermediate' || val === 'Indeterminate' || val === 'mixed') {
      resolved = 'Intermediate';
    } else {
      resolved = 'No';
    }

    const current = this.getAttribute('selected');
    this.setAttribute('selected', resolved);
    if (current === resolved) {
      this.updateAria();
      this.render();
    }
  }

  get type(): CheckboxType {
    if (this.selected === 'Intermediate') return 'Intermediate';
    if (this.selected === 'Yes') return 'Selected';
    return 'Unselected';
  }
  set type(val: CheckboxType | CheckboxGroupSelected | string) {
    let resolved: CheckboxGroupSelected = 'No';
    if (val === 'Intermediate' || val === 'Indeterminate' || val === 'mixed') {
      resolved = 'Intermediate';
    } else if (val === 'Selected' || val === 'Yes' || val === 'true') {
      resolved = 'Yes';
    } else {
      resolved = 'No';
    }
    this.selected = resolved;
  }

  get label(): string {
    return this.getAttribute('label') ?? 'Label';
  }
  set label(val: string) {
    if (val !== null && val !== undefined) {
      this.setAttribute('label', val);
    } else {
      this.removeAttribute('label');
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
      if (!this.isMultiGroup()) {
        this.setAttribute('tabindex', '0');
      }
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

  get orientation(): CheckboxGroupOrientation {
    const val = this.getAttribute('orientation');
    return val === 'vertical' ? 'vertical' : 'horizontal';
  }
  set orientation(val: CheckboxGroupOrientation) {
    this.setAttribute('orientation', val);
  }

  get legend(): string {
    return this.getAttribute('legend') || '';
  }
  set legend(val: string) {
    if (val) {
      this.setAttribute('legend', val);
    } else {
      this.removeAttribute('legend');
    }
  }

  get options(): CheckboxGroupOption[] {
    return this._options;
  }
  set options(val: CheckboxGroupOption[]) {
    this._options = Array.isArray(val) ? val : [];
    this.render();
  }

  get variants(): boolean {
    return this.hasAttribute('variants') || this.hasAttribute('frame');
  }
  set variants(val: boolean) {
    if (val) {
      this.setAttribute('variants', '');
    } else {
      this.removeAttribute('variants');
      this.removeAttribute('frame');
    }
  }

  get frame(): boolean {
    return this.variants;
  }
  set frame(val: boolean) {
    this.variants = val;
  }

  // Check if component acts as a multi-item container or a single checkbox-group variant item
  public isMultiGroup(): boolean {
    return this._options.length > 0 || (this.children.length > 0 && !this.getAttribute('label'));
  }

  // --- Internal Methods & ARIA ---

  private updateAria(): void {
    if (this.isMultiGroup()) {
      this.setAttribute('role', 'group');
      if (this.legend) {
        this.setAttribute('aria-label', this.legend);
      }
      this.removeAttribute('aria-checked');
      return;
    }

    this.setAttribute('role', 'checkbox');
    if (this.selected === 'Intermediate') {
      this.setAttribute('aria-checked', 'mixed');
    } else if (this.selected === 'Yes') {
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

    if (this.selected === 'No') {
      this.selected = 'Yes';
    } else if (this.selected === 'Yes') {
      this.selected = 'Intermediate';
    } else {
      this.selected = 'No';
    }

    this.updateAria();
    this.render();
    this.dispatchChangeEvent();
  }

  private dispatchChangeEvent(originalEvent?: Event): void {
    const detail: CheckboxGroupChangeDetail = {
      selected: this.selected,
      checked: this.checked,
      indeterminate: this.indeterminate,
      type: this.type,
      value: this.value,
      name: this.name,
      label: this.label,
      originalEvent,
    };

    if (this.isMultiGroup()) {
      detail.values = this.getSelectedValues();
    }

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
      new CustomEvent('checkbox-group-change', {
        detail,
        bubbles: true,
        composed: true,
      })
    );
  }

  public getSelectedValues(): string[] {
    if (this._options.length > 0) {
      return this._options
        .filter((opt) => opt.selected === 'Yes' || opt.selected === true)
        .map((opt) => opt.value);
    }
    const checkboxes = Array.from(
      this.querySelectorAll<Checkbox>('cg-checkbox, cg-checkbox-group')
    );
    return checkboxes
      .filter((cb) => (cb as any).checked || (cb as any).selected === 'Yes')
      .map((cb) => cb.getAttribute('value') || '');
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

  private handleSlotChange(): void {
    this.updateAria();
  }

  public render(): void {
    if (!this.shadowRoot) return;

    if (this.variants) {
      this.renderVariantsFrame();
      return;
    }

    const isMulti = this.isMultiGroup();

    if (isMulti) {
      this.renderMultiGroup();
      return;
    }

    this.renderSingleItem();
  }

  /**
   * Render complete Component Set Frame matching Figma (Node 6477:458) 1:1
   */
  private renderVariantsFrame(): void {
    if (!this.shadowRoot) return;

    const isDisabled = this.disabled;
    const disabledClass = isDisabled ? 'cg-checkbox-group-item--disabled' : '';
    const labelText = this.label;
    const statesAttr = this.states !== 'Default' ? `states="${this.states}"` : '';
    const iconAttr = this.iconName ? `icon-name="${this.iconName}"` : '';

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div class="cg-checkbox-group-frame">
        <h2 class="cg-checkbox-group-frame__title">Checkbox Group</h2>
        <div class="cg-checkbox-group-frame__headers">
          <span class="cg-checkbox-group-frame__header">Unselected</span>
          <span class="cg-checkbox-group-frame__header">Selected</span>
          <span class="cg-checkbox-group-frame__header">Intermediate</span>
        </div>
        <div class="cg-checkbox-group-frame__box">
          <div class="cg-checkbox-group-frame__cell">
            <div class="cg-checkbox-group-item ${disabledClass}" data-variant="No">
              <div class="cg-checkbox-group__checkbox">
                <cg-checkbox
                  type="Unselected"
                  ${statesAttr}
                  ${isDisabled ? 'disabled' : ''}
                  tabindex="-1"
                  aria-hidden="true"
                ></cg-checkbox>
              </div>
              <span class="cg-checkbox-group__label">${labelText}</span>
            </div>
          </div>
          <div class="cg-checkbox-group-frame__cell">
            <div class="cg-checkbox-group-item ${disabledClass}" data-variant="Yes">
              <div class="cg-checkbox-group__checkbox">
                <cg-checkbox
                  type="Selected"
                  ${statesAttr}
                  ${isDisabled ? 'disabled' : ''}
                  ${iconAttr}
                  tabindex="-1"
                  aria-hidden="true"
                ></cg-checkbox>
              </div>
              <span class="cg-checkbox-group__label">${labelText}</span>
            </div>
          </div>
          <div class="cg-checkbox-group-frame__cell">
            <div class="cg-checkbox-group-item ${disabledClass}" data-variant="Intermediate">
              <div class="cg-checkbox-group__checkbox">
                <cg-checkbox
                  type="Intermediate"
                  ${statesAttr}
                  ${isDisabled ? 'disabled' : ''}
                  ${iconAttr}
                  tabindex="-1"
                  aria-hidden="true"
                ></cg-checkbox>
              </div>
              <span class="cg-checkbox-group__label">${labelText}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const items = this.shadowRoot.querySelectorAll('.cg-checkbox-group-item');
    items.forEach((item) => {
      item.addEventListener('click', () => {
        if (this.disabled) return;
        const cb = item.querySelector<Checkbox>('cg-checkbox');
        if (cb) {
          cb.toggle();
        }
      });
    });
  }

  /**
   * Render single item matching Figma Checkbox Group (Node 6477:458)
   */
  private renderSingleItem(): void {
    if (!this.shadowRoot) return;

    const currentSelected = this.selected;
    const checkboxType: CheckboxType =
      currentSelected === 'Yes'
        ? 'Selected'
        : currentSelected === 'Intermediate'
        ? 'Intermediate'
        : 'Unselected';

    const isDisabled = this.disabled;
    const disabledClass = isDisabled ? 'cg-checkbox-group-item--disabled' : '';
    const labelText = this.label;
    const iconAttr = this.iconName ? `icon-name="${this.iconName}"` : '';

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div class="cg-checkbox-group-item ${disabledClass}">
        <div class="cg-checkbox-group__checkbox">
          <cg-checkbox
            type="${checkboxType}"
            states="${this.states}"
            ${isDisabled ? 'disabled' : ''}
            name="${this.name}"
            value="${this.value}"
            ${iconAttr}
            tabindex="-1"
            aria-hidden="true"
          ></cg-checkbox>
        </div>
        <span class="cg-checkbox-group__label">
          <slot>${labelText}</slot>
        </span>
      </div>
    `;

    const itemWrapper = this.shadowRoot.querySelector('.cg-checkbox-group-item');
    itemWrapper?.addEventListener('click', this.handleClick as EventListener);

    this.removeEventListener('keydown', this.handleKeyDown as EventListener);
    this.addEventListener('keydown', this.handleKeyDown as EventListener);
  }

  /**
   * Render multi-item container
   */
  private renderMultiGroup(): void {
    if (!this.shadowRoot) return;

    const orientationClass =
      this.orientation === 'vertical'
        ? 'cg-checkbox-group-container--vertical'
        : 'cg-checkbox-group-container--horizontal';

    const legendHtml = this.legend
      ? `<div class="cg-checkbox-group__legend">${this.legend}</div>`
      : '';

    let optionsHtml = '';
    if (this._options.length > 0) {
      optionsHtml = this._options
        .map((opt, index) => {
          const isOptSelected = opt.selected === 'Yes' || opt.selected === true;
          const isOptIntermediate = opt.selected === 'Intermediate';
          const optType = isOptSelected
            ? 'Selected'
            : isOptIntermediate
            ? 'Intermediate'
            : 'Unselected';
          const isOptDisabled = this.disabled || opt.disabled;

          return `
            <div class="cg-checkbox-group-item ${isOptDisabled ? 'cg-checkbox-group-item--disabled' : ''}" data-index="${index}">
              <div class="cg-checkbox-group__checkbox">
                <cg-checkbox
                  type="${optType}"
                  ${isOptDisabled ? 'disabled' : ''}
                  name="${this.name}"
                  value="${opt.value}"
                  tabindex="-1"
                  aria-hidden="true"
                ></cg-checkbox>
              </div>
              <span class="cg-checkbox-group__label">${opt.label}</span>
            </div>
          `;
        })
        .join('');
    }

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      ${legendHtml}
      <div class="cg-checkbox-group-container ${orientationClass}">
        ${optionsHtml}
        <slot></slot>
      </div>
    `;

    // Attach click listeners to option items
    if (this._options.length > 0) {
      const items = this.shadowRoot.querySelectorAll('.cg-checkbox-group-item');
      items.forEach((item) => {
        item.addEventListener('click', (e) => {
          const indexAttr = item.getAttribute('data-index');
          if (indexAttr === null) return;
          const index = parseInt(indexAttr, 10);
          const opt = this._options[index];
          if (!opt || this.disabled || opt.disabled) return;

          const currentSel = opt.selected;
          if (currentSel === 'Intermediate') {
            opt.selected = 'Yes';
          } else if (currentSel === 'Yes' || currentSel === true) {
            opt.selected = 'No';
          } else {
            opt.selected = 'Yes';
          }

          this.render();
          this.dispatchChangeEvent(e);
        });
      });
    }

    const slot = this.shadowRoot.querySelector('slot');
    slot?.removeEventListener('slotchange', this._slotChangeHandler);
    slot?.addEventListener('slotchange', this._slotChangeHandler);
  }
}

// Custom element registrations (W3C standard requires a hyphen in tag names)
if (!customElements.get('cg-checkbox-group')) {
  customElements.define('cg-checkbox-group', CheckboxGroup);
}
if (!customElements.get('checkbox-group')) {
  class CheckboxGroupAlias extends CheckboxGroup {}
  customElements.define('checkbox-group', CheckboxGroupAlias);
}
if (!customElements.get('cg-checkbox-item')) {
  class CgCheckboxItemAlias extends CheckboxGroup {}
  customElements.define('cg-checkbox-item', CgCheckboxItemAlias);
}

export { CheckboxGroup as CgCheckboxGroup };
