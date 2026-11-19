import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/loader/loader';

interface LoaderArgs {
  size: 'Large' | 'Small';
  animated: boolean;
  'aria-label': string;
}

const meta: Meta<LoaderArgs> = {
  title: 'CocoGrid/Loader',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Loader Component (\`<cg-loader>\`)

A reusable, production-ready horizontal linear Loader component for the CG UI Kit, matching Figma component "Loader" (Node \`6651:554\`).

### Figma Source of Truth
- **Component Set:** \`Loader\` (Node ID: \`6651:554\`)
- **Variants:**
  - \`Large\` (Node \`8269:7961\`): 180px track, 100px active indicator, 2px height
  - \`Small\` (Node \`6651:555\`): 70px track, 27.56px active indicator, 2px height
- **Visual Style:**
  - Linear horizontal indeterminate progress line with rounded end caps
  - Continuous sliding motion across track
  - Full support for \`prefers-reduced-motion: reduce\`

### Specifications
- Track Thickness / Height: 2px
- Track Background: rgba(0, 0, 0, 0.1) (#0000001a)
- Active Indicator: #0046b7
- End Cap Radius: var(--cg-radius-full) (9999px)
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['Large', 'Small'],
      description: 'Figma size variant (Large: 180px, Small: 70px)',
      defaultValue: 'Large',
    },
    animated: {
      control: { type: 'boolean' },
      description: 'Whether the loader actively animates',
      defaultValue: true,
    },
    'aria-label': {
      control: { type: 'text' },
      description: 'Accessible label for screen readers',
      defaultValue: 'Loading...',
    },
  },
  args: {
    size: 'Large',
    animated: true,
    'aria-label': 'Loading content...',
  },
};

export default meta;
type Story = StoryObj<LoaderArgs>;

/**
 * 1. Playground: Interactive story with real-time controls for size and animation.
 */
export const Playground: Story = {
  render: (args) => html`
    <div
      style="
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-400);
        padding: var(--cg-space-500);
        background-color: var(--cg-color-bg-surface);
        border: 1px solid var(--cg-color-border-subtle);
        border-radius: var(--cg-radius-md);
        max-width: 420px;
      "
    >
      <div style="font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
        Size: <strong style="color: var(--cg-color-text-default);">${args.size}</strong> |
        Animated: <strong style="color: var(--cg-color-text-default);">${args.animated ? 'True' : 'False'}</strong>
      </div>

      <div
        style="
          display: flex;
          align-items: center;
          justify-content: flex-start;
          min-height: 48px;
          padding: var(--cg-space-300);
          background-color: var(--cg-color-bg-subtle);
          border-radius: var(--cg-radius-sm);
        "
      >
        <cg-loader
          .size=${args.size}
          ?animated=${args.animated}
          aria-label=${args['aria-label']}
        ></cg-loader>
      </div>

      <div style="font-size: var(--cg-font-size-100); color: var(--cg-color-text-subtle);">
        ${args.size === 'Large'
      ? 'Track: 180px × 2px | Indicator: 100px'
      : 'Track: 70px × 2px | Indicator: 27.56px'}
      </div>
    </div>
  `,
};

/**
 * 2. Variants: Side-by-side / card comparison of both Large and Small Figma variants.
 */
export const Variants: Story = {
  render: () => html`
    <div
      style="
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-500);
        max-width: 500px;
        font-family: var(--cg-font-family-primary);
      "
    >
      <div
        style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300);
          padding: var(--cg-space-400);
          background-color: var(--cg-color-bg-surface);
          border: 1px solid var(--cg-color-border-subtle);
          border-radius: var(--cg-radius-md);
        "
      >
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <span style="font-weight: var(--cg-font-weight-semibold); color: var(--cg-color-text-default);">
            Large (Default)
          </span>
          <span style="font-size: var(--cg-font-size-100); color: var(--cg-color-text-subtle);">
            Track: 180px | Indicator: 100px | Height: 2px
          </span>
        </div>
        <div style="padding: var(--cg-space-300) 0;">
          <cg-loader size="Large"></cg-loader>
        </div>
      </div>

      <div
        style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300);
          padding: var(--cg-space-400);
          background-color: var(--cg-color-bg-surface);
          border: 1px solid var(--cg-color-border-subtle);
          border-radius: var(--cg-radius-md);
        "
      >
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <span style="font-weight: var(--cg-font-weight-semibold); color: var(--cg-color-text-default);">
            Small
          </span>
          <span style="font-size: var(--cg-font-size-100); color: var(--cg-color-text-subtle);">
            Track: 70px | Indicator: 27.56px | Height: 2px
          </span>
        </div>
        <div style="padding: var(--cg-space-300) 0;">
          <cg-loader size="Small"></cg-loader>
        </div>
      </div>
    </div>
  `,
};

/**
 * 3. StaticComparison: Demonstrates exact static resting appearance from Figma (animated=false).
 */
export const StaticComparison: Story = {
  render: () => html`
    <div
      style="
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-500);
        max-width: 500px;
        font-family: var(--cg-font-family-primary);
      "
    >
      <p style="margin: 0; font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
        Static resting state matching Figma node 6651:554 mockups without CSS translation:
      </p>

      <div
        style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300);
          padding: var(--cg-space-400);
          background-color: var(--cg-color-bg-surface);
          border: 1px solid var(--cg-color-border-subtle);
          border-radius: var(--cg-radius-md);
        "
      >
        <span style="font-weight: var(--cg-font-weight-semibold); color: var(--cg-color-text-default);">
          Large Static (animated="false")
        </span>
        <div style="padding: var(--cg-space-300) 0;">
          <cg-loader size="Large" animated="false"></cg-loader>
        </div>
      </div>

      <div
        style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300);
          padding: var(--cg-space-400);
          background-color: var(--cg-color-bg-surface);
          border: 1px solid var(--cg-color-border-subtle);
          border-radius: var(--cg-radius-md);
        "
      >
        <span style="font-weight: var(--cg-font-weight-semibold); color: var(--cg-color-text-default);">
          Small Static (animated="false")
        </span>
        <div style="padding: var(--cg-space-300) 0;">
          <cg-loader size="Small" animated="false"></cg-loader>
        </div>
      </div>
    </div>
  `,
};
