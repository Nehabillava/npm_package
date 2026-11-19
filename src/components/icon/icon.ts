/// <reference types="vite/client" />

import styles from './icon.css?inline';
import { icons, type IconName } from '../../../icons';

export type IconSize =
  | '16x16'
  | '24x24'
  | '32x32'
  | '16'
  | '24'
  | '32'
  | '16*16'
  | '24*24'
  | '32*32';

/**
 * <cg-icon> Web Component
 * Centralized reusable Icon component for the CG UI Kit.
 * Matches Figma component "Icons" (Node 6097:205)
 * Variants: Size=16x16 | Size=24x24 | Size=32x32
 */
export class CgIcon extends HTMLElement {
  static get observedAttributes(): string[] {
    return ['name', 'size', 'color', 'aria-label'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    if (!this.hasAttribute('size')) {
      this.setAttribute('size', '24x24');
    }
    this.updateA11y();
    this.render();
  }

  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null
  ): void {
    if (oldValue === newValue) return;

    if (name === 'aria-label') {
      this.updateA11y();
    }
    if (name === 'color') {
      if (newValue) {
        this.style.color = newValue;
      } else {
        this.style.removeProperty('color');
      }
    }
    this.render();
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

  get size(): IconSize {
    const val = this.getAttribute('size');
    if (
      val === '16' ||
      val === '24' ||
      val === '32' ||
      val === '16x16' ||
      val === '24x24' ||
      val === '32x32' ||
      val === '16*16' ||
      val === '24*24' ||
      val === '32*32'
    ) {
      return val;
    }
    return '24x24';
  }
  set size(val: IconSize) {
    this.setAttribute('size', val);
  }

  get color(): string {
    return this.getAttribute('color') || '';
  }
  set color(val: string) {
    if (val) {
      this.setAttribute('color', val);
    } else {
      this.removeAttribute('color');
    }
  }

  private updateA11y(): void {
    const label = this.getAttribute('aria-label');
    if (label) {
      this.setAttribute('role', 'img');
      this.removeAttribute('aria-hidden');
    } else {
      this.setAttribute('aria-hidden', 'true');
      this.removeAttribute('role');
    }
  }

  /**
   * Resolves icon name or SVG string from the centralized icon registry.
   */
  public resolveSvg(name: string): string | null {
    if (!name) return null;
    const trimmed = name.trim();
    if (trimmed.startsWith('<svg')) return trimmed;

    const iconDict = icons as Record<string, string>;
    if (iconDict[trimmed]) {
      return iconDict[trimmed];
    }

    // Convert camelCase or underscore to kebab-case (e.g. arrowRight -> arrow-right)
    const kebab = trimmed
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .replace(/_+/g, '-')
      .toLowerCase();

    if (iconDict[kebab]) {
      return iconDict[kebab];
    }

    return null;
  }

  public render(): void {
    if (!this.shadowRoot) return;

    const svgMarkup = this.resolveSvg(this.name);

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      ${svgMarkup || ''}
    `;
  }
}

// Custom Element Registrations
if (!customElements.get('cg-icon')) {
  customElements.define('cg-icon', CgIcon);
}
if (!customElements.get('cg-icons')) {
  class CgIcons extends CgIcon {}
  customElements.define('cg-icons', CgIcons);
}
if (!customElements.get('icon-component')) {
  class IconComponentElement extends CgIcon {}
  customElements.define('icon-component', IconComponentElement);
}

export { CgIcon as IconComponent };
export { CgIcon as Icon };
export { icons, type IconName };
