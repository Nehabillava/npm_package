import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/icon/icon';
import '../components/toggle/toggle';
import '../components/breadcrumb/breadcrumb';
import { icons, type IconName } from '../components/icon/icon';

const iconNames = Object.keys(icons) as IconName[];

interface IconArgs {
  name: string;
  size: '16x16' | '24x24' | '32x32';
  color: string;
  ariaLabel: string;
}

const meta: Meta<IconArgs> = {
  title: 'CocoGrid/Icon',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Centralized Icon Component (\`<cg-icon>\`)

The centralized Icon component provides a unified, consistent way to render SVG icon assets across the CG UI Kit.

### Figma Source of Truth
- **Component Set:** \`Icons\` (Node ID: \`6097:205\`)
- **Figma Size Variants:**
  - \`Size=16x16\` (16px × 16px)
  - \`Size=24x24\` (24px × 24px)
  - \`Size=32x32\` (32px × 32px)

### Key Features
- **Centralized Asset Registry:** Powered by 295 native SVG assets built directly into the repository.
- **Three Size Variants:** Exactly one option per size: \`16x16\`, \`24x24\`, \`32x32\`.
- **Flexible Styling:** Automatically inherits parent font color via \`currentColor\` or accepts any explicit CSS color/token via the \`color\` property.
- **W3C Accessibility:** Sets \`aria-hidden="true"\` for decorative icons; switches to \`role="img"\` with accessible name when \`aria-label\` is specified.
- **Cross-Component Integration:** Powers Breadcrumb, Toggle Switch, and upcoming components.
        `,
      },
    },
  },
  argTypes: {
    name: {
      control: { type: 'select' },
      options: iconNames,
      description: 'Icon identifier from the centralized CG UI Kit icon registry (295 available icons)',
    },
    size: {
      control: { type: 'select' },
      options: ['16x16', '24x24', '32x32'],
      description: 'Size variant: 16x16, 24x24, 32x32',
    },
    color: {
      control: { type: 'color' },
      description: 'Icon color (defaults to currentColor / var(--cg-color-icon))',
    },
    ariaLabel: {
      control: { type: 'text' },
      description: 'Accessible ARIA label (sets role="img" when provided; otherwise aria-hidden="true")',
    },
  },
  args: {
    name: 'activity',
    size: '24x24',
    color: '',
    ariaLabel: '',
  },
};

export default meta;
type Story = StoryObj<IconArgs>;

/**
 * 1. Playground: Interactive single icon with functional Storybook controls.
 */
export const Playground: Story = {
  render: (args) => {
    const colorStyle = args.color ? `color: ${args.color};` : '';
    const colorAttr = args.color ? `color="${args.color}"` : '';
    const ariaAttr = args.ariaLabel ? `aria-label="${args.ariaLabel}"` : '';

    return html`
      <div style="
        font-family: var(--cg-font-family-primary, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-400, 16px);
        max-width: 600px;
      ">
        <div style="
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--cg-space-800, 32px);
          background-color: var(--cg-color-bg-subtle, #f9fafb);
          border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
          border-radius: var(--cg-radius-md, 8px);
          min-height: 120px;
        ">
          <cg-icon
            name=${args.name}
            size=${args.size}
            color=${args.color || ''}
            aria-label=${args.ariaLabel || ''}
            style=${colorStyle}
          ></cg-icon>
        </div>

        <div style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--cg-space-200, 8px) var(--cg-space-300, 12px);
          background-color: var(--cg-color-bg-surface, #ffffff);
          border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
          border-radius: var(--cg-radius-sm, 6px);
          font-size: var(--cg-font-size-200, 12px);
          color: var(--cg-color-text-subtle, #6b7280);
        ">
          <div>Icon: <strong style="color: var(--cg-color-text-primary, #111827);">${args.name}</strong></div>
          <div>Size: <strong style="color: var(--cg-color-text-primary, #111827);">${args.size}</strong></div>
          <div>Code: <code style="font-family: monospace; background: #eef2f6; padding: 2px 6px; border-radius: 4px;">&lt;cg-icon name="${args.name}" size="${args.size}"${colorAttr ? ' ' + colorAttr : ''}${ariaAttr ? ' ' + ariaAttr : ''}&gt;&lt;/cg-icon&gt;</code></div>
        </div>
      </div>
    `;
  },
};

/**
 * 2. Sizes: Side-by-side comparison of the 3 Figma size variants (16x16, 24x24, 32x32).
 */
