import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/toggle/toggle';
import { icons, type IconName } from '../components/icon/icon';

const iconNames = Object.keys(icons) as IconName[];

interface ToggleArgs {
  selected: boolean;
  icon: boolean;
  iconInstance: string;
  states: 'Default' | 'Hovered' | 'Focussed' | 'Pressed' | 'Disabled';
  disabled: boolean;
  ariaLabel: string;
}

const meta: Meta<ToggleArgs> = {
  title: 'CocoGrid/Toggle Switch',
  tags: ['autodocs'],
  argTypes: {
    selected: {
      control: { type: 'boolean' },
      description: 'Controls the selected (on) vs unselected (off) state',
    },
    icon: {
      control: { type: 'boolean' },
      description: 'Enables icon variation (check for selected, x for unselected)',
    },
    iconInstance: {
      name: 'icon instance',
      control: { type: 'select' },
      options: ['(default)', ...iconNames],
      description: 'Icon instance to display (swaps icon from the central CG UI Kit icon library)',
      if: { arg: 'icon', eq: true },
    },
    states: {
      control: { type: 'select' },
      options: ['Default', 'Hovered', 'Focussed', 'Pressed', 'Disabled'],
      description: 'Figma interaction state to preview',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disables interaction and applies disabled styling',
    },
    ariaLabel: {
      control: { type: 'text' },
      description: 'Accessible ARIA label for screen readers',
    },
  },
  args: {
    selected: true,
    icon: false,
    iconInstance: '(default)',
    states: 'Default',
    disabled: false,
    ariaLabel: 'Toggle switch',
  },
};

export default meta;
type Story = StoryObj<ToggleArgs>;

/**
 * 1. Playground: Full interactive Toggle with controls for every Figma property.
 */
