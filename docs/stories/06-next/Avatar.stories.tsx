import type { ComponentProps, CSSProperties } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@strapi/design-system/next';

type AvatarArgs = ComponentProps<typeof Avatar>;
type Size = NonNullable<AvatarArgs['size']>;

const SIZES = ['sm', 'default', 'lg'] satisfies Size[];

const ROW_STYLE = { display: 'flex', alignItems: 'center', gap: '1.6rem' } satisfies CSSProperties;

const meta: Meta<AvatarArgs> = {
  title: 'Next/Avatar',
  component: Avatar,
  args: {
    size: 'default',
  },
  argTypes: {
    size: {
      control: 'select',
      options: SIZES,
      description: 'The size of the Avatar.',
      table: {
        type: { summary: SIZES.map((size) => `'${size}'`).join(' | ') },
        defaultValue: { summary: 'default' },
      },
    },
  },
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="/stories/avatar/ted-lasso.jpeg" alt="Ted Lasso" />
      <AvatarFallback>TL</AvatarFallback>
    </Avatar>
  ),
};

export default meta;

type Story = StoryObj<AvatarArgs>;

export const Base = {
  name: 'base',
} satisfies Story;

export const Fallback = {
  render: (args) => (
    <div style={ROW_STYLE}>
      {SIZES.map((size) => (
        <Avatar key={size} {...args} size={size}>
          <AvatarFallback>TL</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
  name: 'fallback',
} satisfies Story;

export const WithBadge = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="/stories/avatar/ted-lasso.jpeg" alt="Ted Lasso" />
      <AvatarFallback>TL</AvatarFallback>
      <AvatarBadge />
    </Avatar>
  ),
  name: 'with badge',
} satisfies Story;

export const Group = {
  render: (args) => (
    <AvatarGroup>
      <Avatar {...args}>
        <AvatarImage src="/stories/avatar/ted-lasso.jpeg" alt="Ted Lasso" />
        <AvatarFallback>TL</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>KD</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  ),
  name: 'group',
} satisfies Story;
