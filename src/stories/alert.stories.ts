import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/alert/alert';
import { icons, type IconName } from '../components/icon/icon';

const iconNames = Object.keys(icons) as IconName[];

interface AlertStoryArgs {
  type: 'Default' | 'Success' | 'Warning' | 'Error';
  title: string;
  description: string;
  showDescription: boolean;
  showLeadingIcon: boolean;
  leadingIcon: string;
  showPrimaryButton: boolean;
  showSecondaryButton: boolean;
  showClose: boolean;
}

const meta: Meta<AlertStoryArgs> = {
  title: 'Components/Alert',
  component: 'alert-box',
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['Default', 'Success', 'Warning', 'Error'],
      description: 'Alert type variant matching Figma',
    },
    title: {
      control: { type: 'text' },
      description: 'Alert heading title',
    },
    description: {
      control: { type: 'text' },
      description: 'Alert body description',
    },
    showDescription: {
      control: { type: 'boolean' },
      description: 'Toggles description display',
    },
    showLeadingIcon: {
      control: { type: 'boolean' },
      description: 'Toggles leading icon display',
    },
    leadingIcon: {
      control: { type: 'select' },
      options: iconNames,
      description: 'Leading icon name from icon component',
      if: { arg: 'showLeadingIcon', eq: true },
    },
    showPrimaryButton: {
      control: { type: 'boolean' },
      description: 'Toggles primary action button',
    },
    showSecondaryButton: {
      control: { type: 'boolean' },
      description: 'Toggles secondary action button',
    },
    showClose: {
      control: { type: 'boolean' },
      description: 'Toggles dismiss close button',
    },
  },
  args: {
    type: 'Default',
    title: 'Item added successfully',
    description: 'This is an alert with icon, title and description.',
    showDescription: true,
    showLeadingIcon: true,
    leadingIcon: 'check-square',
    showPrimaryButton: true,
    showSecondaryButton: true,
    showClose: true,
  },
};

export default meta;
type Story = StoryObj<AlertStoryArgs>;

/**
 * 1. Playground: Interactive <alert-box> with controls for every Figma property.
 */
export const Playground: Story = {
  render: (args) => html`
    <div style="width: 100%; padding: var(--cg-space-400); box-sizing: border-box;">
      <alert-box
        type=${args.type}
        title=${args.title}
        description=${args.description}
        leading-icon=${args.leadingIcon}
        show-description=${args.showDescription ? 'true' : 'false'}
        show-leading-icon=${args.showLeadingIcon ? 'true' : 'false'}
        show-primary-button=${args.showPrimaryButton ? 'true' : 'false'}
        show-secondary-button=${args.showSecondaryButton ? 'true' : 'false'}
        show-close=${args.showClose ? 'true' : 'false'}
      ></alert-box>
    </div>
  `,
};

/**
 * 2. AllTypes: Demonstrates all 4 Alert types (Default, Success, Warning, Error) together matching Figma.
 */
export const AllTypes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--cg-space-400); width: 100%; padding: var(--cg-space-400); box-sizing: border-box;">
      <div>
        <span style="display: inline-block; margin-bottom: var(--cg-space-150); font-family: var(--cg-typography-label-md-font-family); font-size: var(--cg-typography-label-md-font-size); color: var(--cg-color-text-subtle);">
          Default (Neutral)
        </span>
        <alert-box
          type="Default"
          title="Item added successfully"
          description="This is an alert with icon, title and description."
        ></alert-box>
      </div>

      <div>
        <span style="display: inline-block; margin-bottom: var(--cg-space-150); font-family: var(--cg-typography-label-md-font-family); font-size: var(--cg-typography-label-md-font-size); color: var(--cg-color-text-subtle);">
          Success
        </span>
        <alert-box
          type="Success"
          title="Changes saved successfully"
          description="Your changes have been saved successfully."
        ></alert-box>
      </div>

      <div>
        <span style="display: inline-block; margin-bottom: var(--cg-space-150); font-family: var(--cg-typography-label-md-font-family); font-size: var(--cg-typography-label-md-font-size); color: var(--cg-color-text-subtle);">
          Warning
        </span>
        <alert-box
          type="Warning"
          title="Attention required"
          description="Please review the information before continuing."
        ></alert-box>
      </div>

      <div>
        <span style="display: inline-block; margin-bottom: var(--cg-space-150); font-family: var(--cg-typography-label-md-font-family); font-size: var(--cg-typography-label-md-font-size); color: var(--cg-color-text-subtle);">
          Error
        </span>
        <alert-box
          type="Error"
          title="Something went wrong"
          description="An unexpected error occurred. Please try again."
        ></alert-box>
      </div>
    </div>
  `,
};

export const Default: Story = {
  args: {
    type: 'Default',
    title: 'Item added successfully',
    description: 'This is an alert with icon, title and description.',
  },
};

export const Success: Story = {
  args: {
    type: 'Success',
    title: 'Changes saved successfully',
    description: 'Your changes have been saved successfully.',
  },
};

export const Warning: Story = {
  args: {
    type: 'Warning',
    title: 'Attention required',
    description: 'Please review the information before continuing.',
  },
};

export const Error: Story = {
  args: {
    type: 'Error',
    title: 'Something went wrong',
    description: 'An unexpected error occurred. Please try again.',
  },
};

export const WithoutDescription: Story = {
  args: {
    type: 'Success',
    title: 'Item added successfully',
    showDescription: false,
  },
};

export const WithoutIcon: Story = {
  args: {
    type: 'Default',
    title: 'Notification',
    description: 'This alert does not display a leading icon.',
    showLeadingIcon: false,
  },
};

export const WithoutButtons: Story = {
  args: {
    type: 'Warning',
    title: 'Important notification',
    description: 'This alert does not contain action buttons.',
    showPrimaryButton: false,
    showSecondaryButton: false,
  },
};

export const WithoutClose: Story = {
  args: {
    type: 'Error',
    title: 'Action failed',
    description: 'This alert cannot be dismissed using a close button.',
    showClose: false,
  },
};

export const Minimal: Story = {
  args: {
    type: 'Default',
    title: 'Simple notification',
    showDescription: false,
    showLeadingIcon: false,
    showPrimaryButton: false,
    showSecondaryButton: false,
    showClose: false,
  },
};
