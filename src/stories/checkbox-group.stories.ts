import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/checkbox-group/checkbox-group';
import { icons, type IconName } from '../components/icon/icon';

const iconNames = Object.keys(icons) as IconName[];

export type CheckboxVariantType = 'Unselected' | 'Selected' | 'Intermediate';

function resolveSelected(type: CheckboxVariantType | string): 'Yes' | 'Intermediate' | 'No' {
  if (type === 'Selected' || type === 'Yes') return 'Yes';
  if (type === 'Intermediate' || type === 'Indeterminate') return 'Intermediate';
  return 'No';
}

interface CheckboxGroupArgs {
  checkbox1_type: CheckboxVariantType;
  checkbox1_label: string;
  checkbox1_icon: string;
  checkbox2_type: CheckboxVariantType;
  checkbox2_label: string;
  checkbox2_icon: string;
  checkbox3_type: CheckboxVariantType;
  checkbox3_label: string;
  checkbox3_icon: string;
  states: 'Default' | 'Hovered' | 'Focused' | 'Pressed' | 'Disabled';
  disabled: boolean;
}

const meta: Meta<CheckboxGroupArgs> = {
  title: 'CocoGrid/Checkbox Group',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Checkbox Group Component (\`<cg-checkbox-group>\`)

A fully functional, reusable Checkbox Group component for the CG UI Kit, matching Figma component "Checkbox Group" (Node \`6477:458\`).

### Figma Source of Truth
- **Component Set:** \`Checkbox Group\` (Node ID: \`6477:458\`)
- **Figma Variants:**
  - \`Selected=No\` (Node \`6650:61\`): Unselected checkbox + "Label" text
  - \`Selected=Yes\` (Node \`6650:66\`): Selected checkbox with check icon + "Label" text
  - \`Selected=Intermediate\` (Node \`6650:85\`): Indeterminate checkbox with minus icon + "Label" text

### Design Token Integration
- Layout Gap: \`var(--cg-space-100)\` (4px gap between checkbox and label)
- Label Typography:
  - Font Family: \`var(--cg-typography-label-lg-font-family)\` (Inter)
  - Font Size: \`var(--cg-typography-label-lg-font-size)\` (16px)
  - Font Weight: \`var(--cg-typography-label-lg-font-weight)\` (500 / Medium)
  - Line Height: \`var(--cg-typography-label-lg-line-height)\` (20px)
  - Letter Spacing: \`var(--cg-typography-label-lg-letter-spacing)\` (0px)
  - Color: \`var(--cg-color-text-strongest)\` (#1f2937)
- Border Color: \`var(--cg-color-brand-primary-subtle)\` (#c9c9dd)
- Disabled Color: \`var(--cg-color-disabled-fg)\` (#9ca3af)
- Checkbox Integration: Reuses \`<cg-checkbox>\` directly for the selection control.
        `,
      },
    },
  },
  argTypes: {
    checkbox1_type: {
      name: 'checkbox 1: type',
      control: { type: 'select' },
      options: ['Unselected', 'Selected', 'Intermediate'],
      description: 'Selection type for Checkbox 1 (Left)',
      table: { category: 'Checkbox 1 (Left)' },
    },
    checkbox1_label: {
      name: 'checkbox 1: label',
      control: { type: 'text' },
      description: 'Label text for Checkbox 1',
      table: { category: 'Checkbox 1 (Left)' },
    },
    checkbox1_icon: {
      name: 'checkbox 1: icon instance',
      control: { type: 'select' },
      options: ['(default)', ...iconNames],
      description: 'Icon instance to display on Checkbox 1 (Left)',
      table: { category: 'Checkbox 1 (Left)' },
    },
    checkbox2_type: {
      name: 'checkbox 2: type',
      control: { type: 'select' },
      options: ['Selected', 'Intermediate', 'Unselected'],
      description: 'Selection type for Checkbox 2 (Middle)',
      table: { category: 'Checkbox 2 (Middle)' },
    },
    checkbox2_label: {
      name: 'checkbox 2: label',
      control: { type: 'text' },
      description: 'Label text for Checkbox 2',
      table: { category: 'Checkbox 2 (Middle)' },
    },
    checkbox2_icon: {
      name: 'checkbox 2: icon instance',
      control: { type: 'select' },
      options: ['(default)', ...iconNames],
      description: 'Icon instance to display on Checkbox 2 (Middle)',
      table: { category: 'Checkbox 2 (Middle)' },
    },
    checkbox3_type: {
      name: 'checkbox 3: type',
      control: { type: 'select' },
      options: ['Intermediate', 'Selected', 'Unselected'],
      description: 'Selection type for Checkbox 3 (Right)',
      table: { category: 'Checkbox 3 (Right)' },
    },
    checkbox3_label: {
      name: 'checkbox 3: label',
      control: { type: 'text' },
      description: 'Label text for Checkbox 3',
      table: { category: 'Checkbox 3 (Right)' },
    },
    checkbox3_icon: {
      name: 'checkbox 3: icon instance',
      control: { type: 'select' },
      options: ['(default)', ...iconNames],
      description: 'Icon instance to display on Checkbox 3 (Right)',
      table: { category: 'Checkbox 3 (Right)' },
    },
    states: {
      name: 'states',
      control: { type: 'select' },
      options: ['Default', 'Hovered', 'Focused', 'Pressed', 'Disabled'],
      description: 'Figma interaction state to preview across all checkboxes',
      table: { category: 'Group Controls' },
    },
    disabled: {
      name: 'disabled',
      control: { type: 'boolean' },
      description: 'Disables all checkboxes and applies disabled styling',
      table: { category: 'Group Controls' },
    },
  },
  args: {
    checkbox1_type: 'Unselected',
    checkbox1_label: 'Label',
    checkbox1_icon: '(default)',
    checkbox2_type: 'Selected',
    checkbox2_label: 'Label',
    checkbox2_icon: '(default)',
    checkbox3_type: 'Intermediate',
    checkbox3_label: 'Label',
    checkbox3_icon: '(default)',
    states: 'Default',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<CheckboxGroupArgs>;

/**
 * 1. Playground: Exact Figma Component Set frame without naming on top.
 * Provides controls for each checkbox to change its type and label individually.
 * Clicking any checkbox in the canvas also cycles: Unselected -> Selected -> Intermediate -> Unselected.
 */
export const Playground: Story = {
  render: (args) => html`
    <div style="
      font-family: var(--cg-font-family-primary);
      display: inline-flex;
      padding: var(--cg-space-400);
      box-sizing: border-box;
    ">
      <!-- Dashed Figma Component Frame (Naming on top removed) -->
      <div style="
        display: inline-grid;
        grid-template-columns: repeat(3, 130px);
        border: 1.5px dashed var(--cg-color-brand-primary-subtle);
        border-radius: var(--cg-radius-md);
        background-color: var(--cg-color-bg-surface);
        box-sizing: border-box;
      ">
        <!-- Checkbox 1 (Left) -->
        <div style="
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--cg-space-400) var(--cg-space-200);
          min-height: 67px;
          box-sizing: border-box;
        ">
          <cg-checkbox-group
            .selected=${resolveSelected(args.checkbox1_type)}
            .label=${args.checkbox1_label}
            .states=${args.states}
            ?disabled=${args.disabled}
            icon-name=${args.checkbox1_icon === '(default)' ? '' : args.checkbox1_icon}
          ></cg-checkbox-group>
        </div>

        <!-- Checkbox 2 (Middle) -->
        <div style="
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--cg-space-400) var(--cg-space-200);
          min-height: 67px;
          border-left: 1.5px dashed var(--cg-color-brand-primary-subtle);
          border-right: 1.5px dashed var(--cg-color-brand-primary-subtle);
          box-sizing: border-box;
        ">
          <cg-checkbox-group
            .selected=${resolveSelected(args.checkbox2_type)}
            .label=${args.checkbox2_label}
            .states=${args.states}
            ?disabled=${args.disabled}
            icon-name=${args.checkbox2_icon === '(default)' ? '' : args.checkbox2_icon}
          ></cg-checkbox-group>
        </div>

        <!-- Checkbox 3 (Right) -->
        <div style="
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--cg-space-400) var(--cg-space-200);
          min-height: 67px;
          box-sizing: border-box;
        ">
          <cg-checkbox-group
            .selected=${resolveSelected(args.checkbox3_type)}
            .label=${args.checkbox3_label}
            .states=${args.states}
            ?disabled=${args.disabled}
            icon-name=${args.checkbox3_icon === '(default)' ? '' : args.checkbox3_icon}
          ></cg-checkbox-group>
        </div>
      </div>
    </div>
  `,
};

/**
 * 2. FigmaVariants: Inspectable Figma Component Set frames across both Enabled and Disabled states.
 */
export const FigmaVariants: Story = {
  render: () => html`
    <div style="
      font-family: var(--cg-font-family-primary);
      display: flex;
      flex-direction: column;
      gap: var(--cg-space-600);
      padding: var(--cg-space-400);
    ">
      <div>
        <h3 style="
          margin: 0 0 var(--cg-space-200) 0;
          font-size: var(--cg-font-size-500);
          color: var(--cg-color-text-strongest);
        ">
          Figma Node 6477:458 — Component Set
        </h3>
        <p style="
          margin: 0;
          font-size: var(--cg-font-size-200);
          color: var(--cg-color-text-subtle);
        ">
          The 3 primary variants defined in the Figma UI Kit: Selected=No, Selected=Yes, Selected=Intermediate.
        </p>
      </div>

      <!-- Enabled Component Set Frame -->
      <div style="display: flex; flex-direction: column;">
        <span style="
          font-size: var(--cg-font-size-200);
          font-weight: var(--cg-font-weight-semibold);
          color: var(--cg-color-text-subtle);
          text-transform: uppercase;
          margin-bottom: var(--cg-space-300);
        ">
          Enabled Component Set
        </span>
        <div style="
          display: grid;
          grid-template-columns: repeat(3, 130px);
          border: 1.5px dashed var(--cg-color-brand-primary-subtle);
          border-radius: var(--cg-radius-md);
          background-color: var(--cg-color-bg-surface);
          width: fit-content;
        ">
          <div style="display: flex; align-items: center; justify-content: center; padding: var(--cg-space-400) var(--cg-space-200); min-height: 67px;">
            <cg-checkbox-group selected="No" label="Label"></cg-checkbox-group>
          </div>
          <div style="display: flex; align-items: center; justify-content: center; padding: var(--cg-space-400) var(--cg-space-200); min-height: 67px; border-left: 1.5px dashed var(--cg-color-brand-primary-subtle); border-right: 1.5px dashed var(--cg-color-brand-primary-subtle);">
            <cg-checkbox-group selected="Yes" label="Label"></cg-checkbox-group>
          </div>
          <div style="display: flex; align-items: center; justify-content: center; padding: var(--cg-space-400) var(--cg-space-200); min-height: 67px;">
            <cg-checkbox-group selected="Intermediate" label="Label"></cg-checkbox-group>
          </div>
        </div>
      </div>

      <!-- Disabled Component Set Frame -->
      <div style="display: flex; flex-direction: column;">
        <span style="
          font-size: var(--cg-font-size-200);
          font-weight: var(--cg-font-weight-semibold);
          color: var(--cg-color-text-subtle);
          text-transform: uppercase;
          margin-bottom: var(--cg-space-300);
        ">
          Disabled Component Set
        </span>
        <div style="
          display: grid;
          grid-template-columns: repeat(3, 130px);
          border: 1.5px dashed var(--cg-color-brand-primary-subtle);
          border-radius: var(--cg-radius-md);
          background-color: var(--cg-color-bg-surface);
          width: fit-content;
        ">
          <div style="display: flex; align-items: center; justify-content: center; padding: var(--cg-space-400) var(--cg-space-200); min-height: 67px;">
            <cg-checkbox-group selected="No" label="Label" disabled></cg-checkbox-group>
          </div>
          <div style="display: flex; align-items: center; justify-content: center; padding: var(--cg-space-400) var(--cg-space-200); min-height: 67px; border-left: 1.5px dashed var(--cg-color-brand-primary-subtle); border-right: 1.5px dashed var(--cg-color-brand-primary-subtle);">
            <cg-checkbox-group selected="Yes" label="Label" disabled></cg-checkbox-group>
          </div>
          <div style="display: flex; align-items: center; justify-content: center; padding: var(--cg-space-400) var(--cg-space-200); min-height: 67px;">
            <cg-checkbox-group selected="Intermediate" label="Label" disabled></cg-checkbox-group>
          </div>
        </div>
      </div>
    </div>
  `,
};

/**
 * 3. SingleItem: Interactive single Checkbox Group instance with isolated controls.
 */
export const SingleItem: Story = {
  render: (args) => html`
    <div style="
      font-family: var(--cg-font-family-primary);
      display: flex;
      flex-direction: column;
      gap: var(--cg-space-400);
      max-width: 500px;
      padding: var(--cg-space-400);
    ">
      <div style="
        display: flex;
        align-items: center;
        gap: var(--cg-space-400);
        padding: var(--cg-space-400);
        background-color: var(--cg-color-bg-surface);
        border: 1px solid var(--cg-color-border);
        border-radius: var(--cg-radius-md);
        min-height: 80px;
      ">
        <cg-checkbox-group
          .selected=${resolveSelected(args.checkbox2_type)}
          .label=${args.checkbox2_label}
          .states=${args.states}
          ?disabled=${args.disabled}
          icon-name=${args.checkbox2_icon === '(default)' ? '' : args.checkbox2_icon}
          @change=${(e: CustomEvent) => {
            const statusEl = document.getElementById('single-item-status');
            if (statusEl) {
              statusEl.textContent =
                'Selected: ' + e.detail.selected + ' | Checked: ' + e.detail.checked + ' | Type: ' + e.detail.type;
            }
          }}
        ></cg-checkbox-group>
      </div>

      <div style="
        font-size: var(--cg-font-size-200);
        color: var(--cg-color-text-subtle);
        background-color: var(--cg-color-bg-surface-subtle);
        padding: var(--cg-space-200) var(--cg-space-300);
        border-radius: var(--cg-radius-sm);
        display: flex;
        justify-content: space-between;
      ">
        <span id="single-item-status">
          Selected: ${args.checkbox2_type} | Disabled: ${args.disabled}
        </span>
        <span style="font-style: italic;">Click item or press Space when focused</span>
      </div>
    </div>
  `,
};

/**
 * 4. MultiCheckboxGroup: Multiple checkboxes in vertical and horizontal orientations.
 */
export const MultiCheckboxGroup: Story = {
  render: () => html`
    <div style="
      font-family: var(--cg-font-family-primary);
      display: flex;
      flex-direction: column;
      gap: var(--cg-space-600);
      max-width: 600px;
      padding: var(--cg-space-300);
    ">
      <!-- Vertical Group -->
      <div style="
        background-color: var(--cg-color-bg-surface);
        border: 1px solid var(--cg-color-border);
        border-radius: var(--cg-radius-md);
        padding: var(--cg-space-400);
      ">
        <h4 style="
          margin: 0 0 var(--cg-space-300) 0;
          font-size: var(--cg-font-size-300);
          color: var(--cg-color-text-strongest);
        ">
          Vertical Layout Group
        </h4>
        <cg-checkbox-group orientation="vertical">
          <cg-checkbox-group selected="Yes" label="Option 1: Push Notifications" name="notifications" value="push"></cg-checkbox-group>
          <cg-checkbox-group selected="Yes" label="Option 2: Email Digest" name="notifications" value="email"></cg-checkbox-group>
          <cg-checkbox-group selected="No" label="Option 3: SMS Alerts" name="notifications" value="sms"></cg-checkbox-group>
          <cg-checkbox-group selected="No" label="Option 4: In-app Banners (Disabled)" name="notifications" value="banners" disabled></cg-checkbox-group>
        </cg-checkbox-group>
      </div>

      <!-- Horizontal Group -->
      <div style="
        background-color: var(--cg-color-bg-surface);
        border: 1px solid var(--cg-color-border);
        border-radius: var(--cg-radius-md);
        padding: var(--cg-space-400);
      ">
        <h4 style="
          margin: 0 0 var(--cg-space-300) 0;
          font-size: var(--cg-font-size-300);
          color: var(--cg-color-text-strongest);
        ">
          Horizontal Layout Group
        </h4>
        <cg-checkbox-group orientation="horizontal">
          <cg-checkbox-group selected="Yes" label="Daily" name="frequency" value="daily"></cg-checkbox-group>
          <cg-checkbox-group selected="No" label="Weekly" name="frequency" value="weekly"></cg-checkbox-group>
          <cg-checkbox-group selected="No" label="Monthly" name="frequency" value="monthly"></cg-checkbox-group>
        </cg-checkbox-group>
      </div>
    </div>
  `,
};

/**
 * 5. InteractiveParentChild: Parent "Select All" with Intermediate/Indeterminate coordination.
 */
export const InteractiveParentChild: Story = {
  render: () => {
    const updateParentState = () => {
      const parent = document.getElementById('parent-checkbox') as any;
      const child1 = document.getElementById('child-1') as any;
      const child2 = document.getElementById('child-2') as any;
      const child3 = document.getElementById('child-3') as any;

      if (!parent || !child1 || !child2 || !child3) return;

      const children = [child1, child2, child3];
      const checkedCount = children.filter((c) => c.selected === 'Yes').length;

      if (checkedCount === children.length) {
        parent.selected = 'Yes';
      } else if (checkedCount === 0) {
        parent.selected = 'No';
      } else {
        parent.selected = 'Intermediate';
      }
    };

    const handleParentChange = (e: CustomEvent) => {
      const parent = e.currentTarget as any;
      const child1 = document.getElementById('child-1') as any;
      const child2 = document.getElementById('child-2') as any;
      const child3 = document.getElementById('child-3') as any;

      if (!child1 || !child2 || !child3) return;

      const newTarget = parent.selected === 'Yes' ? 'Yes' : 'No';
      child1.selected = newTarget;
      child2.selected = newTarget;
      child3.selected = newTarget;
    };

    return html`
      <div style="
        font-family: var(--cg-font-family-primary);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-400);
        max-width: 500px;
        padding: var(--cg-space-300);
      ">
        <div style="
          background-color: var(--cg-color-bg-surface);
          border: 1px solid var(--cg-color-border);
          border-radius: var(--cg-radius-md);
          padding: var(--cg-space-400);
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300);
        ">
          <!-- Parent Controller -->
          <cg-checkbox-group
            id="parent-checkbox"
            selected="Intermediate"
            label="Select All Items"
            @change=${handleParentChange}
          ></cg-checkbox-group>

          <div style="
            height: 1px;
            background-color: var(--cg-color-border);
            margin: var(--cg-space-100) 0;
          "></div>

          <!-- Nested Children -->
          <div style="
            display: flex;
            flex-direction: column;
            gap: var(--cg-space-200);
            padding-left: var(--cg-space-600);
          ">
            <cg-checkbox-group
              id="child-1"
              selected="Yes"
              label="Item 1 (Analytics Dashboard)"
              @change=${updateParentState}
            ></cg-checkbox-group>
            <cg-checkbox-group
              id="child-2"
              selected="No"
              label="Item 2 (User Management)"
              @change=${updateParentState}
            ></cg-checkbox-group>
            <cg-checkbox-group
              id="child-3"
              selected="Yes"
              label="Item 3 (Cloud Storage Integration)"
              @change=${updateParentState}
            ></cg-checkbox-group>
          </div>
        </div>

        <p style="
          font-size: var(--cg-font-size-200);
          color: var(--cg-color-text-subtle);
          margin: 0;
        ">
          Clicking child items transitions the parent between <strong>No</strong>, <strong>Intermediate</strong>, and <strong>Yes</strong> states. Clicking the parent toggles all children.
        </p>
      </div>
    `;
  },
};
