/**
 * <cg-button> — CocoGrid Button
 * Source: CG Marketplace UI Kit › Button (Figma node 6225:784).
 *
 * Logic only. Styling lives in ./button.css.
 *
 * Attributes:
 *   variant        primary | secondary | neutral | ghost | link
 *   size           sm | md | lg
 *   disabled       boolean
 *   icon-only      boolean
 *   type           button | submit | reset
 *   leading-icon   string (icon name)
 *   trailing-icon  string (icon name)
 *   icon           string (icon name alias)
 *
 * Slots:
 *   leading-icon   (renders <cg-icon> fallback or projected <cg-icon>/<svg>)
 *   default        (label)
 *   trailing-icon  (renders <cg-icon> fallback or projected <cg-icon>/<svg>)
 */

import buttonStyles from './button.css?inline';
import '../icon/icon';
import type { IconName } from '../icon/icon';

const VARIANTS = ['primary', 'secondary', 'neutral', 'ghost', 'link'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;
const TYPES = ['button', 'submit', 'reset'] as const;

const FORWARDED_ARIA = [
  'aria-label',
  'aria-expanded',
  'aria-pressed',
  'aria-haspopup',
] as const;

export type ButtonVariant = (typeof VARIANTS)[number];
export type ButtonSize = (typeof SIZES)[number];
export type ButtonType = (typeof TYPES)[number];

const TAG_NAME = 'cg-button';

const oneOf = <T extends string>(
  value: string | null,
  allowed: readonly T[],
  fallback: T,
): T => allowed.includes(value as T) ? (value as T) : fallback;

const template = document.createElement('template');

template.innerHTML = `
  <button class="button" part="button" type="button">
    <slot name="leading-icon">
      <cg-icon class="button__icon button__icon--leading" part="leading-icon" aria-hidden="true" hidden></cg-icon>
    </slot>
    <slot></slot>
    <slot name="trailing-icon">
      <cg-icon class="button__icon button__icon--trailing" part="trailing-icon" aria-hidden="true" hidden></cg-icon>
    </slot>
  </button>
`;

export class CGButton extends HTMLElement {
  static readonly formAssociated = true;

  static readonly observedAttributes = [
    'variant',
    'size',
    'disabled',
    'icon-only',
    'full-width',
    'fullwidth',
    'type',
    'leading-icon',
    'trailing-icon',
    'icon',
    ...FORWARDED_ARIA,
  ];

  readonly #internals = this.attachInternals();
  readonly #button: HTMLButtonElement;
  readonly #leadingSlot: HTMLSlotElement | null;
  readonly #trailingSlot: HTMLSlotElement | null;
  readonly #leadingIconEl: HTMLElement | null;
  readonly #trailingIconEl: HTMLElement | null;

  #disabledByFieldset = false;

  constructor() {
    super();

    const root = this.attachShadow({
      mode: 'open',
      delegatesFocus: true,
    });

    const style = document.createElement('style');
    style.textContent = buttonStyles;

    root.append(
      style,
      template.content.cloneNode(true),
    );

    this.#button = root.querySelector('button') as HTMLButtonElement;
    this.#leadingSlot = root.querySelector('slot[name="leading-icon"]');
    this.#trailingSlot = root.querySelector('slot[name="trailing-icon"]');
    this.#leadingIconEl = root.querySelector('.button__icon--leading');
    this.#trailingIconEl = root.querySelector('.button__icon--trailing');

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

  // ---------- Public API ----------

  get variant(): ButtonVariant {
    return oneOf(this.getAttribute('variant'), VARIANTS, 'primary');
  }

  set variant(value: ButtonVariant) {
    this.setAttribute('variant', value);
  }

  get size(): ButtonSize {
    return oneOf(this.getAttribute('size'), SIZES, 'md');
  }

  set size(value: ButtonSize) {
    this.setAttribute('size', value);
  }

  get type(): ButtonType {
    return oneOf(this.getAttribute('type'), TYPES, 'button');
  }

  set type(value: ButtonType) {
    this.setAttribute('type', value);
  }

  get disabled(): boolean {
    return this.hasAttribute('disabled');
  }

  set disabled(value: boolean) {
    this.toggleAttribute('disabled', Boolean(value));
  }

  get iconOnly(): boolean {
    return this.hasAttribute('icon-only');
  }

  set iconOnly(value: boolean) {
    this.toggleAttribute('icon-only', Boolean(value));
  }

  get fullWidth(): boolean {
    return this.hasAttribute('full-width') || this.hasAttribute('fullwidth');
  }

  set fullWidth(value: boolean) {
    this.toggleAttribute('full-width', Boolean(value));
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

  // ---------- Lifecycle ----------

  connectedCallback(): void {
    if (this.iconOnly && !this.hasAttribute('aria-label')) {
      console.warn(
        `<${TAG_NAME}> icon-only buttons need an aria-label.`,
        this,
      );
    }

    this.#sync();
  }

  attributeChangedCallback(): void {
    this.#sync();
  }

  formDisabledCallback(disabled: boolean): void {
    this.#disabledByFieldset = disabled;
    this.#sync();
  }

  // ---------- Internals ----------

  get #isDisabled(): boolean {
    return this.disabled || this.#disabledByFieldset;
  }

  #sync(): void {
    const button = this.#button;
    const variant = this.variant;

    button.dataset.variant = variant;
    button.dataset.size = this.size;

    button.toggleAttribute(
      'data-icon-only',
      this.iconOnly && variant !== 'link',
    );

    button.toggleAttribute(
      'data-full-width',
      this.fullWidth,
    );

    button.type = this.type;
    button.disabled = this.#isDisabled;

    for (const name of FORWARDED_ARIA) {
      const value = this.getAttribute(name);

      if (value === null) {
        button.removeAttribute(name);
      } else {
        button.setAttribute(name, value);
      }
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
    if (this.#isDisabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    const form = this.#internals.form;

    if (!form) return;

    if (this.type === 'submit') {
      form.requestSubmit();
    } else if (this.type === 'reset') {
      form.reset();
    }
  };
}

if (!customElements.get(TAG_NAME)) {
  customElements.define(TAG_NAME, CGButton);
}

export { CgIcon } from '../icon/icon';
export type { IconName };

declare global {
  interface HTMLElementTagNameMap {
    'cg-button': CGButton;
  }
}
