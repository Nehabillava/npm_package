import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/checkbox/checkbox';
import { icons, type IconName } from '../components/icon/icon';

const iconNames = Object.keys(icons) as IconName[];

interface CheckboxArgs {
  type: 'Selected' | 'Intermediate' | 'Unselected';
  states: 'Default' | 'Hovered' | 'Focused' | 'Pressed' | 'Disabled';
  disabled: boolean;
  label: string;
  name: string;
  value: string;
  iconInstance: string;
}

const meta: Meta<CheckboxArgs> = {
  title: 'CocoGrid/Checkbox',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Checkbox Component (\`<cg-checkbox>\`)

A fully functional, reusable Checkbox component for the CG UI Kit, matching Figma component "Checkboxes" (Node \`6469:392\`).

### Figma Source of Truth
- **Component Set:** \`Checkboxes\` (Node ID: \`6469:392\`)
- **Types (Selection):**
  - \`Selected\` (18px box with 16px tick/check icon and navy brand background)
  - \`Intermediate\` (18px box with 16px minus icon and navy brand background)
  - \`Unselected\` (18px box with 1px border and transparent surface)
- **Interaction States:**
  - \`Default\` (Normal enabled appearance)
  - \`Hovered\` (State layer halo with subtle tint)
  - \`Focused\` (High-contrast focus halo: \`#0059e7\` for Selected/Intermediate, \`#d1d5db\` for Unselected)
  - \`Pressed\` (Active pressed halo with dimmed container)
  - \`Disabled\` (Muted disabled palette, non-interactive)

### Design Token Integration
- Brand Primary: \`var(--cg-color-brand-primary)\`
- Brand Secondary / Focus: \`var(--cg-color-brand-secondary)\`
- Brand On Primary: \`var(--cg-color-brand-on-primary)\`
- Primary 600 (Hover): \`var(--cg-palette-primary-600)\`
- Primary 400 (Pressed): \`var(--cg-palette-primary-400)\`
- Border Strong: \`var(--cg-color-border-strong)\`
- Neutral 600 (Pressed border): \`var(--cg-palette-neutral-600)\`
- Neutral 300 (Unselected focus halo): \`var(--cg-palette-neutral-300)\`
- Disabled Background: \`var(--cg-color-disabled-bg)\`
- Disabled Foreground: \`var(--cg-color-disabled-fg)\`
- Icon On Fill: \`var(--cg-color-icon-on-fill)\`
- Surface Background: \`var(--cg-color-bg-surface)\`
- Surface Subtle: \`var(--cg-color-bg-surface-subtle)\`
- Radius XS (2px): \`var(--cg-radius-xs)\`
- Border Width Thin (1px): \`var(--cg-border-width-thin)\`
        `,
      },
    },
  },
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['Selected', 'Intermediate', 'Unselected'],
      description: 'The core checkbox selection type (Selected / Intermediate / Unselected)',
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
      description: 'Optional accessible label text beside the checkbox',
    },
    name: {
      control: { type: 'text' },
      description: 'Name submitted with form data',
    },
    value: {
      control: { type: 'text' },
      description: 'Value submitted with form or change event',
    },
    iconInstance: {
      name: 'icon instance',
      control: { type: 'select' },
      options: ['(default)', ...iconNames],
      description: 'Icon instance to display (swaps icon from the centralized icon registry)',
      if: { arg: 'type', neq: 'Unselected' },
    },
  },
  args: {
    type: 'Selected',
    states: 'Default',
    disabled: false,
    label: 'Remember my preferences',
    name: 'playground-checkbox',
    value: 'remember',
    iconInstance: '(default)',
  },
};

export default meta;
type Story = StoryObj<CheckboxArgs>;

/**
 * 1. Playground: Interactive single Checkbox with live Storybook controls.
 */
