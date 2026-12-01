import * as React from 'react';

import { fireEvent, render, screen, waitFor } from '@test/utils';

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
    <ComboboxInputGroup>
      <ComboboxInput aria-label="Fruit" placeholder="Pick a fruit" />
      <ComboboxClear aria-label="Clear" />
      <ComboboxTrigger aria-label="Open" />
    </ComboboxInputGroup>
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

const MultipleExample = ({
  defaultValue = [],
  onValueChange,
}: {
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}) => {
  const [value, setValue] = React.useState(defaultValue);

  return (
    <Combobox
      items={FRUITS}
      multiple
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange?.(next);
      }}
    >
      <ComboboxChips>
        {value.map((item) => (
          <ComboboxChip key={item} removeLabel={`Remove ${item}`}>
            {item}
          </ComboboxChip>
        ))}
        <ComboboxChipsInput aria-label="Fruits" />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>No fruit found</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};

describe('Combobox', () => {
  it('opens from its trigger and selects the clicked item', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<Example onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Open' }));
    // The item prevents the default of pointerdown, so user-event 14.5 drops the click. A browser does not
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

  it('shows a chip for each item selected with multiple', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<MultipleExample onValueChange={onValueChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Fruits' }));
    await user.keyboard('{ArrowDown}{Enter}{ArrowDown}{ArrowDown}{Enter}');

    expect(onValueChange).toHaveBeenLastCalledWith(['Apple', 'Cherry']);
    expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remove Cherry' })).toBeInTheDocument();
  });

  it('removes a chip from the keyboard', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<MultipleExample defaultValue={['Apple', 'Cherry']} onValueChange={onValueChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Fruits' }));
    await user.keyboard('{Escape}{ArrowLeft}{ArrowLeft}{Delete}');

    expect(onValueChange).toHaveBeenLastCalledWith(['Cherry']);
    expect(screen.queryByRole('button', { name: 'Remove Apple' })).not.toBeInTheDocument();
  });

  it('closes an open list on Escape and keeps the chips', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<MultipleExample defaultValue={['Apple', 'Cherry']} onValueChange={onValueChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Fruits' }));
    await screen.findByRole('listbox');
    await user.keyboard('{Escape}');

    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
  });

  it('keeps the chips on Escape when the list is closed and lets the key reach the parent', async () => {
    const onValueChange = jest.fn();
    const onParentKeyDown = jest.fn();
    const { user } = render(
      <div role="presentation" onKeyDown={(event) => onParentKeyDown(event.key)}>
        <MultipleExample defaultValue={['Apple', 'Cherry']} onValueChange={onValueChange} />
      </div>,
    );

    await user.tab();
    expect(screen.getByRole('combobox', { name: 'Fruits' })).toHaveFocus();
    await user.keyboard('{Escape}');

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remove Cherry' })).toBeInTheDocument();
    expect(onParentKeyDown).toHaveBeenCalledWith('Escape');
  });

  it('keeps the input group that anchors the popup to the chips box', () => {
    render(
      <Combobox items={FRUITS} multiple defaultValue={[]}>
        {/* @ts-expect-error The chips box renders the input group, so callers cannot replace it */}
        <ComboboxChips render={<div />}>
          <ComboboxChipsInput aria-label="Fruits" />
        </ComboboxChips>
      </Combobox>,
    );

    expect(screen.getByRole('group')).toContainElement(screen.getByRole('combobox', { name: 'Fruits' }));
  });

  it('keeps a chip with a long label inside the field', () => {
    const label = 'A very long fruit name that is wider than the field';

    render(
      <Combobox items={[label]} multiple defaultValue={[label]}>
        <ComboboxChips>
          <ComboboxChip removeLabel={`Remove ${label}`}>{label}</ComboboxChip>
          <ComboboxChipsInput aria-label="Fruits" />
        </ComboboxChips>
      </Combobox>,
    );

    const remove = screen.getByRole('button', { name: `Remove ${label}` });

    // jsdom computes no layout, so check the classes that keep the chip in the field
    expect(document.querySelector('[data-slot="combobox-chip"]')).toHaveClass('max-w-full');
    expect(screen.getByText(label)).toHaveClass('truncate');
    expect(remove).toHaveClass('shrink-0');
  });

  it('shows one focus ring on a focused chip', async () => {
    const { user } = render(<MultipleExample defaultValue={['Apple']} />);

    await user.click(screen.getByRole('combobox', { name: 'Fruits' }));
    await user.keyboard('{Escape}{ArrowLeft}');

    const chip = document.querySelector('[data-slot="combobox-chip"]');

    expect(chip).toHaveFocus();
    // Only `!` beats the global `:focus-visible` outline of the old DS, as on the inputs
    expect(chip).toHaveClass('outline-none!');
  });

  it('requires a remove label on every chip', () => {
    // @ts-expect-error The remove button is always there and shows only an icon
    const noLabel: React.ComponentProps<typeof ComboboxChip> = {};
    // @ts-expect-error The remove button cannot be hidden
    const noButton: React.ComponentProps<typeof ComboboxChip> = { showRemove: false };

    expect([noLabel, noButton]).toHaveLength(2);
  });

  it('removes the last chip on Backspace in the empty input', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<MultipleExample defaultValue={['Apple', 'Cherry']} onValueChange={onValueChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Fruits' }));
    await user.keyboard('{Backspace}');

    expect(onValueChange).toHaveBeenLastCalledWith(['Apple']);
    expect(screen.queryByRole('button', { name: 'Remove Cherry' })).not.toBeInTheDocument();
  });

  it('filters the list from the chips input', async () => {
    const { user } = render(<MultipleExample defaultValue={['Apple']} />);

    await user.type(screen.getByRole('combobox', { name: 'Fruits' }), 'Cher');

    expect(await screen.findByRole('option', { name: 'Cherry' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Banana' })).not.toBeInTheDocument();
  });

  it('removes a chip from its remove button', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<MultipleExample defaultValue={['Apple', 'Cherry']} onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Remove Apple' }));

    expect(onValueChange).toHaveBeenLastCalledWith(['Cherry']);
  });

  it('opens the list from a press on the input group around the input', async () => {
    const { user } = render(<Example />);

    await user.click(screen.getByRole('group'));

    expect(await screen.findByRole('option', { name: 'Apple' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveFocus();
  });

  it('shows the focus of the input group in forced colors', () => {
    render(<Example />);

    // Forced colors drop the ring shadow, and the inputs have no border or outline
    expect(screen.getByRole('group')).toHaveClass('forced-colors:focus-within:outline-2');
  });

  it('adds no space for the empty text when items match', async () => {
    const { user } = render(<Example />);

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await screen.findByRole('option', { name: 'Apple' });

    const empty = document.querySelector('[data-slot="combobox-empty"]');

    // Base UI keeps the element mounted for its live region, and jsdom computes no padding
    expect(empty).toBeEmptyDOMElement();
    expect(empty).toHaveClass('empty:p-0');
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
    const groupRef = React.createRef<HTMLDivElement>();
    const contentRef = React.createRef<HTMLDivElement>();
    const indicatorRef = React.createRef<HTMLSpanElement>();
    const clearRef = React.createRef<HTMLButtonElement>();
    const itemRef = React.createRef<HTMLDivElement>();

    const { user } = render(
      <Combobox items={FRUITS} defaultValue="Apple">
        <ComboboxInputGroup ref={groupRef}>
          <ComboboxInput ref={inputRef} aria-label="Fruit" />
          <ComboboxClear ref={clearRef} aria-label="Clear" />
          <ComboboxTrigger ref={triggerRef} aria-label="Open" />
        </ComboboxInputGroup>
        <ComboboxContent ref={contentRef}>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} ref={item === 'Apple' ? itemRef : undefined} value={item}>
                {item}
                <ComboboxItemIndicator ref={indicatorRef} />
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );

    expect(inputRef.current).toBe(screen.getByRole('combobox', { name: 'Fruit' }));
    expect(triggerRef.current).toBe(screen.getByRole('button', { name: 'Open' }));
    expect(clearRef.current).toBe(screen.getByRole('button', { name: 'Clear' }));
    expect(groupRef.current).toBe(screen.getByRole('group'));

    await user.click(screen.getByRole('button', { name: 'Open' }));

    const option = await screen.findByRole('option', { name: 'Apple' });

    expect(contentRef.current).toContainElement(option);
    expect(itemRef.current).toBe(option);
    expect(indicatorRef.current).toBeInstanceOf(HTMLSpanElement);
    expect(option).toContainElement(indicatorRef.current);
  });

  it('forwards the refs of the chips parts', () => {
    const chipsRef = React.createRef<HTMLDivElement>();
    const chipRef = React.createRef<HTMLDivElement>();
    const chipsInputRef = React.createRef<HTMLInputElement>();

    render(
      <Combobox items={FRUITS} multiple defaultValue={['Apple']}>
        <ComboboxChips ref={chipsRef}>
          <ComboboxChip ref={chipRef} removeLabel="Remove Apple">
            Apple
          </ComboboxChip>
          <ComboboxChipsInput ref={chipsInputRef} aria-label="Fruits" />
        </ComboboxChips>
      </Combobox>,
    );

    expect(chipsInputRef.current).toBe(screen.getByRole('combobox', { name: 'Fruits' }));
    expect(chipsRef.current).toContainElement(chipRef.current);
    expect(chipRef.current).toContainElement(screen.getByRole('button', { name: 'Remove Apple' }));
  });
});
