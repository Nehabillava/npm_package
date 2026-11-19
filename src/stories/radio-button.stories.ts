import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/radio-button/radio-button';

interface RadioButtonArgs {
  selected: boolean;
  type: 'Selected' | 'Unselected';
  states: 'Default' | 'Hovered' | 'Focused' | 'Pressed' | 'Disabled';
  disabled: boolean;
  label: string;
  name: string;
  value: string;
}

const meta: Meta<RadioButtonArgs> = {
  title: 'CocoGrid/Radio Button',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Radio Button Component (\`<cg-radio-button>\`)

The Radio Button component is a fully functional, reusable selection control for the CG UI Kit, matching Figma component "Radio buttons" (Node \`6571:175\`).

### Figma Source of Truth
- **Component Set:** \`Radio buttons\` (Node ID: \`6571:175\`)
- **Types (Selection):**
  - \`Selected\` (18px circle with 8px centered white indicator dot)
  - \`Unselected\` (18px circle with 1px border and transparent center)
- **Interaction States:**
  - \`Default\` (Normal enabled state)
  - \`Hovered\` (State layer halo with subtle tint)
  - \`Focused\` (High-contrast focus ring halo: \`#0059e7\` for Selected, \`#d1d5db\` for Unselected)
  - \`Pressed\` (Active pressed halo with dimmed container)
  - \`Disabled\` (Muted disabled palette, non-interactive)

### Design Token Integration
- Brand Primary: \`var(--cg-color-brand-primary, #252562)\`
- Brand Secondary / Focus: \`var(--cg-color-brand-secondary, #0059e7)\`
- Brand On Primary: \`var(--cg-color-brand-on-primary, #f5f5f6)\`
- Border Strong: \`var(--cg-color-border-strong, #6b7280)\`
- Disabled Background: \`var(--cg-color-disabled-bg, #d1d5db)\`
- Disabled Foreground: \`var(--cg-color-disabled-fg, #9ca3af)\`
- Surface Background: \`var(--cg-color-bg-surface, #ffffff)\`
- Surface Subtle: \`var(--cg-color-bg-surface-subtle, #f8f8f8)\`
        `,
      },
    },
  },
  argTypes: {
    selected: {
      control: { type: 'boolean' },
      description: 'Controls the selected (true) vs unselected (false) state',
    },
    states: {
      control: { type: 'select' },
      options: ['Default', 'Hovered', 'Focused', 'Pressed', 'Disabled'],
      description: 'Figma interaction state to preview',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disables interaction and applies disabled styling',
    },
    label: {
      control: { type: 'text' },
      description: 'Optional accessible label text beside the radio button',
    },
    name: {
      control: { type: 'text' },
      description: 'Name of the radio group for mutual exclusivity',
    },
    value: {
      control: { type: 'text' },
      description: 'Value submitted with form or change event',
    },
  },
  args: {
    selected: true,
    states: 'Default',
    disabled: false,
    label: 'Radio option',
    name: 'playground-radio',
    value: 'option1',
  },
};

export default meta;
type Story = StoryObj<RadioButtonArgs>;

/**
 * 1. Playground: Interactive single Radio Button with live Storybook controls.
 */
export const Playground: Story = {
  render: (args) => html`
    <div style="
      font-family: var(--cg-font-family-primary, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
      display: flex;
      flex-direction: column;
      gap: var(--cg-space-400, 16px);
      max-width: 500px;
      padding: var(--cg-space-300, 12px);
    ">
      <div style="
        display: flex;
        align-items: center;
        gap: var(--cg-space-400, 16px);
        padding: var(--cg-space-600, 24px);
        background-color: var(--cg-color-bg-surface, #ffffff);
        border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
        border-radius: var(--cg-radius-md, 8px);
        min-height: 80px;
      ">
        <cg-radio-button
          .selected=${args.selected}
          .states=${args.states}
          ?disabled=${args.disabled}
          .name=${args.name}
          .value=${args.value}
          .label=${args.label}
          @radio-change=${(e: CustomEvent) => {
            const statusEl = document.getElementById('playground-radio-status');
            if (statusEl) {
              statusEl.textContent = `Status: ${e.detail.selected ? 'Selected' : 'Unselected'}`;
            }
          }}
        ></cg-radio-button>

        <span
          id="playground-radio-status"
          style="
            font-size: var(--cg-font-size-200, 12px);
            font-weight: var(--cg-font-weight-medium, 500);
            color: var(--cg-color-text-subtle, #6b7280);
          "
        >
          Status: ${args.selected ? 'Selected' : 'Unselected'}
        </span>
      </div>
    </div>
  `,
};

/**
 * 2. InteractionStates: All 10 variants (2 types × 5 states) matching the Figma design matrix.
 * Rendered using clean CSS flexbox/grid cards without HTML table elements.
 */