export const Sizes: Story = {
  render: (args) => {
    const variants: Array<{ label: string; size: '16x16' | '24x24' | '32x32'; px: string }> = [
      { label: 'Small (16 × 16)', size: '16x16', px: '16px' },
      { label: 'Medium (24 × 24) — Default', size: '24x24', px: '24px' },
      { label: 'Large (32 × 32)', size: '32x32', px: '32px' },
    ];

    const iconName = args.name || 'activity';

    return html`
      <div style="
        font-family: var(--cg-font-family-primary, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-600, 24px);
      ">
        <div>
          <h3 style="margin: 0 0 var(--cg-space-100, 4px); font-size: var(--cg-font-size-400, 16px); color: var(--cg-color-text-primary, #111827);">
            Size Variants Comparison for "${iconName}"
          </h3>
          <p style="margin: 0; font-size: var(--cg-font-size-200, 12px); color: var(--cg-color-text-subtle, #6b7280);">
            Exact 1:1 match to Figma component set node 6097:205 (Size=16x16, Size=24x24, Size=32x32)
          </p>
        </div>

        <div style="
          display: flex;
          flex-wrap: wrap;
          gap: var(--cg-space-400, 16px);
        ">
          ${variants.map(
            (v) => html`
              <div style="
                flex: 1 1 200px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: var(--cg-space-300, 12px);
                padding: var(--cg-space-600, 24px);
                background-color: var(--cg-color-bg-surface, #ffffff);
                border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
                border-radius: var(--cg-radius-md, 8px);
              ">
                <div style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  width: 64px;
                  height: 64px;
                  background-color: var(--cg-color-bg-subtle, #f9fafb);
                  border: 1px dashed var(--cg-color-border-subtle, #d1d5db);
                  border-radius: var(--cg-radius-sm, 6px);
                ">
                  <cg-icon name=${iconName} size=${v.size}></cg-icon>
                </div>
                <div style="text-align: center;">
                  <div style="font-weight: var(--cg-font-weight-medium, 500); font-size: var(--cg-font-size-300, 14px); color: var(--cg-color-text-primary, #111827);">
                    ${v.label}
                  </div>
                  <div style="font-size: var(--cg-font-size-200, 12px); color: var(--cg-color-text-subtle, #6b7280); margin-top: 2px;">
                    Dimensions: ${v.px}
                  </div>
                </div>
              </div>
            `
          )}
        </div>
      </div>
    `;
  },
};

/**
 * 3. Gallery: Complete browsable catalog of all 295 available icons in the repository.
 * Rendered using responsive CSS Grid (no HTML tables).
 */
export const Gallery: Story = {
  render: () => {
    return html`
      <div style="
        font-family: var(--cg-font-family-primary, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-400, 16px);
      ">
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <div>
            <h3 style="margin: 0 0 var(--cg-space-100, 4px); font-size: var(--cg-font-size-400, 16px); color: var(--cg-color-text-primary, #111827);">
              All Available SVG Icons
            </h3>
            <p style="margin: 0; font-size: var(--cg-font-size-200, 12px); color: var(--cg-color-text-subtle, #6b7280);">
              Browse all 295 icons registered in the CG UI Kit asset directory.
            </p>
          </div>
          <span style="
            font-size: var(--cg-font-size-200, 12px);
            font-weight: var(--cg-font-weight-medium, 500);
            background: var(--cg-palette-primary-100, #e0e7ff);
            color: var(--cg-color-brand-primary, #252562);
            padding: 4px 10px;
            border-radius: 9999px;
          ">
            Total: ${iconNames.length} icons
          </span>
        </div>

        <div style="
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: var(--cg-space-300, 12px);
          max-height: 600px;
          overflow-y: auto;
          padding: var(--cg-space-200, 8px);
          border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
          border-radius: var(--cg-radius-md, 8px);
          background-color: var(--cg-color-bg-subtle, #fafafa);
        ">
          ${iconNames.map(
            (name) => html`
              <div
                title="${name}"
                style="
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  justify-content: center;
                  gap: var(--cg-space-200, 8px);
                  padding: var(--cg-space-300, 12px) var(--cg-space-200, 8px);
                  background-color: var(--cg-color-bg-surface, #ffffff);
                  border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
                  border-radius: var(--cg-radius-sm, 6px);
                  transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
                  cursor: pointer;
                "
                onmouseenter="this.style.borderColor='var(--cg-color-brand-secondary, #0059e7)'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 6px -1px rgba(0,0,0,0.1)';"
                onmouseleave="this.style.borderColor='var(--cg-color-border-subtle, #e5e7eb)'; this.style.transform='none'; this.style.boxShadow='none';"
              >
                <cg-icon name=${name} size="24"></cg-icon>
                <span style="
                  font-size: 11px;
                  color: var(--cg-color-text-subtle, #4b5563);
                  text-align: center;
                  word-break: break-all;
                  max-width: 100%;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                ">
                  ${name}
                </span>
              </div>
            `
          )}
        </div>
      </div>
    `;
  },
};

/**
 * 4. ColorVariants: Demonstrating token-driven color states and inheritance.
 */
export const ColorVariants: Story = {
  render: () => {
    const colorTokens = [
      { name: 'Default / Neutral', token: 'var(--cg-color-icon, #6b7280)', hex: '#6b7280' },
      { name: 'Brand Primary', token: 'var(--cg-color-icon-brand, #252562)', hex: '#252562' },
      { name: 'Brand Accent', token: 'var(--cg-color-icon-accent, #0059e7)', hex: '#0059e7' },
      { name: 'Success', token: 'var(--cg-color-icon-success, #15803d)', hex: '#15803d' },
      { name: 'Error', token: 'var(--cg-color-icon-error, #b91c1c)', hex: '#b91c1c' },
    ];

    const sampleIcons = ['activity', 'check-circle', 'alert-triangle', 'heart', 'shield'];

    return html`
      <div style="
        font-family: var(--cg-font-family-primary, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-600, 24px);
      ">
        <div>
          <h3 style="margin: 0 0 var(--cg-space-100, 4px); font-size: var(--cg-font-size-400, 16px); color: var(--cg-color-text-primary, #111827);">
            Color Variants & Token Integration
          </h3>
          <p style="margin: 0; font-size: var(--cg-font-size-200, 12px); color: var(--cg-color-text-subtle, #6b7280);">
            Icons seamlessly inherit colors from parent text or accept design token variables.
          </p>
        </div>

        <div style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300, 12px);
        ">
          ${colorTokens.map(
            (c) => html`
              <div style="
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: var(--cg-space-300, 12px) var(--cg-space-400, 16px);
                background-color: var(--cg-color-bg-surface, #ffffff);
                border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
                border-radius: var(--cg-radius-md, 8px);
              ">
                <div style="display: flex; align-items: center; gap: var(--cg-space-300, 12px);">
                  <div style="
                    width: 16px;
                    height: 16px;
                    border-radius: 4px;
                    background-color: ${c.token};
                  "></div>
                  <div>
                    <strong style="font-size: var(--cg-font-size-300, 14px); color: var(--cg-color-text-primary, #111827);">${c.name}</strong>
                    <div style="font-size: 11px; font-family: monospace; color: var(--cg-color-text-subtle, #6b7280);">${c.token}</div>
                  </div>
                </div>

                <div style="display: flex; gap: var(--cg-space-400, 16px); color: ${c.token};">
                  ${sampleIcons.map(
                    (ic) => html`<cg-icon name=${ic} size="24"></cg-icon>`
                  )}
                </div>
              </div>
            `
          )}
        </div>
      </div>
    `;
  },
};

/**
 * 5. IntegrationExamples: Demonstrating cross-component usage in Breadcrumb and Toggle Switch.
 */
export const IntegrationExamples: Story = {
  render: () => {
    return html`
      <div style="
        font-family: var(--cg-font-family-primary, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-600, 24px);
      ">
        <div>
          <h3 style="margin: 0 0 var(--cg-space-100, 4px); font-size: var(--cg-font-size-400, 16px); color: var(--cg-color-text-primary, #111827);">
            Component Integration Examples
          </h3>
          <p style="margin: 0; font-size: var(--cg-font-size-200, 12px); color: var(--cg-color-text-subtle, #6b7280);">
            Verification that the centralized &lt;cg-icon&gt; component powers both Breadcrumb and Toggle Switch.
          </p>
        </div>

        <div style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-400, 16px);
        ">
          <!-- Toggle Switch Integration -->
          <div style="
            padding: var(--cg-space-400, 16px);
            background-color: var(--cg-color-bg-surface, #ffffff);
            border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
            border-radius: var(--cg-radius-md, 8px);
          ">
            <h4 style="margin: 0 0 var(--cg-space-200, 8px); font-size: var(--cg-font-size-300, 14px); color: var(--cg-color-text-primary, #111827);">
              Toggle Switch with &lt;cg-icon&gt; (Selected &amp; Unselected)
            </h4>
            <div style="display: flex; align-items: center; gap: var(--cg-space-600, 24px);">
              <div style="display: flex; align-items: center; gap: var(--cg-space-200, 8px);">
                <cg-toggle selected="true" icon="true"></cg-toggle>
                <span style="font-size: 13px; color: var(--cg-color-text-subtle, #6b7280);">Selected with 'check' icon</span>
              </div>
              <div style="display: flex; align-items: center; gap: var(--cg-space-200, 8px);">
                <cg-toggle selected="false" icon="true"></cg-toggle>
                <span style="font-size: 13px; color: var(--cg-color-text-subtle, #6b7280);">Unselected with 'x' icon</span>
              </div>
            </div>
          </div>

          <!-- Breadcrumb Integration -->
          <div style="
            padding: var(--cg-space-400, 16px);
            background-color: var(--cg-color-bg-surface, #ffffff);
            border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
            border-radius: var(--cg-radius-md, 8px);
          ">
            <h4 style="margin: 0 0 var(--cg-space-200, 8px); font-size: var(--cg-font-size-300, 14px); color: var(--cg-color-text-primary, #111827);">
              Breadcrumb Group with &lt;cg-icon&gt;
            </h4>
            <breadcrumb-group type="With icon"></breadcrumb-group>
          </div>
        </div>
      </div>
    `;
  },
};
