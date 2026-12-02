import { useId, useState } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';
import { Typography } from '@strapi/design-system';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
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
  'Dragon fruit from the night market, picked ripe and sold the same morning',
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

const FIELD_STYLE = { maxWidth: '32rem' };

interface FruitComboboxProps {
  disabled?: boolean;
  error?: string;
}

const FruitCombobox = ({ disabled, error }: FruitComboboxProps) => {
  const [value, setValue] = useState<string | null>(null);
  const errorId = useId();

  return (
    <Combobox items={FRUITS} value={value} onValueChange={setValue} disabled={disabled}>
      <ComboboxInputGroup style={FIELD_STYLE}>
        <ComboboxInput
          aria-label="Fruit"
          placeholder="Pick a fruit"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <ComboboxClear aria-label="Clear" />
        <ComboboxTrigger aria-label="Open" />
      </ComboboxInputGroup>
      {error ? (
        <Typography id={errorId} variant="pi" textColor="danger600">
          {error}
        </Typography>
      ) : null}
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
};

const meta: Meta<typeof Combobox> = {
  title: 'Next/Combobox',
  component: Combobox,
  render: () => <FruitCombobox />,
};

export default meta;

type Story = StoryObj<typeof Combobox>;

export const Base = {
  name: 'base',
} satisfies Story;

export const Invalid = {
  name: 'invalid',
  render: () => <FruitCombobox error="Pick a fruit from the list" />,
} satisfies Story;

export const Disabled = {
  name: 'disabled',
  render: () => <FruitCombobox disabled />,
} satisfies Story;

export const Multiple = {
  name: 'multiple',
  render: function Render() {
    const [value, setValue] = useState<string[]>([
      'Apple',
      'Dragon fruit from the night market, picked ripe and sold the same morning',
    ]);
    const hintId = useId();

    return (
      <Combobox items={FRUITS} multiple value={value} onValueChange={setValue}>
        <ComboboxChips aria-label="Selected fruits" style={FIELD_STYLE}>
          {value.map((item) => (
            <ComboboxChip key={item} removeLabel={`Remove ${item}`}>
              {item}
            </ComboboxChip>
          ))}
          <ComboboxChipsInput
            aria-label="Fruits"
            aria-describedby={hintId}
            placeholder={value.length ? '' : 'Pick fruits'}
          />
        </ComboboxChips>
        <Typography id={hintId} variant="pi" textColor="neutral600">
          Use the left arrow to move to the selected fruits, and Delete to remove one.
        </Typography>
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
} satisfies Story;
