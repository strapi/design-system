import type { ComponentProps } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@strapi/design-system/next';
import { fn } from 'storybook/test';

type PopoverArgs = ComponentProps<typeof Popover>;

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
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Schedule</PopoverTitle>
          <PopoverDescription>A Popover can hold a form, a list or a calendar.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
};

export default meta;

type Story = StoryObj<PopoverArgs>;

export const Base = {
  name: 'base',
} satisfies Story;
