import { type ComponentProps } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@strapi/design-system/next';
import { default as outdent } from 'outdent';
import { fn } from 'storybook/test';

type TabsArgs = ComponentProps<typeof Tabs> & Pick<ComponentProps<typeof TabsList>, 'variant'>;

const TABS = [
  { value: 'base', label: 'Base', content: 'The default settings for your attribute' },
  { value: 'advanced', label: 'Advanced', content: 'The advanced settings for your attribute' },
];

const meta: Meta<TabsArgs> = {
  title: 'Next/Tabs',
  component: Tabs,
  // Only Base uses args, so the other stories hide controls that would change nothing
  parameters: { controls: { disable: true } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '60rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'line'],
      description:
        'The look of the `TabsList`. `default` is the `regular` Tabs of the old system, `line` the `simple` one.',
    },
  },
};

export default meta;

type Story = StoryObj<TabsArgs>;

export const Base = {
  name: 'base',
  args: {
    variant: 'default',
    onValueChange: fn(),
  },
  render: ({ variant, ...args }) => (
    <Tabs defaultValue="base" {...args}>
      <TabsList aria-label="Manage your attribute" variant={variant}>
        {TABS.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          <div className="p-4">{tab.content}</div>
        </TabsContent>
      ))}
    </Tabs>
  ),
  parameters: {
    controls: { disable: false },
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          import { Tabs, TabsContent, TabsList, TabsTrigger } from '@strapi/design-system/next';

          export const AttributeTabs = () => (
            <Tabs defaultValue="base">
              <TabsList aria-label="Manage your attribute">
                <TabsTrigger value="base">Base</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
              </TabsList>
              <TabsContent value="base">
                <div className="p-4">The default settings for your attribute</div>
              </TabsContent>
              <TabsContent value="advanced">
                <div className="p-4">The advanced settings for your attribute</div>
              </TabsContent>
            </Tabs>
          );
        `,
      },
    },
  },
} satisfies Story;

export const Line = {
  name: 'line',
  render: () => (
    <Tabs defaultValue="base">
      <TabsList aria-label="Manage your attribute" variant="line">
        {TABS.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          <div className="p-4">{tab.content}</div>
        </TabsContent>
      ))}
    </Tabs>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <Tabs defaultValue="base">
            <TabsList aria-label="Manage your attribute" variant="line">
              <TabsTrigger value="base">Base</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>
            <TabsContent value="base">
              <div className="p-4">The default settings for your attribute</div>
            </TabsContent>
            <TabsContent value="advanced">
              <div className="p-4">The advanced settings for your attribute</div>
            </TabsContent>
          </Tabs>
        `,
      },
    },
  },
} satisfies Story;

export const DisabledTab = {
  name: 'disabled tab',
  render: () => (
    <div style={{ display: 'grid', gap: '2.4rem' }}>
      {(['default', 'line'] as const).map((variant) => (
        <Tabs key={variant} defaultValue="base">
          <TabsList aria-label="Manage your attribute" variant={variant}>
            <TabsTrigger value="base">Base</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
            <TabsTrigger value="locked" disabled>
              Locked
            </TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <Tabs defaultValue="base">
            <TabsList aria-label="Manage your attribute">
              <TabsTrigger value="base">Base</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
              <TabsTrigger value="locked" disabled>
                Locked
              </TabsTrigger>
            </TabsList>
          </Tabs>
        `,
      },
    },
  },
} satisfies Story;

export const Invalid = {
  name: 'invalid',
  render: () => (
    <div style={{ display: 'grid', gap: '2.4rem' }}>
      {/* Each variant shows the invalid tab inactive, then active */}
      {(['default', 'line'] as const).flatMap((variant) =>
        ['base', 'advanced'].map((value) => (
          <Tabs key={`${variant}-${value}`} defaultValue={value}>
            <TabsList aria-label="Manage your attribute" variant={variant}>
              <TabsTrigger value="base">Base</TabsTrigger>
              <TabsTrigger value="advanced" data-invalid>
                Advanced
              </TabsTrigger>
            </TabsList>
          </Tabs>
        )),
      )}
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    docs: {
      source: {
        code: outdent`
          <Tabs defaultValue="base">
            <TabsList aria-label="Manage your attribute">
              <TabsTrigger value="base">Base</TabsTrigger>
              <TabsTrigger value="advanced" data-invalid={hasAdvancedErrors}>
                Advanced
              </TabsTrigger>
            </TabsList>
          </Tabs>
        `,
      },
    },
  },
} satisfies Story;
