import { type ComponentProps } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleGroup, ToggleGroupItem } from '@strapi/design-system/next';
import { default as outdent } from 'outdent';
import { fn } from 'storybook/test';

const STATUSES = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'modified', label: 'Modified' },
];

const meta: Meta<ComponentProps<typeof ToggleGroup>> = {
  title: 'Next/ToggleGroup',
  component: ToggleGroup,
  // Only Base uses args, so the other stories hide controls that would change nothing
  parameters: { controls: { disable: true } },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'outline'],
      description: '`outline` gives each item a border. `default` has no border.',
    },
    size: {
      control: 'radio',
      options: ['sm', 'default', 'lg'],
    },
    spacing: {
      control: 'number',
      description: 'The gap between the items, in spacing steps. At `0`, the items join into one bar.',
    },
    multiple: {
      control: 'boolean',
      description: 'Lets the user press more than one item.',
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<ComponentProps<typeof ToggleGroup>>;

export const Base = {
  name: 'base',
  args: {
    variant: 'outline',
    size: 'default',
    spacing: 0,
    multiple: false,
    disabled: false,
    onValueChange: fn(),
  },
  render: (args) => (
    <ToggleGroup aria-label="Status" defaultValue={['draft']} {...args}>
      {STATUSES.map((status) => (
        <ToggleGroupItem key={status.value} value={status.value}>
          {status.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ),
  parameters: {
    controls: { disable: false },
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          import { ToggleGroup, ToggleGroupItem } from '@strapi/design-system/next';

          export const StatusFilter = () => (
            <ToggleGroup aria-label="Status" variant="outline" spacing={0} defaultValue={['draft']}>
              <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
              <ToggleGroupItem value="published">Published</ToggleGroupItem>
              <ToggleGroupItem value="modified">Modified</ToggleGroupItem>
            </ToggleGroup>
          );
        `,
      },
    },
  },
} satisfies Story;

export const Variants = {
  name: 'variants',
  render: () => (
    <div style={{ display: 'grid', gap: '2.4rem', justifyItems: 'start' }}>
      <ToggleGroup aria-label="Status" variant="outline" spacing={0} defaultValue={['draft']}>
        {STATUSES.map((status) => (
          <ToggleGroupItem key={status.value} value={status.value}>
            {status.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ToggleGroup aria-label="Status" variant="outline" defaultValue={['draft']}>
        {STATUSES.map((status) => (
          <ToggleGroupItem key={status.value} value={status.value}>
            {status.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ToggleGroup aria-label="Status" defaultValue={['draft']}>
        {STATUSES.map((status) => (
          <ToggleGroupItem key={status.value} value={status.value}>
            {status.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <ToggleGroup aria-label="Status" variant="outline" spacing={0} defaultValue={['draft']}>…</ToggleGroup>
          <ToggleGroup aria-label="Status" variant="outline" defaultValue={['draft']}>…</ToggleGroup>
          <ToggleGroup aria-label="Status" defaultValue={['draft']}>…</ToggleGroup>
        `,
      },
    },
  },
} satisfies Story;

export const Sizes = {
  name: 'sizes',
  render: () => (
    <div style={{ display: 'grid', gap: '2.4rem', justifyItems: 'start' }}>
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <ToggleGroup key={size} aria-label="Status" variant="outline" spacing={0} size={size} defaultValue={['draft']}>
          {STATUSES.map((status) => (
            <ToggleGroupItem key={status.value} value={status.value}>
              {status.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      ))}
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <ToggleGroup aria-label="Status" variant="outline" spacing={0} size="sm">…</ToggleGroup>
        `,
      },
    },
  },
} satisfies Story;

export const Multiple = {
  name: 'multiple',
  render: () => (
    <ToggleGroup aria-label="Status" variant="outline" spacing={0} multiple defaultValue={['draft', 'modified']}>
      {STATUSES.map((status) => (
        <ToggleGroupItem key={status.value} value={status.value}>
          {status.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <ToggleGroup aria-label="Status" variant="outline" spacing={0} multiple defaultValue={['draft', 'modified']}>
            <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
            <ToggleGroupItem value="published">Published</ToggleGroupItem>
            <ToggleGroupItem value="modified">Modified</ToggleGroupItem>
          </ToggleGroup>
        `,
      },
    },
  },
} satisfies Story;

export const Disabled = {
  name: 'disabled',
  render: () => (
    <div style={{ display: 'grid', gap: '2.4rem', justifyItems: 'start' }}>
      <ToggleGroup aria-label="Status" variant="outline" spacing={0} disabled defaultValue={['draft']}>
        {STATUSES.map((status) => (
          <ToggleGroupItem key={status.value} value={status.value}>
            {status.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ToggleGroup aria-label="Status" variant="outline" spacing={0} defaultValue={['draft']}>
        {STATUSES.map((status) => (
          <ToggleGroupItem key={status.value} value={status.value} disabled={status.value === 'modified'}>
            {status.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <ToggleGroup aria-label="Status" variant="outline" spacing={0} disabled>…</ToggleGroup>

          <ToggleGroupItem value="modified" disabled>
            Modified
          </ToggleGroupItem>
        `,
      },
    },
  },
} satisfies Story;
