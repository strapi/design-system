import { useState, type CSSProperties } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxTrigger,
} from '@strapi/design-system/next';

const FRUITS = [
  'Apple',
  'Banana',
  'Blueberry',
  'Cherry',
  'Grape',
  'Kiwi',
  'Lemon',
  'Mango',
  'Orange',
  'Peach',
  'Pear',
  'Pineapple',
  'Strawberry',
  'Watermelon',
];

const FIELD_STYLE = { position: 'relative', maxWidth: '32rem' } satisfies CSSProperties;

const INPUT_STYLE = { paddingRight: '5.6rem' } satisfies CSSProperties;

const ACTIONS_STYLE = {
  position: 'absolute',
  top: 0,
  bottom: 0,
  right: '0.4rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.2rem',
} satisfies CSSProperties;

const meta: Meta<typeof Combobox> = {
  title: 'Next/Combobox',
  component: Combobox,
  render: function Render() {
    const [value, setValue] = useState<string | null>(null);

    return (
      <Combobox items={FRUITS} value={value} onValueChange={setValue}>
        <div style={FIELD_STYLE}>
          <ComboboxInput aria-label="Fruit" placeholder="Pick a fruit" style={INPUT_STYLE} />
          <div style={ACTIONS_STYLE}>
            <ComboboxClear aria-label="Clear" />
            <ComboboxTrigger aria-label="Open" />
          </div>
        </div>
        <ComboboxContent>
          <ComboboxEmpty>No fruit found</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
                <ComboboxItemIndicator />
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  },
};

export default meta;

type Story = StoryObj<typeof Combobox>;

export const Base = {
  name: 'base',
} satisfies Story;