export const Playground: Story = {
  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: var(--cg-space-400); font-family: var(--cg-font-family-primary); padding: var(--cg-space-300);">
      <div style="display: flex; flex-direction: column; gap: var(--cg-space-200);">
        <h4 style="margin: 0; font-size: var(--cg-font-size-300); color: var(--cg-color-text-strong);">
          Interactive Toggle Switch:
        </h4>
        <p style="margin: 0; font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
          Click to toggle, navigate with Tab and press Space/Enter. Use the Controls panel to test Figma variants and states.
        </p>
      </div>

      <div style="display: inline-flex; align-items: center; gap: var(--cg-space-300); padding: var(--cg-space-400); background-color: var(--cg-color-bg-surface-subtle); border-radius: var(--cg-radius-md); border: var(--cg-border-width-thin) solid var(--cg-color-border);">
        <toggle-switch
          .selected=${args.selected}
          .icon=${args.icon}
          .iconName=${args.iconInstance && args.iconInstance !== '(default)' ? args.iconInstance : ''}
          .states=${args.states}
          .disabled=${args.disabled}
          aria-label=${args.ariaLabel}
          @toggle-change=${(e: CustomEvent) => {
            const statusEl = document.getElementById('playground-status');
            if (statusEl) {
              statusEl.textContent = `Current State: ${e.detail.selected ? 'Selected (ON)' : 'Unselected (OFF)'}`;
            }
          }}
        ></toggle-switch>
        <span
          id="playground-status"
          style="font-size: var(--cg-font-size-200); font-weight: var(--cg-font-weight-medium); color: var(--cg-color-text);"
        >
          Current State: ${args.selected ? 'Selected (ON)' : 'Unselected (OFF)'}
        </span>
      </div>
    </div>
  `,
};

/**
 * 2. FourTypes: Clear inspectable cards for each of the four component types (no tables).
 */
export const FourTypes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--cg-space-400); font-family: var(--cg-font-family-primary); padding: var(--cg-space-300);">
      <div>
        <h3 style="margin: 0 0 var(--cg-space-100); font-size: var(--cg-font-size-400); color: var(--cg-color-text-heading);">
          The Four Toggle Component Types
        </h3>
        <p style="margin: 0; font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
          Demonstrates all four core Figma types independently inspectable.
        </p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--cg-space-300);">
        <!-- Type 1: Selected — Without Icon -->
        <div style="display: flex; flex-direction: column; gap: var(--cg-space-200); padding: var(--cg-space-300); background-color: var(--cg-color-bg-surface); border: var(--cg-border-width-thin) solid var(--cg-color-border); border-radius: var(--cg-radius-md); box-shadow: var(--cg-elevation-1);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: var(--cg-font-size-200); font-weight: var(--cg-font-weight-semibold); color: var(--cg-color-text-heading);">
              1. Selected — Without Icon
            </span>
            <span style="font-size: var(--cg-font-size-100); padding: var(--cg-space-50) var(--cg-space-100); background-color: var(--cg-color-brand-primary-subtle); color: var(--cg-color-brand-on-primary-subtle); border-radius: var(--cg-radius-xs);">
              Type
            </span>
          </div>
          <p style="margin: 0; font-size: var(--cg-font-size-150); color: var(--cg-color-text-subtle);">
            Enabled on-position, 20px white thumb at right, navy brand track.
          </p>
          <div style="padding: var(--cg-space-300) 0; display: flex; align-items: center;">
            <toggle-switch selected="true" icon="false" states="Default" aria-label="Selected without icon"></toggle-switch>
          </div>
        </div>

        <!-- Type 2: Selected — With Icon -->
        <div style="display: flex; flex-direction: column; gap: var(--cg-space-200); padding: var(--cg-space-300); background-color: var(--cg-color-bg-surface); border: var(--cg-border-width-thin) solid var(--cg-color-border); border-radius: var(--cg-radius-md); box-shadow: var(--cg-elevation-1);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: var(--cg-font-size-200); font-weight: var(--cg-font-weight-semibold); color: var(--cg-color-text-heading);">
              2. Selected — With Icon
            </span>
            <span style="font-size: var(--cg-font-size-100); padding: var(--cg-space-50) var(--cg-space-100); background-color: var(--cg-color-brand-primary-subtle); color: var(--cg-color-brand-on-primary-subtle); border-radius: var(--cg-radius-xs);">
              Type
            </span>
          </div>
          <p style="margin: 0; font-size: var(--cg-font-size-150); color: var(--cg-color-text-subtle);">
            Enabled on-position, check icon inside thumb in brand icon color.
          </p>
          <div style="padding: var(--cg-space-300) 0; display: flex; align-items: center;">
            <toggle-switch selected="true" icon="true" states="Default" aria-label="Selected with icon"></toggle-switch>
          </div>
        </div>

        <!-- Type 3: Unselected — Without Icon -->
        <div style="display: flex; flex-direction: column; gap: var(--cg-space-200); padding: var(--cg-space-300); background-color: var(--cg-color-bg-surface); border: var(--cg-border-width-thin) solid var(--cg-color-border); border-radius: var(--cg-radius-md); box-shadow: var(--cg-elevation-1);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: var(--cg-font-size-200); font-weight: var(--cg-font-weight-semibold); color: var(--cg-color-text-heading);">
              3. Unselected — Without Icon
            </span>
            <span style="font-size: var(--cg-font-size-100); padding: var(--cg-space-50) var(--cg-space-100); background-color: var(--cg-color-bg-surface-strong); color: var(--cg-color-text); border-radius: var(--cg-radius-xs);">
              Type
            </span>
          </div>
          <p style="margin: 0; font-size: var(--cg-font-size-150); color: var(--cg-color-text-subtle);">
            Disabled off-position, 18px white thumb at left, neutral control track.
          </p>
          <div style="padding: var(--cg-space-300) 0; display: flex; align-items: center;">
            <toggle-switch icon="false" states="Default" aria-label="Unselected without icon"></toggle-switch>
          </div>
        </div>

        <!-- Type 4: Unselected — With Icon -->
        <div style="display: flex; flex-direction: column; gap: var(--cg-space-200); padding: var(--cg-space-300); background-color: var(--cg-color-bg-surface); border: var(--cg-border-width-thin) solid var(--cg-color-border); border-radius: var(--cg-radius-md); box-shadow: var(--cg-elevation-1);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: var(--cg-font-size-200); font-weight: var(--cg-font-weight-semibold); color: var(--cg-color-text-heading);">
              4. Unselected — With Icon
            </span>
            <span style="font-size: var(--cg-font-size-100); padding: var(--cg-space-50) var(--cg-space-100); background-color: var(--cg-color-bg-surface-strong); color: var(--cg-color-text); border-radius: var(--cg-radius-xs);">
              Type
            </span>
          </div>
          <p style="margin: 0; font-size: var(--cg-font-size-150); color: var(--cg-color-text-subtle);">
            Disabled off-position, x icon inside thumb in subtle brand icon color.
          </p>
          <div style="padding: var(--cg-space-300) 0; display: flex; align-items: center;">
            <toggle-switch icon="true" states="Default" aria-label="Unselected with icon"></toggle-switch>
          </div>
        </div>
      </div>
    </div>
  `,
};

