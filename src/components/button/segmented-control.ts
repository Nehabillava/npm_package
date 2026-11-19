/**
 * <cg-segmented-control> and <cg-segmented-control-item>
 * Source: CG Marketplace UI Kit › SegmentedControlItem (Figma node 8066:9516).
 *
 * Logic only. Styling lives in ./segmented-control.css.
 */

import styles from './segmented-control.css?inline';
import '../icon/icon';
import type { IconName } from '../icon/icon';

export type SegmentPosition = 'start' | 'middle' | 'end' | 'single';
export type SegmentSize = 'sm' | 'md';

const POSITIONS = ['start', 'middle', 'end', 'single'] as const;
const SIZES = ['sm', 'md'] as const;

const oneOf = <T extends string>(
  value: string | null,
  allowed: readonly T[],
  fallback: T,
): T => (allowed.includes(value as T) ? (value as T) : fallback);

// ============================================================================
// <cg-segmented-control-item>
// ============================================================================

const itemTemplate = document.createElement('template');
itemTemplate.innerHTML = `
  <button class="segment-item" part="button" type="button" role="tab">
    <slot name="leading-icon">
      <cg-icon class="segment__icon segment__icon--leading" part="leading-icon" aria-hidden="true" hidden></cg-icon>
    </slot>
    <slot></slot>
    <slot name="trailing-icon">
      <cg-icon class="segment__icon segment__icon--trailing" part="trailing-icon" aria-hidden="true" hidden></cg-icon>
    </slot>
  </button>
`;

export class CGSegmentedControlItem extends HTMLElement {
  static readonly observedAttributes = [
    'selected',
    'position',
    'size',
    'disabled',
    'value',
    'leading-icon',
    'trailing-icon',
    'icon',
    'aria-label',
  ];

  readonly #button: HTMLButtonElement;
  readonly #leadingSlot: HTMLSlotElement | null;
  readonly #trailingSlot: HTMLSlotElement | null;
  readonly #leadingIconEl: HTMLElement | null;
  readonly #trailingIconEl: HTMLElement | null;

  constructor() {
    super();

    const root = this.attachShadow({
      mode: 'open',
      delegatesFocus: true,
    });

    const style = document.createElement('style');
    style.textContent = styles;

    root.append(style, itemTemplate.content.cloneNode(true));

    this.#button = root.querySelector('button') as HTMLButtonElement;
    this.#leadingSlot = root.querySelector('slot[name="leading-icon"]');
    this.#trailingSlot = root.querySelector('slot[name="trailing-icon"]');
    this.#leadingIconEl = root.querySelector('.segment__icon--leading');
    this.#trailingIconEl = root.querySelector('.segment__icon--trailing');

    const syncSlottedIcon = (slot: HTMLSlotElement | null) => {
      if (!slot) return;
      for (const el of slot.assignedElements()) {
        if (el.tagName.toLowerCase() === 'cg-icon' && !el.hasAttribute('size')) {
          el.setAttribute('size', '16');
        }
      }
    };

    this.#leadingSlot?.addEventListener('slotchange', () => syncSlottedIcon(this.#leadingSlot));
    this.#trailingSlot?.addEventListener('slotchange', () => syncSlottedIcon(this.#trailingSlot));

    this.addEventListener('click', this.#onClick);
    this.#sync();
  }

  // --- Properties ---

  get selected(): boolean {
    return this.hasAttribute('selected');
  }

  set selected(value: boolean) {
    this.toggleAttribute('selected', Boolean(value));
  }

  get position(): SegmentPosition {
    return oneOf(this.getAttribute('position'), POSITIONS, 'middle');
  }

  set position(value: SegmentPosition) {
    this.setAttribute('position', value);
  }

  get size(): SegmentSize {
    return oneOf(this.getAttribute('size'), SIZES, 'md');
  }

  set size(value: SegmentSize) {
    this.setAttribute('size', value);
  }

  get disabled(): boolean {
    return this.hasAttribute('disabled');
  }

  set disabled(value: boolean) {
    this.toggleAttribute('disabled', Boolean(value));
  }

  get value(): string {
    return this.getAttribute('value') || this.textContent?.trim() || '';
  }

  set value(val: string) {
    this.setAttribute('value', val);
  }

  get leadingIcon(): string | null {
    return this.getAttribute('leading-icon') || this.getAttribute('icon');
  }

  set leadingIcon(value: string | null) {
    if (value) {
      this.setAttribute('leading-icon', value);
    } else {
      this.removeAttribute('leading-icon');
    }
  }

  get trailingIcon(): string | null {
    return this.getAttribute('trailing-icon');
  }

  set trailingIcon(value: string | null) {
    if (value) {
      this.setAttribute('trailing-icon', value);
    } else {
      this.removeAttribute('trailing-icon');
    }
  }

  get icon(): string | null {
    return this.leadingIcon;
  }

  set icon(value: string | null) {
    if (value) {
      this.setAttribute('icon', value);
    } else {
      this.removeAttribute('icon');
    }
  }

  // --- Lifecycle ---

  connectedCallback(): void {
    this.#sync();
  }

  attributeChangedCallback(): void {
    this.#sync();
  }

  #sync(): void {
    const button = this.#button;
    const isSelected = this.selected;

    button.dataset.position = this.position;
    button.dataset.size = this.size;
    button.toggleAttribute('data-selected', isSelected);
    button.disabled = this.disabled;

    button.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    button.setAttribute('tabindex', isSelected ? '0' : '-1');

    const ariaLabel = this.getAttribute('aria-label');
    if (ariaLabel) {
      button.setAttribute('aria-label', ariaLabel);
    } else {
      button.removeAttribute('aria-label');
    }

    const leadingIcon = this.getAttribute('leading-icon') || this.getAttribute('icon');
    const trailingIcon = this.getAttribute('trailing-icon');

    if (this.#leadingIconEl) {
      if (leadingIcon) {
        this.#leadingIconEl.setAttribute('name', leadingIcon);
        this.#leadingIconEl.setAttribute('size', '16');
        this.#leadingIconEl.removeAttribute('hidden');
      } else {
        this.#leadingIconEl.removeAttribute('name');
        this.#leadingIconEl.setAttribute('hidden', '');
      }
    }

    if (this.#trailingIconEl) {
      if (trailingIcon) {
        this.#trailingIconEl.setAttribute('name', trailingIcon);
        this.#trailingIconEl.setAttribute('size', '16');
        this.#trailingIconEl.removeAttribute('hidden');
      } else {
        this.#trailingIconEl.removeAttribute('name');
        this.#trailingIconEl.setAttribute('hidden', '');
      }
    }
  }

