import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/chips/input/input-chips';

interface InputChipsArgs {
  state: 'Default' | 'Hover' | 'Focused' | 'Pressed' | 'Disabled';
  selected: boolean;
  size: 'Default' | 'small';
  label: string;
  leadingIcon: boolean;
  close: boolean;
  avatar: boolean;
}

const meta: Meta<InputChipsArgs> = {
  title: 'CocoGrid/Chips/Input Chips',
  tags: ['autodocs'],
  argTypes: {
    state: {
      control: { type: 'select' },
      options: ['Default', 'Hover', 'Focused', 'Pressed', 'Disabled'],
      description: 'Chip visual and interaction state',
    },
    selected: {
      control: { type: 'boolean' },
      description: 'Whether the chip is selected (toggled)',
    },
    size: {
      control: { type: 'select' },
      options: ['Default', 'small'],
      description: 'Chip size variant',
    },
    label: {
      control: { type: 'text' },
      description: 'Text label displayed inside the chip',
    },
    leadingIcon: {
      control: { type: 'boolean' },
      description: 'Shows the leading star icon when true',
    },
    close: {
      control: { type: 'boolean' },
      description: 'Shows the trailing close (X) icon when true',
    },
    avatar: {
      control: { type: 'boolean' },
      description: 'Shows the leading avatar element when true',
    },
  },
  args: {
    state: 'Default',
    selected: false,
    size: 'Default',
    label: 'Label',
    leadingIcon: false,
    close: true,
    avatar: false,
  },
};

export default meta;
type Story = StoryObj<InputChipsArgs>;

/**
 * 1. Playground: Interactive chip with controls for every Figma property.
 */
export const Playground: Story = {
  render: (args) => html`
    <div style="padding: var(--cg-space-400); display: flex; align-items: center; justify-content: flex-start; gap: var(--cg-space-300);">
      <input-chips
        state=${args.state}
        selected=${args.selected ? 'true' : 'false'}
        size=${args.size}
        label=${args.label}
        leading-icon=${args.leadingIcon ? 'true' : 'false'}
        close=${args.close ? 'true' : 'false'}
        avatar=${args.avatar ? 'true' : 'false'}
        @chip-change=${(e: CustomEvent) => console.log('chip-change:', e.detail)}
        @chip-remove=${(e: CustomEvent) => console.log('chip-remove:', e.detail)}
      ></input-chips>
    </div>
  `,
};

/**
 * 2. Figma Board: Displays every size, Selected value, and state together matching the Figma board layout.
 */
export const FigmaBoard: Story = {
  render: () => {
    const states: Array<'Default' | 'Hover' | 'Focused' | 'Pressed' | 'Disabled'> = [
      'Default',
      'Hover',
      'Focused',
      'Pressed',
      'Disabled',
    ];
    const sizes: Array<'Default' | 'small'> = ['Default', 'small'];
    const selectedOptions = [false, true];

    return html`
      <div style="font-family: var(--cg-font-family-primary); display: flex; flex-direction: column; gap: var(--cg-space-800); padding: var(--cg-space-400);">
        ${sizes.map(
      (sz) => html`
            <div>
              <h3 style="margin: 0 0 var(--cg-space-300); font-size: var(--cg-font-size-400); font-weight: var(--cg-font-weight-medium); color: var(--cg-color-text-heading, #111827);">
                Size: ${sz}
              </h3>
              <table style="border-collapse: separate; border-spacing: var(--cg-space-300); text-align: left;">
                <thead>
                  <tr>
                    <th style="padding: var(--cg-space-100); font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium); min-width: 100px;">
                      State
                    </th>
                    ${selectedOptions.map(
        (sel) => html`
                        <th style="padding: var(--cg-space-100); font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium); min-width: 130px;">
                          Selected = ${sel.toString()}
                        </th>
                      `
      )}
                  </tr>
                </thead>
                <tbody>
                  ${states.map(
        (st) => html`
                      <tr>
                        <td style="padding: var(--cg-space-100); font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium); white-space: nowrap;">
                          ${st}
                        </td>
                        ${selectedOptions.map(
          (sel) => html`
                            <td style="padding: var(--cg-space-100); vertical-align: middle;">
                              <input-chips
                                size=${sz}
                                state=${st}
                                selected=${sel ? 'true' : 'false'}
                                label="Label"
                                close="true"
                              ></input-chips>
                            </td>
                          `
        )}
                      </tr>
                    `
      )}
                </tbody>
              </table>
            </div>
          `
    )}
      </div>
    `;
  },
};

