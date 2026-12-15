import type { CSSProperties } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from '@strapi/design-system/next';
import { fn } from 'storybook/test';

const FIELD_STYLE = { display: 'flex', flexDirection: 'column', gap: '0.8rem' } satisfies CSSProperties;
const LABEL_STYLE = { fontSize: '1.4rem', fontWeight: 500 } satisfies CSSProperties;

const meta: Meta<typeof Textarea> = {
  title: 'Next/Textarea',
  component: Textarea,
  // The Textarea fills the width of its parent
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
    placeholder: 'Type your message here.',
  },
  argTypes: {
    'aria-invalid': {
      control: 'boolean',
      description: 'If true, the Textarea shows the error colour.',
      table: {
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'If true, the Textarea ignores the user and looks dimmed.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    placeholder: {
      control: 'text',
      description: 'The text that shows while the Textarea is empty.',
      table: {
        type: { summary: 'string' },
      },
    },
  },
  render: (args) => <Textarea {...args} />,
};

export default meta;

type Story = StoryObj<typeof Textarea>;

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
  render: (args) => (
    <div style={FIELD_STYLE}>
      <label htmlFor="textarea-message" style={LABEL_STYLE}>
        Message
      </label>
      <Textarea id="textarea-message" {...args} />
    </div>
  ),
  name: 'with label',
} satisfies Story;