export const Playground: Story = {
  render: (args) => html`
    <div style="
      font-family: var(--cg-font-family-primary);
      display: flex;
      flex-direction: column;
      gap: var(--cg-space-400);
      max-width: 500px;
      padding: var(--cg-space-300);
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
        <cg-checkbox
          .type=${args.type}
          .states=${args.states}
          ?disabled=${args.disabled}
          .name=${args.name}
          .value=${args.value}
          .label=${args.label}
          .iconName=${args.iconInstance && args.iconInstance !== '(default)' ? args.iconInstance : ''}
          @checkbox-change=${(e: CustomEvent) => {
            const statusEl = document.getElementById('playground-checkbox-status');
            if (statusEl) {
              statusEl.textContent = `Type: ${e.detail.type} | Checked: ${e.detail.checked} | Indeterminate: ${e.detail.indeterminate}`;
            }
          }}
        ></cg-checkbox>

        <span
          id="playground-checkbox-status"
          style="
            font-size: var(--cg-font-size-200);
            font-weight: var(--cg-font-weight-medium);
            color: var(--cg-color-text-subtle);
          "
        >
          Type: ${args.type}
        </span>
      </div>
    </div>
  `,
};

/**
 * 2. InteractionStates: All 15 variants (3 types × 5 states) matching the Figma design matrix (Node 6469:392).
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

    const types: Array<{ name: 'Selected' | 'Intermediate' | 'Unselected'; desc: string }> = [
      {
        name: 'Selected',
        desc: 'Selected state displaying the centralized tick/check icon in white on brand fill',
      },
      {
        name: 'Intermediate',
        desc: 'Intermediate / Indeterminate state displaying the centralized minus icon in white on brand fill',
      },
      {
        name: 'Unselected',
        desc: 'Unselected state displaying 18px surface container with 1px border-strong outline',
      },
    ];

    return html`
      <div style="
        font-family: var(--cg-font-family-primary);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-600);
      ">
        <div>
          <h3 style="margin: 0 0 var(--cg-space-100); font-size: var(--cg-font-size-400); color: var(--cg-color-text-heading);">
            Checkbox Design Matrix (Node 6469:392)
          </h3>
          <p style="margin: 0; font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
            Inspectable 3 Types × 5 States matching Figma specifications 1:1.
          </p>
        </div>

        ${types.map(
          (t) => html`
            <div style="
              display: flex;
              flex-direction: column;
              gap: var(--cg-space-300);
              padding: var(--cg-space-400);
              background-color: var(--cg-color-bg-surface);
              border: 1px solid var(--cg-color-border);
              border-radius: var(--cg-radius-md);
            ">
              <div>
                <h4 style="margin: 0 0 var(--cg-space-50); font-size: var(--cg-font-size-300); color: var(--cg-color-text-heading);">
                  Type: ${t.name}
                </h4>
                <p style="margin: 0; font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
                  ${t.desc}
                </p>
              </div>

              <div style="
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                gap: var(--cg-space-300);
              ">
                ${states.map(
                  (st) => html`
                    <div style="
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: var(--cg-space-200);
                      padding: var(--cg-space-300);
                      background-color: var(--cg-color-bg-surface-subtle);
                      border: 1px solid var(--cg-color-border-subtle);
                      border-radius: var(--cg-radius-sm);
                    ">
                      <span style="font-size: 11px; font-weight: 600; color: var(--cg-color-text-subtle); text-transform: uppercase; letter-spacing: 0.5px;">
                        ${st}
                      </span>
                      <div style="
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 36px;
                        height: 36px;
                      ">
                        <cg-checkbox
                          type=${t.name}
                          states=${st}
                          ?disabled=${st === 'Disabled'}
                          aria-label="${t.name} ${st}"
                        ></cg-checkbox>
                      </div>
                    </div>
                  `
                )}
              </div>
            </div>
          `
        )}
      </div>
    `;
  },
};

/**
 * 3. InteractiveWorkflow: "Select All" permission group workflow demonstrating indeterminate logic.
 */
