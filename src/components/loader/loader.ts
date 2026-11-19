/// <reference types="vite/client" />

import styles from './loader.css?inline';

export type LoaderSize = 'Large' | 'Small' | 'large' | 'small';

/**
 * <cg-loader> Web Component
 * Matches Figma component "Loader" (Node 6651:554)
 *
 * Variants:
 *  - Large: 180px track, 100px active indicator, 2px height
 *  - Small: 70px track, 27.56px active indicator, 2px height
 *
 * Specifications:
 *  - Height / stroke: 2px
 *  - Track color: rgba(0, 0, 0, 0.1) (#0000001a)
 *  - Active indicator color: #0046b7
 *  - Corner radius: var(--cg-radius-full) (9999px / round stroke caps)
 */
export class Loader extends HTMLElement {
  static get observedAttributes(): string[] {
    return ['size', 'animated', 'aria-label'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'progressbar');
    }
    if (!this.hasAttribute('aria-label')) {
      this.setAttribute('aria-label', 'Loading...');
    }
    this.setAttribute('aria-live', 'polite');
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

  get size(): 'Large' | 'Small' {
    const raw = this.getAttribute('size')?.trim().toLowerCase();
    if (raw === 'small') {
      return 'Small';
    }
    return 'Large';
  }

  set size(val: LoaderSize) {
    if (val) {
      this.setAttribute('size', val);
    } else {
      this.removeAttribute('size');
    }
  }

  get animated(): boolean {
    const raw = this.getAttribute('animated');
    if (raw === 'false') {
      return false;
    }
    return true;
  }

  set animated(val: boolean | string) {
    if (val === false || val === 'false') {
      this.setAttribute('animated', 'false');
    } else {
      this.removeAttribute('animated');
    }
  }

  get ariaLabelText(): string {
    return this.getAttribute('aria-label') || 'Loading...';
  }

  set ariaLabelText(val: string) {
    if (val) {
      this.setAttribute('aria-label', val);
    } else {
      this.removeAttribute('aria-label');
    }
  }

  render(): void {
    if (!this.shadowRoot) return;

    const isSmall = this.size === 'Small';
    const isAnimated = this.animated;
    const sizeClass = isSmall ? 'cg-loader--small' : 'cg-loader--large';
    const animatedClass = isAnimated ? 'cg-loader--animated' : '';

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div
        class="cg-loader ${sizeClass} ${animatedClass}"
        role="presentation"
        data-size="${this.size}"
      >
        <div class="cg-loader__track">
          <div class="cg-loader__indicator" aria-hidden="true"></div>
        </div>
      </div>
    `;
  }
}

// Custom element registrations
if (!customElements.get('cg-loader')) {
  customElements.define('cg-loader', Loader);
}
if (!customElements.get('cg-loading')) {
  class CgLoadingAlias extends Loader { }
  customElements.define('cg-loading', CgLoadingAlias);
}
if (!customElements.get('ui-loader')) {
  class UiLoaderAlias extends Loader { }
  customElements.define('ui-loader', UiLoaderAlias);
}

// Fallback registration for non-hyphenated tag if runtime allows
try {
  if (!customElements.get('loader')) {
    class LoaderAlias extends Loader { }
    customElements.define('loader', LoaderAlias);
  }
} catch {
  // W3C custom elements require a hyphen; silently ignore if rejected by browser
}

export { Loader as CgLoader };
