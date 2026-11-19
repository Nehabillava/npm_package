import { html, nothing } from "lit";
import type { Meta, StoryObj } from "@storybook/web-components";

import type {
  SegmentPosition,
  SegmentSize
} from "../components/button/segmented-control";

import "../components/button/segmented-control";
import { icons, type IconName } from "../components/icon/icon";

const iconNames = Object.keys(icons) as IconName[];

// ============================================================================
// Segmented Control Group Stories
// ============================================================================

interface SegmentedControlGroupArgs {
  size: SegmentSize;
  disabled: boolean;
  fullWidth: boolean;
  leadingIcon: boolean;
  leadingIconName: IconName;
  trailingIcon: boolean;
  trailingIconName: IconName;
}

const meta: Meta<SegmentedControlGroupArgs> = {
  title: "CocoGrid/Button/SegmentedControl",
  tags: ["autodocs"],

  render: (args) => html`
    <cg-segmented-control
      size=${args.size}
      ?disabled=${args.disabled}
      ?full-width=${args.fullWidth}
    >
      <cg-segmented-control-item value="day" selected>
        ${args.leadingIcon
      ? html`<cg-icon slot="leading-icon" name=${args.leadingIconName}></cg-icon>`
      : nothing}
        Day
        ${args.trailingIcon
      ? html`<cg-icon slot="trailing-icon" name=${args.trailingIconName}></cg-icon>`
      : nothing}
      </cg-segmented-control-item>

      <cg-segmented-control-item value="week">
        ${args.leadingIcon
      ? html`<cg-icon slot="leading-icon" name=${args.leadingIconName}></cg-icon>`
      : nothing}
        Week
        ${args.trailingIcon
      ? html`<cg-icon slot="trailing-icon" name=${args.trailingIconName}></cg-icon>`
      : nothing}
      </cg-segmented-control-item>

      <cg-segmented-control-item value="month">
        ${args.leadingIcon
      ? html`<cg-icon slot="leading-icon" name=${args.leadingIconName}></cg-icon>`
      : nothing}
        Month
        ${args.trailingIcon
      ? html`<cg-icon slot="trailing-icon" name=${args.trailingIconName}></cg-icon>`
      : nothing}
      </cg-segmented-control-item>
    </cg-segmented-control>
  `,

  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md"],
      description: "Size variant: sm (sm typography/padding) or md (lg typography/padding)"
    },

    disabled: {
      control: "boolean",
      description: "Whether the segmented control is disabled"
    },

    fullWidth: {
      control: "boolean",
      description: "Whether the segmented control stretches to fill full width"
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
    size: "md",
    disabled: false,
    fullWidth: false,
    leadingIcon: false,
    leadingIconName: "arrow-left",
    trailingIcon: false,
    trailingIconName: "arrow-right"
  }
};

export default meta;

type Story = StoryObj<SegmentedControlGroupArgs>;

// ---------- Group Stories ----------

export const Default: Story = {
  args: {}
};

export const Small: Story = {
  args: {
    size: "sm"
  }
};

export const Medium: Story = {
  args: {
    size: "md"
  }
};

export const WithIcons: Story = {
  args: {
    leadingIcon: true,
    leadingIconName: "arrow-left",
    trailingIcon: true,
    trailingIconName: "arrow-right"
  }
};

export const FullWidth: Story = {
  args: {
    fullWidth: true
  }
};

export const Disabled: Story = {
  args: {
    disabled: true
  }
};

// ============================================================================
// Single Segment Item Playground (Figma Node 8066:9516)
// ============================================================================

interface ItemStoryArgs {
  label: string;
  selected: boolean;
  position: SegmentPosition;
  size: SegmentSize;
  disabled: boolean;
  state: "default" | "hover" | "pressed" | "focus" | "disabled";
  leadingIcon: boolean;
  leadingIconName: IconName;
  trailingIcon: boolean;
  trailingIconName: IconName;
}

export const SegmentItemPlayground: StoryObj<ItemStoryArgs> = {
  render: (args) => html`
    <cg-segmented-control-item
      position=${args.position}
      size=${args.size}
      data-state=${args.state}
      ?selected=${args.selected}
      ?disabled=${args.disabled || args.state === "disabled"}
    >
      ${args.leadingIcon
      ? html`<cg-icon slot="leading-icon" name=${args.leadingIconName}></cg-icon>`
      : nothing}
      ${args.label}
      ${args.trailingIcon
      ? html`<cg-icon slot="trailing-icon" name=${args.trailingIconName}></cg-icon>`
      : nothing}
    </cg-segmented-control-item>
  `,

  argTypes: {
    label: { control: "text" },
    selected: { control: "boolean" },
    position: {
      control: "select",
      options: ["start", "middle", "end", "single"]
    },
    size: {
      control: "select",
      options: ["sm", "md"]
    },
    state: {
      control: "select",
      options: ["default", "hover", "pressed", "focus", "disabled"]
    },
    disabled: { control: "boolean" },
    leadingIcon: { control: "boolean" },
    leadingIconName: {
      control: { type: "select" },
      options: iconNames
    },
    trailingIcon: { control: "boolean" },
    trailingIconName: {
      control: { type: "select" },
      options: iconNames
    }
  },

  args: {
    label: "Button",
    selected: true,
    position: "start",
    size: "md",
    state: "default",
    disabled: false,
    leadingIcon: true,
    leadingIconName: "arrow-left",
    trailingIcon: true,
    trailingIconName: "arrow-right"
  }
};
