import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/breadcrumb/breadcrumb';
import { icons, type IconName } from '../components/icon/icon';

const iconNames = Object.keys(icons) as IconName[];

interface BreadcrumbArgs {
  type: 'Default' | 'Overflow' | 'last item';
  state: 'Default' | 'Hover' | 'Focused' | 'Pressed' | 'Disabled';
  separatorIcon: string;
  leadingIcon: string;
  breadcrumb: string;
  icon: boolean;
  label: boolean;
  groupType: 'With icon' | 'Without icon' | 'With slash';
}

const meta: Meta<BreadcrumbArgs> = {
  title: 'CocoGrid/Breadcrumb',
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['Default', 'Overflow', 'last item'],
      description: 'Breadcrumb item type',
    },
    state: {
      control: { type: 'select' },
      options: ['Default', 'Hover', 'Focused', 'Pressed', 'Disabled'],
      description: 'Breadcrumb item state',
    },
    separatorIcon: {
      control: { type: 'select' },
      options: iconNames,
      description: 'Separator icon (instance swap)',
    },
    leadingIcon: {
      control: { type: 'select' },
      options: iconNames,
      description: 'Leading icon (instance swap)',
      if: { arg: 'icon', eq: true },
    },
    breadcrumb: {
      control: { type: 'text' },
      description: 'Breadcrumb text label',
    },
    icon: {
      control: { type: 'boolean' },
      description: 'Shows the leading icon',
    },
    label: {
      control: { type: 'boolean' },
      description: 'Shows the text label',
    },
    groupType: {
      control: { type: 'select' },
      options: ['With icon', 'Without icon', 'With slash'],
      description: 'Breadcrumb Group variant',
    },
  },
  args: {
    type: 'Default',
    state: 'Default',
    separatorIcon: 'chevron-right',
    leadingIcon: 'home',
    breadcrumb: 'Label',
    icon: true,
    label: true,
    groupType: 'With icon',
  },
};

export default meta;
type Story = StoryObj<BreadcrumbArgs>;

/**
 * 1. Playground: Interactive item and group with controls for every Figma property.
 */
export const Playground: Story = {
  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: var(--cg-space-400);">
      <div>
        <h4 style="margin: var(--cg-space-0) 0 var(--cg-space-150); font-family: var(--cg-font-family-primary); font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">Individual Item (Breadcrumb items):</h4>
        <breadcrumb-item
          type=${args.type}
          state=${args.state}
          separator-icon=${args.separatorIcon}
          leading-icon=${args.leadingIcon}
          breadcrumb=${args.breadcrumb}
          icon=${args.icon ? 'true' : 'false'}
          label=${args.label ? 'true' : 'false'}
        ></breadcrumb-item>
      </div>

      <div>
        <h4 style="margin: var(--cg-space-0) 0 var(--cg-space-150); font-family: var(--cg-font-family-primary); font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">Breadcrumb Group:</h4>
        <breadcrumb-group type=${args.groupType}></breadcrumb-group>
      </div>
    </div>
  `,
};

/**
 * 2. ItemMatrix: Full 3 rows x 5 columns grid with row and column labels matching Figma.
 */
export const ItemMatrix: Story = {
  render: () => {
    const states: Array<'Default' | 'Hover' | 'Focused' | 'Pressed' | 'Disabled'> = [
      'Default',
      'Hover',
      'Focused',
      'Pressed',
      'Disabled',
    ];
    const types: Array<'Default' | 'Overflow' | 'last item'> = [
      'Default',
      'Overflow',
      'last item',
    ];

    return html`
      <div style="font-family: var(--cg-font-family-primary); display: inline-block;">
        <table style="border-collapse: separate; border-spacing: var(--cg-space-300); text-align: left;">
          <thead>
            <tr>
              <th style="padding: var(--cg-space-100); font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium);"></th>
              ${states.map(
      (st) => html`
                  <th style="padding: var(--cg-space-100); font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium);">
                    ${st}
                  </th>
                `
    )}
            </tr>
          </thead>
          <tbody>
            ${types.map(
      (tp) => html`
                <tr>
                  <td style="padding: var(--cg-space-100); font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium); white-space: nowrap;">
                    ${tp}
                  </td>
                  ${states.map(
        (st) => html`
                      <td style="padding: var(--cg-space-100); vertical-align: middle;">
                        <breadcrumb-item
                          type=${tp}
                          state=${st}
                          breadcrumb="Label"
                          leading-icon="home"
                          separator-icon="chevron-right"
                          icon="true"
                          label="true"
                        ></breadcrumb-item>
                      </td>
                    `
      )}
                </tr>
              `
    )}
          </tbody>
        </table>
      </div>
    `;
  },
};

/**
 * 3. GroupVariants: Shows With icon, Without icon, and With slash together with row labels.
 */
export const GroupVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--cg-space-400); font-family: var(--cg-font-family-primary);">
      <div style="display: flex; flex-direction: column; gap: var(--cg-space-100);">
        <span style="font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium);">
          With icon
        </span>
        <breadcrumb-group type="With icon"></breadcrumb-group>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--cg-space-100);">
        <span style="font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium);">
          Without icon
        </span>
        <breadcrumb-group type="Without icon"></breadcrumb-group>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--cg-space-100);">
        <span style="font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle); font-weight: var(--cg-font-weight-medium);">
          With slash
        </span>
        <breadcrumb-group type="With slash"></breadcrumb-group>
      </div>
    </div>
  `,
};
