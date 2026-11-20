import type { Meta, StoryObj } from "@storybook/web-components";
import { Alert, type AlertProps } from "../components/alert/alert";

const meta: Meta<AlertProps> = {
  title: "CocoGrid/Alert",
  tags: ["autodocs"],

  render: (args: AlertProps) => {
    const container = document.createElement("div");

    container.style.width = "100%";
    container.style.padding = "var(--cg-space-400, 16px)";
    container.style.boxSizing = "border-box";

    container.appendChild(Alert(args));

    return container;
  },

  argTypes: {
    type: {
      control: "select",
      options: ["Default", "Success", "Warning", "Error"],
    },

    title: {
      control: "text",
    },

    description: {
      control: "text",
    },

    showDescription: {
      control: "boolean",
    },

    showLeadingIcon: {
      control: "boolean",
    },

    showPrimaryButton: {
      control: "boolean",
    },

    showSecondaryButton: {
      control: "boolean",
    },

    showClose: {
      control: "boolean",
    },

    className: {
      control: "text",
    },

    leadingIcon: {
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<AlertProps>;

export const Default: Story = {
  args: {
    type: "Default",
    title: "Item added successfully",
    description: "This is an alert with icon, title and description.",
    showDescription: true,
    showLeadingIcon: true,
    showPrimaryButton: true,
    showSecondaryButton: true,
    showClose: true,
  },
};

export const Success: Story = {
  args: {
    type: "Success",
    title: "Changes saved successfully",
    description: "Your changes have been saved successfully.",
  },
};

export const Warning: Story = {
  args: {
    type: "Warning",
    title: "Attention required",
    description: "Please review the information before continuing.",
  },
};

export const Error: Story = {
  args: {
    type: "Error",
    title: "Something went wrong",
    description: "An unexpected error occurred. Please try again.",
  },
};

export const WithoutDescription: Story = {
  args: {
    type: "Success",
    title: "Item added successfully",
    showDescription: false,
  },
};

export const WithoutIcon: Story = {
  args: {
    type: "Default",
    title: "Notification",
    description: "This alert does not display a leading icon.",
    showLeadingIcon: false,
  },
};

export const WithoutButtons: Story = {
  args: {
    type: "Warning",
    title: "Important notification",
    description: "This alert does not contain action buttons.",
    showPrimaryButton: false,
    showSecondaryButton: false,
  },
};

export const WithoutClose: Story = {
  args: {
    type: "Error",
    title: "Action failed",
    description: "This alert cannot be dismissed using a close button.",
    showClose: false,
  },
};

export const Minimal: Story = {
  args: {
    type: "Default",
    title: "Simple notification",
    showDescription: false,
    showLeadingIcon: false,
    showPrimaryButton: false,
    showSecondaryButton: false,
    showClose: false,
  },
};