export const InteractionStates: Story = {
  render: () => {
    const states: Array<'Default' | 'Disabled' | 'Hovered' | 'Focused' | 'Pressed'> = [
      'Default',
      'Disabled',
      'Hovered',
      'Focused',
      'Pressed',
    ];

    return html`
      <div style="
        font-family: var(--cg-font-family-primary, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-600, 24px);
      ">
        <div>
          <h3 style="margin: 0 0 var(--cg-space-100, 4px); font-size: var(--cg-font-size-400, 16px); color: var(--cg-color-text-primary, #111827);">
            Radio Button Design Matrix (Node 6571:175)
          </h3>
          <p style="margin: 0; font-size: var(--cg-font-size-200, 12px); color: var(--cg-color-text-subtle, #6b7280);">
            Inspectable 2 Types × 5 States matching Figma specifications 1:1.
          </p>
        </div>

        <!-- Selected Row -->
        <div style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300, 12px);
          padding: var(--cg-space-400, 16px);
          background-color: var(--cg-color-bg-surface, #ffffff);
          border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
          border-radius: var(--cg-radius-md, 8px);
        ">
          <h4 style="margin: 0; font-size: var(--cg-font-size-300, 14px); color: var(--cg-color-text-primary, #111827);">
            Type: Selected
          </h4>
          <div style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: var(--cg-space-300, 12px);
          ">
            ${states.map(
              (st) => html`
                <div style="
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  gap: var(--cg-space-200, 8px);
                  padding: var(--cg-space-300, 12px);
                  background-color: var(--cg-color-bg-subtle, #f9fafb);
                  border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
                  border-radius: var(--cg-radius-sm, 6px);
                ">
                  <span style="font-size: 11px; font-weight: 600; color: var(--cg-color-text-subtle, #4b5563);">${st}</span>
                  <div style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 36px;
                    height: 36px;
                  ">
                    <cg-radio-button
                      selected="true"
                      states=${st}
                      ?disabled=${st === 'Disabled'}
                      aria-label="Selected ${st}"
                    ></cg-radio-button>
                  </div>
                </div>
              `
            )}
          </div>
        </div>

        <!-- Unselected Row -->
        <div style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300, 12px);
          padding: var(--cg-space-400, 16px);
          background-color: var(--cg-color-bg-surface, #ffffff);
          border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
          border-radius: var(--cg-radius-md, 8px);
        ">
          <h4 style="margin: 0; font-size: var(--cg-font-size-300, 14px); color: var(--cg-color-text-primary, #111827);">
            Type: Unselected
          </h4>
          <div style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: var(--cg-space-300, 12px);
          ">
            ${states.map(
              (st) => html`
                <div style="
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  gap: var(--cg-space-200, 8px);
                  padding: var(--cg-space-300, 12px);
                  background-color: var(--cg-color-bg-subtle, #f9fafb);
                  border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
                  border-radius: var(--cg-radius-sm, 6px);
                ">
                  <span style="font-size: 11px; font-weight: 600; color: var(--cg-color-text-subtle, #4b5563);">${st}</span>
                  <div style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 36px;
                    height: 36px;
                  ">
                    <cg-radio-button
                      selected="false"
                      states=${st}
                      ?disabled=${st === 'Disabled'}
                      aria-label="Unselected ${st}"
                    ></cg-radio-button>
                  </div>
                </div>
              `
            )}
          </div>
        </div>
      </div>
    `;
  },
};

/**
 * 3. RadioGroupWorkflow: Genuinely functional Radio Group demonstrating mutual exclusivity
 * and full W3C ARIA keyboard navigation (Arrow Up/Down, Left/Right).
 */
export const RadioGroupWorkflow: Story = {
  render: () => {
    return html`
      <div style="
        font-family: var(--cg-font-family-primary, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-400, 16px);
        max-width: 480px;
        padding: var(--cg-space-400, 16px);
        background-color: var(--cg-color-bg-surface, #ffffff);
        border: 1px solid var(--cg-color-border-subtle, #e5e7eb);
        border-radius: var(--cg-radius-md, 8px);
      ">
        <div>
          <h4 style="margin: 0 0 var(--cg-space-100, 4px); font-size: var(--cg-font-size-300, 14px); color: var(--cg-color-text-primary, #111827);">
            Subscription Plan (Interactive Group)
          </h4>
          <p style="margin: 0; font-size: var(--cg-font-size-200, 12px); color: var(--cg-color-text-subtle, #6b7280);">
            Click to select an option, or use Tab + Arrow keys to navigate mutually exclusive options.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Subscription Plan"
          style="display: flex; flex-direction: column; gap: var(--cg-space-300, 12px);"
          @change=${(e: Event) => {
            const customEvent = e as CustomEvent;
            const output = document.getElementById('selected-plan-output');
            if (output && customEvent.detail) {
              output.textContent = `Selected Plan: ${customEvent.detail.value}`;
            }
          }}
        >
          <cg-radio-button
            name="plan"
            value="Starter"
            label="Starter Plan — Free forever"
            selected="true"
          ></cg-radio-button>

          <cg-radio-button
            name="plan"
            value="Professional"
            label="Professional Plan — $29 / month"
          ></cg-radio-button>

          <cg-radio-button
            name="plan"
            value="Enterprise"
            label="Enterprise Plan — Custom pricing"
          ></cg-radio-button>

          <cg-radio-button
            name="plan"
            value="Legacy"
            label="Legacy Plan (Disabled)"
            disabled
          ></cg-radio-button>
        </div>

        <div style="
          padding: var(--cg-space-200, 8px) var(--cg-space-300, 12px);
          background-color: var(--cg-color-bg-subtle, #f9fafb);
          border-radius: var(--cg-radius-sm, 6px);
          font-size: var(--cg-font-size-200, 12px);
          color: var(--cg-color-text-subtle, #4b5563);
        ">
          <span id="selected-plan-output" style="font-weight: 500; color: var(--cg-color-brand-primary, #252562);">
            Selected Plan: Starter
          </span>
        </div>
      </div>
    `;
  },
};
