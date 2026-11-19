import { html, nothing } from "lit";
import type { Meta, StoryObj } from "@storybook/web-components";

import type {
  ButtonVariant,
  ButtonSize,
  ButtonType
} from "../components/button/button";

import "../components/button/button";
import { icons, type IconName } from "../components/icon/icon";

const iconNames = Object.keys(icons) as IconName[];

// ---------- Story Args ----------

interface ButtonStoryArgs {
  label: string;
  variant: ButtonVariant;
  size: ButtonSize;
  type: ButtonType;
  state: "default" | "hover" | "pressed" | "focused" | "disabled";
  disabled: boolean;
  iconOnly: boolean;
  fullWidth: boolean;
  ariaLabel: string;
  leadingIcon: boolean;
  leadingIconName: IconName;
  trailingIcon: boolean;
  trailingIconName: IconName;
}

// ---------- Storybook Configuration ----------

const meta: Meta<ButtonStoryArgs> = {
  title: "CocoGrid/Button",
  tags: ["autodocs"],

  render: (args) => html`
    <cg-button
      variant=${args.variant}
      size=${args.size}
      type=${args.type}
      data-state=${args.state}
      ?disabled=${args.disabled || args.state === "disabled"}
      ?icon-only=${args.iconOnly}
      ?full-width=${args.fullWidth}
      aria-label=${args.iconOnly ? args.ariaLabel : nothing}
    >
      ${args.leadingIcon
      ? html`<cg-icon slot="leading-icon" name=${args.leadingIconName || "plus"}></cg-icon>`
      : nothing}

      ${args.iconOnly ? nothing : args.label}

      ${args.trailingIcon
      ? html`<cg-icon slot="trailing-icon" name=${args.trailingIconName || "arrow-right"}></cg-icon>`
      : nothing}
    </cg-button>
  `,

  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "neutral", "ghost", "link"]
    },

    size: {
      control: "select",
      options: ["sm", "md", "lg"]
    },

    state: {
      control: "select",
      options: ["default", "hover", "pressed", "focused", "disabled"]
    },

    type: {
      control: "select",
      options: ["button", "submit", "reset"]
    },

    disabled: {
      control: "boolean"
    },

    iconOnly: {
      control: "boolean"
    },

    fullWidth: {
      control: "boolean",
      description: "Whether the button stretches to 100% of its container"
    },

    label: {
      control: "text"
    },

    leadingIcon: {
      control: "boolean",
      description: "Toggle leading icon visibility"
    },

    leadingIconName: {
      control: { type: "select" },
      options: iconNames,
      description: "Icon name for leading icon"
    },

    trailingIcon: {
      control: "boolean",
      description: "Toggle trailing icon visibility"
    },

    trailingIconName: {
      control: { type: "select" },
      options: iconNames,
      description: "Icon name for trailing icon"
    }
  },

  args: {
    label: "Button",
    variant: "primary",
    size: "md",
    type: "button",
    state: "default",
    disabled: false,
    iconOnly: false,
    fullWidth: false,
    leadingIcon: false,
    leadingIconName: "plus",
    trailingIcon: false,
    trailingIconName: "arrow-right",
    ariaLabel: "Add item"
  }
};

export default meta;

type Story = StoryObj<ButtonStoryArgs>;

// ---------- Variant Stories ----------

export const Primary: Story = {
  args: { variant: "primary" }
};

export const Secondary: Story = {
  args: { variant: "secondary" }
};

export const Neutral: Story = {
  args: { variant: "neutral" }
};

export const Ghost: Story = {
  args: { variant: "ghost" }
};

export const Link: Story = {
  args: { variant: "link" }
};

// ---------- Size Stories ----------

export const Small: Story = {
  args: { size: "sm" }
};

export const Medium: Story = {
  args: { size: "md" }
};

export const Large: Story = {
  args: { size: "lg" }
};

// ---------- State Stories ----------

export const Disabled: Story = {
  args: {
    disabled: true,
    state: "disabled"
  }
};

export const State: Story = {
  args: {
    state: "default"
  }
};

// ---------- Icon Stories ----------

export const IconOnly: Story = {
  args: {
    iconOnly: true,
    leadingIcon: true,
    leadingIconName: "plus",
    ariaLabel: "Add item",
    label: ""
  }
};

export const LeadingIcon: Story = {
  args: {
    leadingIcon: true,
    leadingIconName: "plus",
    label: "Add item"
  }
};

export const TrailingIcon: Story = {
  args: {
    trailingIcon: true,
    trailingIconName: "arrow-right",
    label: "Continue"
  }
};

export const LeadingAndTrailingIcons: Story = {
  args: {
    leadingIcon: true,
    leadingIconName: "plus",
    trailingIcon: true,
    trailingIconName: "arrow-right",
    label: "Continue"
  }
};

// ---------- Full Width Stories (Figma node 6327:498) ----------

export const FullWidth: Story = {
  args: {
    fullWidth: true,
    label: "Full Width Button"
  }
};

export const FullWidthWithIcons: Story = {
  args: {
    fullWidth: true,
    leadingIcon: true,
    leadingIconName: "arrow-left",
    trailingIcon: true,
    trailingIconName: "arrow-right",
    label: "Button"
  }
};

