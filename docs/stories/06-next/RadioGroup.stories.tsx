import { useState, type ComponentProps, type CSSProperties } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup, RadioGroupItem } from '@strapi/design-system/next';
import { default as outdent } from 'outdent';
import { fn } from 'storybook/test';

type RadioGroupArgs = ComponentProps<typeof RadioGroup>;

const OPTIONS = [
  { value: 'central', title: 'Central', description: 'Every space shares the same documents.' },
  { value: 'per-space', title: 'Per space', description: 'Each space has its own documents.' },
];

const LABEL_STYLE = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.8rem',
  fontSize: '1.4rem',
} satisfies CSSProperties;

const CARD_STYLE = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '1.2rem',
  padding: '1.6rem',
  borderRadius: '0.4rem',
  borderWidth: '1px',
  borderStyle: 'solid',
  cursor: 'pointer',
} satisfies CSSProperties;

const meta: Meta<RadioGroupArgs> = {
  title: 'Next/RadioGroup',
  component: RadioGroup,
  args: {
    defaultValue: 'central',
    disabled: false,
    onValueChange: fn(),
  },
  argTypes: {
    defaultValue: {
      control: 'select',
      options: OPTIONS.map((option) => option.value),
      description: 'The value of the item that is checked on the first render.',
    },
    disabled: {
      description: 'If true, the user cannot change the value.',
    },
  },
};

export default meta;

type Story = StoryObj<RadioGroupArgs>;

export const Base = {
  name: 'base',
  render: (args) => (
    <RadioGroup aria-label="Content availability" {...args}>
      {OPTIONS.map((option) => (
        <label key={option.value} style={LABEL_STYLE}>
          <RadioGroupItem value={option.value} />
          {option.title}
        </label>
      ))}
    </RadioGroup>
  ),
} satisfies Story;

const RadioCards = ({ defaultValue, onValueChange, ...args }: RadioGroupArgs) => {
  const [value, setValue] = useState(defaultValue);

  return (
    <RadioGroup
      aria-label="Content availability"
      {...args}
      value={value}
      onValueChange={(nextValue, eventDetails) => {
        setValue(nextValue);
        onValueChange?.(nextValue, eventDetails);
      }}
      style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', maxWidth: '64rem' }}
    >
      {OPTIONS.map((option) => (
        <label
          key={option.value}
          style={{
            ...CARD_STYLE,
            borderColor: value === option.value ? 'var(--primary)' : 'var(--border)',
          }}
        >
          <RadioGroupItem value={option.value} style={{ marginTop: '0.2rem' }} />
          <span style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--foreground)' }}>{option.title}</span>
            <span style={{ fontSize: '1.2rem', color: 'var(--muted-foreground)' }}>{option.description}</span>
          </span>
        </label>
      ))}
    </RadioGroup>
  );
};

export const Cards = {
  name: 'radio cards',
  argTypes: {
    defaultValue: { table: { disable: true } },
  },
  render: (args) => <RadioCards {...args} />,
  parameters: {
    docs: {
      source: {
        code: outdent`
          const [value, setValue] = React.useState('central');

          <RadioGroup aria-label="Content availability" value={value} onValueChange={setValue}>
            <label
              style={{
                display: 'flex',
                gap: '1.2rem',
                padding: '1.6rem',
                border: '1px solid',
                borderColor: value === 'central' ? 'var(--primary)' : 'var(--border)',
              }}
            >
              <RadioGroupItem value="central" />
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <span>Central</span>
                <span>Every space shares the same documents.</span>
              </span>
            </label>
            <label
              style={{
                display: 'flex',
                gap: '1.2rem',
                padding: '1.6rem',
                border: '1px solid',
                borderColor: value === 'per-space' ? 'var(--primary)' : 'var(--border)',
              }}
            >
              <RadioGroupItem value="per-space" />
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <span>Per space</span>
                <span>Each space has its own documents.</span>
              </span>
            </label>
          </RadioGroup>
        `,
      },
    },
  },
} satisfies Story;
