import type { ComponentProps, CSSProperties } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Typography } from '@strapi/design-system';
import { Button, Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@strapi/design-system/next';
import { fn } from 'storybook/test';

type PopoverArgs = ComponentProps<typeof Popover>;

const CONTENT_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.2rem',
  maxWidth: '32rem',
} satisfies CSSProperties;

const FOOTER_STYLE = { display: 'flex', justifyContent: 'flex-end' } satisfies CSSProperties;

const meta: Meta<PopoverArgs> = {
  title: 'Next/Popover',
  component: Popover,
  args: {
    defaultOpen: false,
    modal: false,
    onOpenChange: fn(),
  },
  argTypes: {
    defaultOpen: {
      description: 'If true, the Popover is open on the first render.',
    },
    modal: {
      control: 'select',
      options: [false, true, 'trap-focus'],
      description:
        'If true, the Popover locks the page scroll and keeps the focus inside. With `trap-focus`, it keeps only the focus inside.',
      table: {
        type: { summary: "boolean | 'trap-focus'" },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>Open</PopoverTrigger>
      <PopoverContent align="start" style={CONTENT_STYLE}>
        <Typography fontWeight="bold">Schedule</Typography>
        <Typography textColor="neutral600">A Popover can hold a form, a list or a calendar.</Typography>
        <div style={FOOTER_STYLE}>
          <PopoverClose render={<Button variant="ghost" />}>Close</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

export default meta;

type Story = StoryObj<PopoverArgs>;

export const Base = {
  name: 'base',
} satisfies Story;
