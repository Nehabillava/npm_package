/// <reference types="vite/client" />

import styles from './breadcrumb.css?inline';
import {
  chevronRight,
  home,
  moreHorizontal,
  slash1,
  slash,
  icons,
} from '../../../icons';

export type BreadcrumbType = 'Default' | 'Overflow' | 'last item';
export type BreadcrumbState =
  | 'Default'
  | 'Hover'
  | 'Focused'
  | 'Pressed'
  | 'Disabled';
export type BreadcrumbGroupType = 'With icon' | 'Without icon' | 'With slash';

export interface BreadcrumbClickDetail {
  item: BreadcrumbItem;
  type: BreadcrumbType;
  label: string;
  originalEvent: Event;
}

/**
 * <breadcrumb-item> Web Component
 * Matches Figma component "Breadcrumb items"
 */
export class BreadcrumbItem extends HTMLElement {
  static get observedAttributes(): string[] {
    return [
      'type',
      'state',
      'separator-icon',
      'leading-icon',
      'breadcrumb',
      'icon',
      'label',
    ];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    this.setAttribute('role', 'listitem');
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

  get type(): BreadcrumbType {
    const val = this.getAttribute('type');
    if (val === 'Overflow' || val === 'last item' || val === 'Default') {
      return val;
    }
    return 'Default';
  }
  set type(val: BreadcrumbType) {
    this.setAttribute('type', val);
  }

  get state(): BreadcrumbState {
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
  set state(val: BreadcrumbState) {
    this.setAttribute('state', val);
  }

  get separatorIcon(): string {
    return this.getAttribute('separator-icon') || 'chevron-right';
  }
  set separatorIcon(val: string) {
    this.setAttribute('separator-icon', val);
  }

  get leadingIcon(): string {
    return this.getAttribute('leading-icon') || 'home';
  }
  set leadingIcon(val: string) {
    this.setAttribute('leading-icon', val);
  }

  get breadcrumb(): string {
    return this.getAttribute('breadcrumb') || 'Label';
  }
  set breadcrumb(val: string) {
    this.setAttribute('breadcrumb', val);
  }

  get icon(): boolean {
    const val = this.getAttribute('icon');
    if (val === 'false') return false;
    return true; // default true in Figma
  }
  set icon(val: boolean) {
    this.setAttribute('icon', val ? 'true' : 'false');
  }

  get label(): boolean {
    const val = this.getAttribute('label');
    if (val === 'false') return false;
    return true; // default true in Figma
  }
  set label(val: boolean) {
    this.setAttribute('label', val ? 'true' : 'false');
  }

  private resolveIconSvg(name: string): string {
    if (!name) return '';
    if (name.trim().startsWith('<svg')) return name;
    const key = name as keyof typeof icons;
    if (icons && icons[key]) return icons[key];
    if (name === 'home') return home;
    if (name === 'chevron-right' || name === 'chevronRight') return chevronRight;
    if (name === 'slash' || name === 'slash-1' || name === 'slash1') return slash1 || slash;
    if (name === 'more-horizontal' || name === 'moreHorizontal') return moreHorizontal;
    return '';
  }

  private handleClick = (e: MouseEvent): void => {
    if (this.state === 'Disabled') {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    const event = new CustomEvent<BreadcrumbClickDetail>('breadcrumb-click', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: {
        item: this,
        type: this.type,
        label: this.breadcrumb,
        originalEvent: e,
      },
    });

    this.dispatchEvent(event);
  };

  private render(): void {
    if (!this.shadowRoot) return;

    const currentType = this.type;
    const currentState = this.state;
    const showLeadingIcon = this.icon && currentType !== 'Overflow';
    const showLabel = this.label;
    const showSeparator = currentType !== 'last item';

    const leadingSvg = this.resolveIconSvg(this.leadingIcon);
    const separatorSvg = this.resolveIconSvg(this.separatorIcon);

    const typeClass =
      currentType === 'last item'
        ? 'cg-breadcrumb__item--last-item'
        : currentType === 'Overflow'
          ? 'cg-breadcrumb__item--overflow'
          : 'cg-breadcrumb__item--default';

    const stateClass =
      currentState === 'Hover'
        ? 'cg-breadcrumb__item--hover'
        : currentState === 'Focused'
          ? 'cg-breadcrumb__item--focused'
          : currentState === 'Pressed'
            ? 'cg-breadcrumb__item--pressed'
            : currentState === 'Disabled'
              ? 'cg-breadcrumb__item--disabled'
              : '';

    const disabledAttr = currentState === 'Disabled' ? 'disabled aria-disabled="true"' : '';
    const ariaCurrentAttr = currentType === 'last item' ? 'aria-current="page"' : '';

    const textContent = currentType === 'Overflow' ? '...' : this.breadcrumb;

    const leadingIconHtml = showLeadingIcon && leadingSvg
      ? `<span class="cg-breadcrumb__leading-icon cg-breadcrumb__icon" aria-hidden="true">${leadingSvg}</span>`
      : '';

    const labelHtml = showLabel
      ? `<span class="cg-breadcrumb__label">${textContent}</span>`
      : '';

    const separatorHtml = showSeparator && separatorSvg
      ? `<span class="cg-breadcrumb__separator cg-breadcrumb__icon" aria-hidden="true">${separatorSvg}</span>`
      : '';

    const isInteractive = currentType !== 'last item' && currentState !== 'Disabled';
    const tag = isInteractive ? 'button' : 'span';
    const buttonAttrs = isInteractive ? 'type="button"' : '';

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <${tag}
        class="cg-breadcrumb__item ${typeClass} ${stateClass}"
        ${buttonAttrs}
        ${disabledAttr}
        ${ariaCurrentAttr}
      >
        ${leadingIconHtml}
        ${labelHtml}
        ${separatorHtml}
      </${tag}>
    `;

    const el = this.shadowRoot.querySelector('.cg-breadcrumb__item');
    el?.addEventListener('click', this.handleClick as EventListener);
  }
}

/**
 * <breadcrumb-group> Web Component
 * Matches Figma component "Breadcrumb Group"
 */
export class BreadcrumbGroup extends HTMLElement {
  static get observedAttributes(): string[] {
    return ['type'];
  }

  private _slotChangeHandler: () => void;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._slotChangeHandler = () => this.syncChildren();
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

  get type(): BreadcrumbGroupType {
    const val = this.getAttribute('type');
    if (val === 'Without icon' || val === 'With slash' || val === 'With icon') {
      return val;
    }
    return 'With icon';
  }
  set type(val: BreadcrumbGroupType) {
    this.setAttribute('type', val);
  }

  private syncChildren(): void {
    const slottedItems = Array.from(this.querySelectorAll('breadcrumb-item')) as BreadcrumbItem[];
    if (slottedItems.length === 0) return;

    const currentType = this.type;
    const isSlash = currentType === 'With slash';
    const withIcon = currentType !== 'Without icon';

    slottedItems.forEach((item, index) => {
      const isLast = index === slottedItems.length - 1;
      if (isLast) {
        item.type = 'last item';
      }
      if (isSlash) {
        item.separatorIcon = 'slash-1';
      }
      item.icon = withIcon;
    });
  }

  private render(): void {
    if (!this.shadowRoot) return;

    const currentType = this.type;
    const isSlash = currentType === 'With slash';
    const withIcon = currentType !== 'Without icon';
    const sep = isSlash ? 'slash-1' : 'chevron-right';

    const hasSlotted = this.children.length > 0;

    let itemsMarkup = '';
    if (!hasSlotted) {
      itemsMarkup = `
        <breadcrumb-item
          type="Default"
          state="Default"
          breadcrumb="Label"
          separator-icon="${sep}"
          leading-icon="home"
          icon="${withIcon}"
        ></breadcrumb-item>
        <breadcrumb-item
          type="Default"
          state="Default"
          breadcrumb="Label"
          separator-icon="${sep}"
          leading-icon="home"
          icon="${withIcon}"
        ></breadcrumb-item>
        <breadcrumb-item
          type="Overflow"
          state="Default"
          breadcrumb="..."
          separator-icon="${sep}"
          icon="${withIcon}"
        ></breadcrumb-item>
        <breadcrumb-item
          type="last item"
          state="Default"
          breadcrumb="Label"
          leading-icon="home"
          icon="${withIcon}"
        ></breadcrumb-item>
      `;
    }

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <nav aria-label="Breadcrumb" class="cg-breadcrumb-group__nav">
        <ol class="cg-breadcrumb-group__list">
          ${itemsMarkup}
          <slot></slot>
        </ol>
      </nav>
    `;

    const slot = this.shadowRoot.querySelector('slot');
    slot?.removeEventListener('slotchange', this._slotChangeHandler);
    slot?.addEventListener('slotchange', this._slotChangeHandler);

    this.syncChildren();
  }
}

// Define custom elements
if (!customElements.get('breadcrumb-item')) {
  customElements.define('breadcrumb-item', BreadcrumbItem);
}

if (!customElements.get('breadcrumb-group')) {
  customElements.define('breadcrumb-group', BreadcrumbGroup);
}

// Global TypeScript interface registration
declare global {
  interface HTMLElementTagNameMap {
    'breadcrumb-item': BreadcrumbItem;
    'breadcrumb-group': BreadcrumbGroup;
  }
}
