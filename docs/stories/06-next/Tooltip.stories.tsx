import type { ComponentProps } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@strapi/design-system/next';

type TooltipContentArgs = ComponentProps<typeof TooltipContent>;
type Side = NonNullable<TooltipContentArgs['side']>;

const SIDES = ['top', 'right', 'bottom', 'left'] satisfies Side[];

const meta: Meta<TooltipContentArgs> = {
  title: 'Next/Tooltip',
  component: TooltipContent,
  args: {
    side: 'top',
  },
  argTypes: {
    side: {
      control: 'select',
      options: SIDES,
      description: 'The side of the trigger where the Tooltip opens.',
      table: {
        type: { summary: SIDES.map((side) => `'${side}'`).join(' | ') },
        defaultValue: { summary: 'top' },
      },
    },
  },
  render: (args) => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>Publish</TooltipTrigger>
        <TooltipContent {...args}>Publish the entry in all locales</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export default meta;

type Story = StoryObj<TooltipContentArgs>;

export const Base = {
  name: 'base',
} satisfies Story;