export const InteractiveWorkflow: Story = {
  render: () => {
    const updateGroup = () => {
      setTimeout(() => {
        const parent = document.getElementById('parent-checkbox') as any;
        const children = Array.from(document.querySelectorAll('.workflow-child-checkbox')) as any[];
        if (!parent || children.length === 0) return;

        const checkedCount = children.filter((c) => c.checked).length;
        if (checkedCount === 0) {
          parent.checked = false;
          parent.indeterminate = false;
        } else if (checkedCount === children.length) {
          parent.checked = true;
          parent.indeterminate = false;
        } else {
          parent.checked = false;
          parent.indeterminate = true;
        }

        const summaryEl = document.getElementById('workflow-summary');
        if (summaryEl) {
          summaryEl.textContent = `${checkedCount} of ${children.length} permissions granted`;
        }
      }, 0);
    };

    const handleParentChange = (e: CustomEvent) => {
      const parent = e.target as any;
      const children = Array.from(document.querySelectorAll('.workflow-child-checkbox')) as any[];
      children.forEach((c) => {
        c.checked = parent.checked;
      });
      const summaryEl = document.getElementById('workflow-summary');
      if (summaryEl) {
        const checkedCount = parent.checked ? children.length : 0;
        summaryEl.textContent = `${checkedCount} of ${children.length} permissions granted`;
      }
    };

    return html`
      <div style="
        font-family: var(--cg-font-family-primary);
        display: flex;
        flex-direction: column;
        gap: var(--cg-space-400);
        max-width: 480px;
        padding: var(--cg-space-400);
        background-color: var(--cg-color-bg-surface);
        border: 1px solid var(--cg-color-border);
        border-radius: var(--cg-radius-lg);
      ">
        <div>
          <h3 style="margin: 0 0 var(--cg-space-100); font-size: var(--cg-font-size-400); color: var(--cg-color-text-heading);">
            Role Permissions Manager
          </h3>
          <p style="margin: 0; font-size: var(--cg-font-size-200); color: var(--cg-color-text-subtle);">
            Demonstrates genuine Indeterminate / Intermediate state transitions when child options are partially selected.
          </p>
        </div>

        <div style="
          padding: var(--cg-space-300);
          background-color: var(--cg-color-bg-surface-subtle);
          border-radius: var(--cg-radius-md);
          border: 1px solid var(--cg-color-border-subtle);
        ">
          <cg-checkbox
            id="parent-checkbox"
            type="Intermediate"
            label="Select All Permissions"
            @checkbox-change=${handleParentChange}
          ></cg-checkbox>
        </div>

        <div style="
          display: flex;
          flex-direction: column;
          gap: var(--cg-space-300);
          padding-left: var(--cg-space-400);
        ">
          <cg-checkbox
            class="workflow-child-checkbox"
            type="Selected"
            label="Read access (files, documents, API)"
            @checkbox-change=${updateGroup}
          ></cg-checkbox>

          <cg-checkbox
            class="workflow-child-checkbox"
            type="Selected"
            label="Write access (edit, create, delete)"
            @checkbox-change=${updateGroup}
          ></cg-checkbox>

          <cg-checkbox
            class="workflow-child-checkbox"
            type="Unselected"
            label="Billing administrator (view invoices, manage cards)"
            @checkbox-change=${updateGroup}
          ></cg-checkbox>

          <cg-checkbox
            class="workflow-child-checkbox"
            type="Unselected"
            label="Security auditor (audit logs, user sessions)"
            @checkbox-change=${updateGroup}
          ></cg-checkbox>
        </div>

        <div style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: var(--cg-space-300);
          border-top: 1px solid var(--cg-color-border-subtle);
        ">
          <span
            id="workflow-summary"
            style="
              font-size: var(--cg-font-size-200);
              font-weight: var(--cg-font-weight-medium);
              color: var(--cg-color-text-subtle);
            "
          >
            2 of 4 permissions granted
          </span>
          <span style="
            font-size: var(--cg-font-size-100);
            padding: var(--cg-space-50) var(--cg-space-100);
            background-color: var(--cg-color-bg-surface-subtle);
            color: var(--cg-color-brand-primary);
            border-radius: var(--cg-radius-xs);
            font-weight: var(--cg-font-weight-bold);
          ">
            PARTIAL
          </span>
        </div>
      </div>
    `;
  },
};
