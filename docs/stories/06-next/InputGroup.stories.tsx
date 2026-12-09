import { Meta, StoryObj } from '@storybook/react-vite';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '@strapi/design-system/next';
import { CheckIcon, InfoIcon, MagnifyingGlassIcon, XIcon } from '@strapi/icons/regular';
import { default as outdent } from 'outdent';
import { fn } from 'storybook/test';

const meta: Meta<typeof InputGroupInput> = {
  title: 'Next/InputGroup',
  component: InputGroupInput,
  // The InputGroup fills the width of its parent
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '32rem' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    'aria-invalid': false,
    disabled: false,
    onChange: fn(),
    placeholder: 'Search',
  },
  argTypes: {
    'aria-invalid': {
      control: 'boolean',
      description: 'If true, the InputGroup shows the error colour. Set it on the control.',
      table: {
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      control: 'boolean',
      description:
        'If true, the control ignores the user and looks dimmed. Set it on the control. Set `data-disabled="true"` on the InputGroup to dim the addons too.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    placeholder: {
      control: 'text',
      description: 'The text that shows while the control is empty.',
      table: {
        type: { summary: 'string' },
      },
    },
  },
  render: (args) => (
    <InputGroup data-disabled={args.disabled}>
      <InputGroupInput {...args} />
      <InputGroupAddon>
        <MagnifyingGlassIcon />
      </InputGroupAddon>
    </InputGroup>
  ),
};

export default meta;

type Story = StoryObj<typeof InputGroupInput>;

export const Base = {
  name: 'base',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup>
            <InputGroupInput placeholder="Search" />
            <InputGroupAddon>
              <MagnifyingGlassIcon />
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;

export const TextAddons = {
  args: { placeholder: 'example' },
  render: (args) => (
    <InputGroup data-disabled={args.disabled}>
      <InputGroupInput {...args} />
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
  name: 'text addons',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup>
            <InputGroupInput placeholder="example" />
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <InputGroupText>.com</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;

export const ButtonAddon = {
  render: (args) => (
    <InputGroup data-disabled={args.disabled}>
      <InputGroupInput {...args} />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Clear">
          <XIcon />
        </InputGroupButton>
        <InputGroupButton variant="secondary">Search</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  name: 'button addon',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup>
            <InputGroupInput placeholder="Search" />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Clear">
                <XIcon />
              </InputGroupButton>
              <InputGroupButton variant="secondary">Search</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;

export const InlineEnd = {
  args: { placeholder: 'Username' },
  render: (args) => (
    <InputGroup data-disabled={args.disabled}>
      <InputGroupInput {...args} />
      <InputGroupAddon align="inline-end">
        <CheckIcon />
      </InputGroupAddon>
    </InputGroup>
  ),
  name: 'inline end',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup>
            <InputGroupInput placeholder="Username" />
            <InputGroupAddon align="inline-end">
              <CheckIcon />
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;

export const BlockStart = {
  args: { placeholder: 'Kai Doe' },
  render: (args) => (
    <InputGroup data-disabled={args.disabled}>
      <InputGroupInput {...args} />
      <InputGroupAddon align="block-start">
        <InputGroupText>Full name</InputGroupText>
        <InfoIcon style={{ marginLeft: 'auto' }} />
      </InputGroupAddon>
    </InputGroup>
  ),
  name: 'block start',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup>
            <InputGroupInput placeholder="Kai Doe" />
            <InputGroupAddon align="block-start">
              <InputGroupText>Full name</InputGroupText>
              <InfoIcon style={{ marginLeft: 'auto' }} />
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;

export const BlockEnd = {
  args: { placeholder: 'Kai' },
  render: (args) => (
    <InputGroup data-disabled={args.disabled}>
      <InputGroupInput {...args} />
      <InputGroupAddon align="block-end">
        <InputGroupText>0/40 characters</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
  name: 'block end',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup>
            <InputGroupInput placeholder="Kai" />
            <InputGroupAddon align="block-end">
              <InputGroupText>0/40 characters</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;

export const WithTextarea = {
  args: { placeholder: 'Type your message here.' },
  render: ({ 'aria-invalid': invalid, disabled, placeholder }) => (
    <InputGroup data-disabled={disabled}>
      <InputGroupTextarea aria-invalid={invalid} disabled={disabled} placeholder={placeholder} />
      <InputGroupAddon align="block-end">
        <InputGroupText>0/280 characters</InputGroupText>
        <InputGroupButton variant="default" size="sm" style={{ marginLeft: 'auto' }}>
          Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  name: 'with textarea',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup>
            <InputGroupTextarea placeholder="Type your message here." />
            <InputGroupAddon align="block-end">
              <InputGroupText>0/280 characters</InputGroupText>
              <InputGroupButton variant="default" size="sm" style={{ marginLeft: 'auto' }}>
                Send
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;

export const Disabled = {
  args: { disabled: true },
  name: 'disabled',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup data-disabled="true">
            <InputGroupInput placeholder="Search" disabled />
            <InputGroupAddon>
              <MagnifyingGlassIcon />
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;

export const Invalid = {
  args: { 'aria-invalid': true },
  name: 'invalid',
  parameters: {
    docs: {
      source: {
        code: outdent`
          <InputGroup>
            <InputGroupInput placeholder="Search" aria-invalid />
            <InputGroupAddon>
              <MagnifyingGlassIcon />
            </InputGroupAddon>
          </InputGroup>
        `,
      },
    },
  },
} satisfies Story;
