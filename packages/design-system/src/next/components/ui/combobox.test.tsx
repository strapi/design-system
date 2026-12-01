import * as React from 'react';

import { fireEvent, render, screen, waitFor } from '@test/utils';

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
} from './combobox';

const FRUITS = ['Apple', 'Banana', 'Cherry'];

const Example = ({
  defaultValue = null,
  onValueChange,
}: {
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}) => (
  <Combobox items={FRUITS} defaultValue={defaultValue} onValueChange={onValueChange}>
    <ComboboxInput aria-label="Fruit" placeholder="Pick a fruit" />
    <ComboboxClear aria-label="Clear" />
    <ComboboxTrigger aria-label="Open" />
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

describe('Combobox', () => {
  it('opens from its trigger and selects the clicked item', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<Example onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Open' }));
    // The item prevents the default of pointerdown, so user-event drops the click. A browser does not
    fireEvent.click(await screen.findByRole('option', { name: 'Banana' }));

    expect(onValueChange).toHaveBeenCalledWith('Banana', expect.anything());
  });

  it('selects an item with the keyboard', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<Example onValueChange={onValueChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Fruit' }));
    await user.keyboard('{ArrowDown}{ArrowDown}{Enter}');

    expect(onValueChange).toHaveBeenCalledWith('Banana', expect.anything());
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveValue('Banana');
  });

  it('selects more than one item with multiple', async () => {
    const onValueChange = jest.fn();
    const { user } = render(
      <Combobox items={FRUITS} multiple onValueChange={onValueChange}>
        <ComboboxInput aria-label="Fruits" />
        <ComboboxContent>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );

    await user.click(screen.getByRole('combobox', { name: 'Fruits' }));
    await user.keyboard('{ArrowDown}{Enter}{ArrowDown}{ArrowDown}{Enter}');

    expect(onValueChange).toHaveBeenLastCalledWith(['Apple', 'Cherry'], expect.anything());
  });

  it('filters the list from the input', async () => {
    const { user } = render(<Example />);

    await user.type(screen.getByRole('combobox', { name: 'Fruit' }), 'Cher');

    expect(await screen.findByRole('option', { name: 'Cherry' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Apple' })).not.toBeInTheDocument();
  });

  it('shows the empty text when no item matches', async () => {
    const { user } = render(<Example />);

    await user.type(screen.getByRole('combobox', { name: 'Fruit' }), 'Zucchini');

    expect(await screen.findByText('No fruit found')).toBeInTheDocument();
  });

  it('shows an icon in the trigger, the clear button and the selected item', async () => {
    const { user } = render(<Example defaultValue="Banana" />);

    expect(screen.getByRole('button', { name: 'Open' }).querySelector('svg')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Clear' }).querySelector('svg')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open' }));

    expect((await screen.findByRole('option', { name: 'Banana' })).querySelector('svg')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Apple' }).querySelector('svg')).not.toBeInTheDocument();
  });

  it('clears the value from the clear button', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<Example defaultValue="Banana" onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Clear' }));

    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith(null, expect.anything()));
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveValue('');
  });

  it('forwards its refs', async () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const triggerRef = React.createRef<HTMLButtonElement>();
    const contentRef = React.createRef<HTMLDivElement>();

    const { user } = render(
      <Combobox items={FRUITS}>
        <ComboboxInput ref={inputRef} aria-label="Fruit" />
        <ComboboxTrigger ref={triggerRef} aria-label="Open" />
        <ComboboxContent ref={contentRef}>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );

    expect(inputRef.current).toBe(screen.getByRole('combobox', { name: 'Fruit' }));
    expect(triggerRef.current).toBe(screen.getByRole('button', { name: 'Open' }));

    await user.click(screen.getByRole('button', { name: 'Open' }));

    const option = await screen.findByRole('option', { name: 'Apple' });

    expect(contentRef.current).toContainElement(option);
  });
});