  readonly #onClick = (event: Event): void => {
    if (this.disabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    this.dispatchEvent(
      new CustomEvent('segment-select', {
        bubbles: true,
        composed: true,
        detail: {
          item: this,
          value: this.value,
        },
      }),
    );
  };
}

if (!customElements.get('cg-segmented-control-item')) {
  customElements.define('cg-segmented-control-item', CGSegmentedControlItem);
}
if (!customElements.get('segmented-control-item')) {
  class SegmentedControlItemElement extends CGSegmentedControlItem {}
  customElements.define('segmented-control-item', SegmentedControlItemElement);
}

// ============================================================================
// <cg-segmented-control> (Group Container)
// ============================================================================

const groupTemplate = document.createElement('template');
groupTemplate.innerHTML = `
  <div class="segmented-control" part="control" role="tablist">
    <slot></slot>
  </div>
`;

export interface SegmentedControlChangeDetail {
  value: string;
  item: CGSegmentedControlItem;
  selectedIndex: number;
}

export class CGSegmentedControl extends HTMLElement {
  static readonly observedAttributes = ['size', 'value', 'disabled', 'full-width', 'fullwidth'];

  readonly #slot: HTMLSlotElement;

  constructor() {
    super();

    const root = this.attachShadow({
      mode: 'open',
    });

    const style = document.createElement('style');
    style.textContent = styles;

    root.append(style, groupTemplate.content.cloneNode(true));
    this.#slot = root.querySelector('slot') as HTMLSlotElement;

    this.#slot.addEventListener('slotchange', this.#onSlotChange);
    this.addEventListener('segment-select', this.#onSegmentSelect as EventListener);
  }

  get size(): SegmentSize {
    return oneOf(this.getAttribute('size'), SIZES, 'md');
  }

  set size(val: SegmentSize) {
    this.setAttribute('size', val);
  }

  get value(): string {
    return this.getAttribute('value') || '';
  }

  set value(val: string) {
    this.setAttribute('value', val);
  }

  get disabled(): boolean {
    return this.hasAttribute('disabled');
  }

  set disabled(val: boolean) {
    this.toggleAttribute('disabled', Boolean(val));
  }

  get fullWidth(): boolean {
    return this.hasAttribute('full-width') || this.hasAttribute('fullwidth');
  }

  set fullWidth(val: boolean) {
    this.toggleAttribute('full-width', Boolean(val));
  }

  connectedCallback(): void {
    this.#updateItems();
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    if (oldValue === newValue) return;
    this.#updateItems();
  }

  getItems(): CGSegmentedControlItem[] {
    return Array.from(this.querySelectorAll('cg-segmented-control-item, segmented-control-item')) as CGSegmentedControlItem[];
  }

  readonly #onSlotChange = (): void => {
    this.#updateItems();
  };

  #updateItems(): void {
    const items = this.getItems();
    const count = items.length;
    const currentValue = this.value;

    items.forEach((item, index) => {
      // Propagate position based on index
      if (count === 1) {
        item.position = 'single';
      } else if (index === 0) {
        item.position = 'start';
      } else if (index === count - 1) {
        item.position = 'end';
      } else {
        item.position = 'middle';
      }

      // Propagate size if item does not have its own override
      if (!item.hasAttribute('size')) {
        item.size = this.size;
      }

      // Propagate disabled
      if (this.disabled) {
        item.disabled = true;
      }

      // Sync selection from container value if specified
      if (currentValue) {
        item.selected = item.value === currentValue;
      }
    });

    // If no value was specified on container, use the first selected item or set value
    const selectedItem = items.find((i) => i.selected);
    if (selectedItem && !this.value) {
      this.setAttribute('value', selectedItem.value);
    }
  }

  readonly #onSegmentSelect = (e: CustomEvent<{ item: CGSegmentedControlItem; value: string }>): void => {
    const targetItem = e.detail.item;
    const items = this.getItems();

    items.forEach((item) => {
      item.selected = item === targetItem;
    });

    this.setAttribute('value', targetItem.value);

    const selectedIndex = items.indexOf(targetItem);
    this.dispatchEvent(
      new CustomEvent<SegmentedControlChangeDetail>('change', {
        bubbles: true,
        composed: true,
        detail: {
          value: targetItem.value,
          item: targetItem,
          selectedIndex,
        },
      }),
    );
  };
}

if (!customElements.get('cg-segmented-control')) {
  customElements.define('cg-segmented-control', CGSegmentedControl);
}
if (!customElements.get('segmented-control')) {
  class SegmentedControlElement extends CGSegmentedControl {}
  customElements.define('segmented-control', SegmentedControlElement);
}

export { CGSegmentedControlItem as SegmentedControlItem };
export { CGSegmentedControl as SegmentedControl };
export type { IconName };
