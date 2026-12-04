import type { ComponentProps, CSSProperties } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@strapi/design-system/next';

type BadgeArgs = ComponentProps<typeof Badge>;
type Variant = NonNullable<BadgeArgs['variant']>;

const VARIANTS = [
  'default',
  'secondary',
  'destructive',
  'success',
  'warning',
  'notice',
  'muted',
  'outline',
  'ghost',
  'link',
] satisfies Variant[];

const ROW_STYLE = { display: 'flex', flexWrap: 'wrap', gap: '0.8rem' } satisfies CSSProperties;

const meta: Meta<BadgeArgs> = {
  title: 'Next/Badge',
  component: Badge,
  args: {
    children: 'Draft',
    variant: 'default',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: VARIANTS,
      description: 'The look of the Badge.',
      table: {
        type: { summary: VARIANTS.map((variant) => `'${variant}'`).join(' | ') },
        defaultValue: { summary: 'default' },
      },
    },
  },
};

export default meta;

type Story = StoryObj<BadgeArgs>;

export const Base = {
  name: 'base',
} satisfies Story;

export const Variants = {
  render: ({ children: _children, ...args }) => (
    <div style={ROW_STYLE}>
      {VARIANTS.map((variant) =>
        variant === 'link' ? (
          <Badge key={variant} {...args} variant={variant} render={<a href="#releases">{variant}</a>} />
        ) : (
          <Badge key={variant} {...args} variant={variant}>
            {variant}
          </Badge>
        ),
      )}
    </div>
  ),
  name: 'variants',
} satisfies Story;

export const AsLink = {
  render: () => (
    <div style={ROW_STYLE}>
      <Badge variant="outline" render={<a href="#releases">Releases</a>} />
      <Badge variant="link" render={<a href="#releases">Releases</a>} />
    </div>
  ),
  name: 'as link',
} satisfies Story;
