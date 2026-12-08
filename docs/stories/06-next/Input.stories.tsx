import type { CSSProperties } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '@strapi/design-system/next';
import { fn } from 'storybook/test';

const FIELD_STYLE = { display: 'flex', flexDirection: 'column', gap: '0.8rem' } satisfies CSSProperties;
const LABEL_STYLE = { fontSize: '1.4rem', fontWeight: 500 } satisfies CSSProperties;

const meta: Meta<typeof Input> = {
  title: 'Next/Input',
  component: Input,
  // The Input fills the width of its parent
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
    placeholder: 'Email',
    type: 'email',
  },
  argTypes: {
    'aria-invalid': {
      control: 'boolean',
      description: 'If true, the Input shows the error colour.',
      table: {
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'If true, the Input ignores the user and looks dimmed.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    placeholder: {
      control: 'text',
      description: 'The text that shows while the Input is empty.',
      table: {
        type: { summary: 'string' },
      },
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'tel', 'url', 'search', 'number', 'date', 'time', 'file'],
      description: 'The type of the native input.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'text' },
      },
    },
  },
  render: (args) => <Input {...args} />,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Base = {
  name: 'base',
} satisfies Story;

export const Disabled = {
  args: { disabled: true },
  name: 'disabled',
} satisfies Story;

export const Invalid = {
  args: { 'aria-invalid': true },
  name: 'invalid',
} satisfies Story;

export const WithLabel = {
  args: { placeholder: 'name@example.com' },
  render: (args) => (
    <div style={FIELD_STYLE}>
      <label htmlFor="input-email" style={LABEL_STYLE}>
        Email
      </label>
      <Input id="input-email" {...args} />
    </div>
  ),
  name: 'with label',
} satisfies Story;

export const FileType = {
  args: { placeholder: undefined, type: 'file' },
  render: (args) => (
    <div style={FIELD_STYLE}>
      <label htmlFor="input-file" style={LABEL_STYLE}>
        Picture
      </label>
      <Input id="input-file" {...args} />
    </div>
  ),
  name: 'file',
} satisfies Story;
