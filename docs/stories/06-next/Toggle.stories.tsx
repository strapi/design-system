import { type ComponentProps } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from '@strapi/design-system/next';
import { SidebarIcon } from '@strapi/icons/regular';
import { default as outdent } from 'outdent';
import { fn } from 'storybook/test';

const meta: Meta<ComponentProps<typeof Toggle>> = {
  title: 'Next/Toggle',
  component: Toggle,
  // Only Base uses args, so the other stories hide controls that would change nothing
  parameters: { controls: { disable: true } },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'outline'],
      description: '`outline` gives the toggle a border. `default` has no border.',
    },
    size: {
      control: 'radio',
      options: ['sm', 'default', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<ComponentProps<typeof Toggle>>;

export const Base = {
  name: 'base',
  args: {
    variant: 'outline',
    size: 'default',
    disabled: false,
    onPressedChange: fn(),
  },
  render: (args) => <Toggle {...args}>Show archived</Toggle>,
  parameters: {
    controls: { disable: false },
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          import { Toggle } from '@strapi/design-system/next';

          export const ArchivedToggle = () => <Toggle variant="outline">Show archived</Toggle>;
        `,
      },
    },
  },
} satisfies Story;

export const Variants = {
  name: 'variants',
  render: () => (
    <div style={{ display: 'grid', gap: '2.4rem', gridTemplateColumns: 'repeat(2, max-content)' }}>
      {(['outline', 'default'] as const).flatMap((variant) =>
        [false, true].map((pressed) => (
          <Toggle key={`${variant}-${pressed}`} variant={variant} defaultPressed={pressed}>
            Show archived
          </Toggle>
        )),
      )}
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <Toggle variant="outline">Show archived</Toggle>
          <Toggle variant="outline" defaultPressed>Show archived</Toggle>
          <Toggle>Show archived</Toggle>
          <Toggle defaultPressed>Show archived</Toggle>
        `,
      },
    },
  },
} satisfies Story;

export const WithIcon = {
  name: 'with icon',
  render: () => (
    <div style={{ display: 'flex', gap: '2.4rem', alignItems: 'center' }}>
      <Toggle variant="outline" defaultPressed>
        <SidebarIcon data-icon="inline-start" />
        Sidebar
      </Toggle>
      <Toggle variant="outline" aria-label="Show the sidebar" defaultPressed>
        <SidebarIcon />
      </Toggle>
      <Toggle aria-label="Show the sidebar">
        <SidebarIcon />
      </Toggle>
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          import { SidebarIcon } from '@strapi/icons/regular';

          <Toggle variant="outline">
            <SidebarIcon data-icon="inline-start" />
            Sidebar
          </Toggle>

          <Toggle variant="outline" aria-label="Show the sidebar">
            <SidebarIcon />
          </Toggle>
        `,
      },
    },
  },
} satisfies Story;

export const Disabled = {
  name: 'disabled',
  render: () => (
    <div style={{ display: 'flex', gap: '2.4rem' }}>
      <Toggle variant="outline" disabled>
        Show archived
      </Toggle>
      <Toggle variant="outline" disabled defaultPressed>
        Show archived
      </Toggle>
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <Toggle variant="outline" disabled>
            Show archived
          </Toggle>
        `,
      },
    },
  },
} satisfies Story;