/**
 * 3. InteractionStates: Demonstrates all five states across Selected and Unselected in clean cards (no tables).
 */
export const InteractionStates: Story = {
  render: () => {
    const states: Array<{ name: 'Default' | 'Hovered' | 'Focussed' | 'Pressed' | 'Disabled'; desc: string }> = [
      { name: 'Default', desc: 'Normal resting appearance' },
      { name: 'Hovered', desc: 'Pointer hover appearance with 32px soft halo' },
      { name: 'Focussed', desc: 'Focus appearance with 32px soft halo matching Figma' },
      { name: 'Pressed', desc: 'Pointer or space/enter active interaction appearance' },
      { name: 'Disabled', desc: 'Disabled appearance preventing interaction' },
    ];

    return html`
      <div style="display: flex; flex-direction: column; gap: var(--cg-space-500); font-family: var(--cg-font-family-primary); padding: var(--cg-space-300);">
        <div>
          <h3 style="margin: 0 0 var(--cg-space-100); font-size: var(--cg-font-size-400); color: var(--cg-color-text-heading);">
            Toggle Switch Interaction States
          </h3>
          <p style="margin: 0; font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
            Demonstrates all five states (Default, Hovered, Focussed, Pressed, Disabled) across Selected and Unselected variants.
          </p>
        </div>

        <!-- Selected States Group -->
        <div style="display: flex; flex-direction: column; gap: var(--cg-space-200);">
          <h4 style="margin: 0; font-size: var(--cg-font-size-250); color: var(--cg-color-brand-primary); font-weight: var(--cg-font-weight-semibold);">
            Selected States (Enabled / On)
          </h4>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: var(--cg-space-250);">
            ${states.map(
              (st) => html`
                <div style="display: flex; flex-direction: column; gap: var(--cg-space-150); padding: var(--cg-space-250); background-color: var(--cg-color-bg-surface); border: var(--cg-border-width-thin) solid var(--cg-color-border); border-radius: var(--cg-radius-md);">
                  <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <span style="font-size: var(--cg-font-size-200); font-weight: var(--cg-font-weight-medium); color: var(--cg-color-text-strong);">
                      ${st.name}
                    </span>
                  </div>
                  <span style="font-size: var(--cg-font-size-100); color: var(--cg-color-text-subtle); height: 28px;">
                    ${st.desc}
                  </span>
                  <div style="display: flex; align-items: center; gap: var(--cg-space-300); padding: var(--cg-space-200) 0;">
                    <toggle-switch
                      selected="true"
                      icon="false"
                      states=${st.name}
                      aria-label="Selected ${st.name} without icon"
                    ></toggle-switch>
                    <toggle-switch
                      selected="true"
                      icon="true"
                      states=${st.name}
                      aria-label="Selected ${st.name} with icon"
                    ></toggle-switch>
                  </div>
                  <span style="font-size: var(--cg-font-size-100); color: var(--cg-color-text-subtle);">
                    Left: No icon | Right: With icon
                  </span>
                </div>
              `
            )}
          </div>
        </div>

        <!-- Unselected States Group -->
        <div style="display: flex; flex-direction: column; gap: var(--cg-space-200);">
          <h4 style="margin: 0; font-size: var(--cg-font-size-250); color: var(--cg-color-text-strong); font-weight: var(--cg-font-weight-semibold);">
            Unselected States (Disabled / Off)
          </h4>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: var(--cg-space-250);">
            ${states.map(
              (st) => html`
                <div style="display: flex; flex-direction: column; gap: var(--cg-space-150); padding: var(--cg-space-250); background-color: var(--cg-color-bg-surface); border: var(--cg-border-width-thin) solid var(--cg-color-border); border-radius: var(--cg-radius-md);">
                  <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <span style="font-size: var(--cg-font-size-200); font-weight: var(--cg-font-weight-medium); color: var(--cg-color-text-strong);">
                      ${st.name}
                    </span>
                  </div>
                  <span style="font-size: var(--cg-font-size-100); color: var(--cg-color-text-subtle); height: 28px;">
                    ${st.desc}
                  </span>
                  <div style="display: flex; align-items: center; gap: var(--cg-space-300); padding: var(--cg-space-200) 0;">
                    <toggle-switch
                      icon="false"
                      states=${st.name}
                      aria-label="Unselected ${st.name} without icon"
                    ></toggle-switch>
                    <toggle-switch
                      icon="true"
                      states=${st.name}
                      aria-label="Unselected ${st.name} with icon"
                    ></toggle-switch>
                  </div>
                  <span style="font-size: var(--cg-font-size-100); color: var(--cg-color-text-subtle);">
                    Left: No icon | Right: With icon
                  </span>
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
 * 4. InteractiveGrid: Demonstrates live interactive switching across both icon and non-icon types.
 */
export const InteractiveWorkflow: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--cg-space-400); font-family: var(--cg-font-family-primary); padding: var(--cg-space-300); max-width: 600px;">
      <div>
        <h3 style="margin: 0 0 var(--cg-space-100); font-size: var(--cg-font-size-400); color: var(--cg-color-text-heading);">
          Live Interactive Settings Demo
        </h3>
        <p style="margin: 0; font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
          Test real toggling behavior with keyboard navigation (Tab to focus, Space/Enter to toggle) and pointer interaction.
        </p>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--cg-space-200); background-color: var(--cg-color-bg-surface); padding: var(--cg-space-300); border: var(--cg-border-width-thin) solid var(--cg-color-border); border-radius: var(--cg-radius-md);">
        <!-- Setting 1 -->
        <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--cg-space-150) 0; border-bottom: var(--cg-border-width-thin) solid var(--cg-color-border-divider);">
          <div style="display: flex; flex-direction: column; gap: var(--cg-space-50);">
            <span style="font-size: var(--cg-font-size-250); font-weight: var(--cg-font-weight-medium); color: var(--cg-color-text-heading);">
              Email Notifications (Without Icon)
            </span>
            <span style="font-size: var(--cg-font-size-150); color: var(--cg-color-text-subtle);">
              Receive emails about new marketplace items
            </span>
          </div>
          <toggle-switch selected="true" icon="false" aria-label="Email Notifications"></toggle-switch>
        </div>

        <!-- Setting 2 -->
        <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--cg-space-150) 0; border-bottom: var(--cg-border-width-thin) solid var(--cg-color-border-divider);">
          <div style="display: flex; flex-direction: column; gap: var(--cg-space-50);">
            <span style="font-size: var(--cg-font-size-250); font-weight: var(--cg-font-weight-medium); color: var(--cg-color-text-heading);">
              Auto-sync Data (With Icon)
            </span>
            <span style="font-size: var(--cg-font-size-150); color: var(--cg-color-text-subtle);">
              Automatically synchronize assets with cloud storage
            </span>
          </div>
          <toggle-switch selected="false" icon="true" aria-label="Auto-sync Data"></toggle-switch>
        </div>

        <!-- Setting 3 -->
        <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--cg-space-150) 0;">
          <div style="display: flex; flex-direction: column; gap: var(--cg-space-50);">
            <span style="font-size: var(--cg-font-size-250); font-weight: var(--cg-font-weight-medium); color: var(--cg-color-disabled-fg);">
              Two-Factor Authentication (Disabled)
            </span>
            <span style="font-size: var(--cg-font-size-150); color: var(--cg-color-disabled-fg);">
              Managed by your organization administrator
            </span>
          </div>
          <toggle-switch selected="true" icon="true" disabled aria-label="Two-Factor Authentication"></toggle-switch>
        </div>
      </div>
    </div>
  `,
};
