import * as React from 'react';

import { Field } from '@base-ui/react/field';
import { fireEvent, render, screen, waitFor, within } from '@test/utils';

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from './combobox';

const FRUITS = ['Apple', 'Banana', 'Cherry'];

const Example = ({
  defaultValue = null,
  disabled,
  onValueChange,
}: {
  defaultValue?: string | null;
  disabled?: boolean;
  onValueChange?: (value: string | null) => void;
}) => (
  <Combobox items={FRUITS} defaultValue={defaultValue} disabled={disabled} onValueChange={onValueChange}>
    <ComboboxInput
      aria-label="Fruit"
      placeholder="Pick a fruit"
      triggerLabel="Show the fruits"
      showClear
      clearLabel="Clear the fruit"
    />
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

const MultipleExample = ({
  defaultValue = [],
  onValueChange,
}: {
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}) => {
  const [value, setValue] = React.useState(defaultValue);
  const anchor = useComboboxAnchor();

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
      <ComboboxChips ref={anchor}>
        {value.map((item) => (
          <ComboboxChip key={item} removeLabel={`Remove ${item}`}>
            {item}
          </ComboboxChip>
        ))}
        <ComboboxChipsInput aria-label="Fruits" />
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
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

const getInputGroup = (name: string) =>
  screen.getByRole('combobox', { name }).closest<HTMLElement>('[data-slot="input-group"]');

const getTrigger = (name = 'Show the fruits') => screen.getByRole('button', { name });
const getClear = () => screen.queryByRole('button', { name: 'Clear the fruit' });

describe('Combobox', () => {
  it('opens from its trigger and selects the clicked item', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<Example onValueChange={onValueChange} />);

    await user.click(getTrigger());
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

  it('closes an open list on Escape, keeps the chips and keeps the key from the parent', async () => {
    const onValueChange = jest.fn();
    const onParentKeyDown = jest.fn();
    const { user } = render(
      <div role="presentation" onKeyDown={(event) => onParentKeyDown(event.key)}>
        <MultipleExample defaultValue={['Apple', 'Cherry']} onValueChange={onValueChange} />
      </div>,
    );

    await user.click(screen.getByRole('combobox', { name: 'Fruits' }));
    await screen.findByRole('listbox');
    await user.keyboard('{Escape}');

    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
    expect(onParentKeyDown).not.toHaveBeenCalledWith('Escape');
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

  it('keeps the value on Escape when the list is closed and lets the key reach the parent', async () => {
    const onValueChange = jest.fn();
    const onParentKeyDown = jest.fn();
    const { user } = render(
      <div role="presentation" onKeyDown={(event) => onParentKeyDown(event.key)}>
        <Example defaultValue="Apple" onValueChange={onValueChange} />
      </div>,
    );

    await user.tab();
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveFocus();
    await user.keyboard('{Escape}');

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveValue('Apple');
    expect(onParentKeyDown).toHaveBeenCalledWith('Escape');
  });

  it('closes an open list on Escape, keeps the value and keeps the key from the parent', async () => {
    const onValueChange = jest.fn();
    const onKeyDown = jest.fn();
    const onParentKeyDown = jest.fn();
    const { user } = render(
      <div role="presentation" onKeyDown={(event) => onParentKeyDown(event.key)}>
        <Combobox items={FRUITS} defaultValue="Apple" onValueChange={onValueChange}>
          <ComboboxInput
            aria-label="Fruit"
            triggerLabel="Show the fruits"
            onKeyDown={(event) => onKeyDown(event.key)}
          />
          <ComboboxContent>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>,
    );

    await user.click(getTrigger());
    await screen.findByRole('listbox');
    await user.keyboard('{Escape}');

    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveValue('Apple');
    expect(onParentKeyDown).not.toHaveBeenCalledWith('Escape');
    expect(onKeyDown).toHaveBeenCalledWith('Escape');
  });

  it('keeps the value of an inline Combobox on Escape', async () => {
    const onValueChange = jest.fn();
    const { user } = render(
      <Combobox items={FRUITS} inline defaultValue="Apple" onValueChange={onValueChange}>
        <ComboboxInput aria-label="Fruit" showTrigger={false} />
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </Combobox>,
    );

    // The list shows inline, so `aria-expanded` is true, but no popup is open
    await user.tab();
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveFocus();
    await user.keyboard('{Escape}');

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('keeps the chips of an inline Combobox on Escape', async () => {
    const onValueChange = jest.fn();
    const { user } = render(
      <Combobox items={FRUITS} inline multiple defaultValue={['Apple']} onValueChange={onValueChange}>
        <ComboboxChips>
          <ComboboxChip removeLabel="Remove Apple">Apple</ComboboxChip>
          <ComboboxChipsInput aria-label="Fruits" />
        </ComboboxChips>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </Combobox>,
    );

    await user.tab();
    expect(screen.getByRole('combobox', { name: 'Fruits' })).toHaveFocus();
    await user.keyboard('{Escape}');

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
  });

  it('names the open button with its own label inside a Field', () => {
    render(
      <Field.Root>
        <Field.Label>Fruit</Field.Label>
        <Combobox items={FRUITS}>
          <ComboboxInput triggerLabel="Show the fruits" />
        </Combobox>
      </Field.Root>,
    );

    expect(screen.getByRole('combobox', { name: 'Fruit' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show the fruits' })).toBeInTheDocument();
  });

  it('keeps the open button out of the Tab order and names it', async () => {
    const { user } = render(
      <>
        <Example />
        <button type="button">After</button>
      </>,
    );

    await user.tab();
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveFocus();
    await user.tab();

    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Show the fruits' })).toBeInTheDocument();
  });

  it('names the clear button', () => {
    render(<Example defaultValue="Apple" />);

    expect(screen.getByRole('button', { name: 'Clear the fruit' })).toBeInTheDocument();
  });

  it('requires a label on each button that can show', () => {
    // @ts-expect-error The open button shows by default and shows only an icon
    const noTriggerLabel: React.ComponentProps<typeof ComboboxInput> = {};
    // @ts-expect-error The clear button shows only an icon
    const noClearLabel: React.ComponentProps<typeof ComboboxInput> = { triggerLabel: 'Show', showClear: true };
    const noTrigger: React.ComponentProps<typeof ComboboxInput> = { showTrigger: false };
    const hasValue = FRUITS.includes('Apple');
    const computedClear: React.ComponentProps<typeof ComboboxInput> = {
      triggerLabel: 'Show',
      showClear: hasValue,
      clearLabel: 'Clear',
    };

    expect([noTriggerLabel, noClearLabel, noTrigger, computedClear]).toHaveLength(4);
  });

  it('opens the list in the given container', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);

    const { user } = render(
      <Combobox items={FRUITS}>
        <ComboboxInput aria-label="Fruit" triggerLabel="Show the fruits" />
        <ComboboxContent container={container}>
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

    await user.click(getTrigger());

    expect(container).toContainElement(await screen.findByRole('listbox'));
    container.remove();
  });

  it('anchors the popup to the chips box through the anchor ref', async () => {
    const { user } = render(<MultipleExample defaultValue={['Apple']} />);

    const chips = document.querySelector<HTMLElement>('[data-slot="combobox-chips"]');

    // jsdom computes no layout, so give the chips box a width. The input keeps a width of 0
    chips!.getBoundingClientRect = () =>
      ({ x: 0, y: 0, top: 0, left: 0, right: 320, bottom: 40, width: 320, height: 40, toJSON: () => ({}) }) as DOMRect;

    await user.click(screen.getByRole('combobox', { name: 'Fruits' }));
    await screen.findByRole('listbox');

    const positioner = document.querySelector<HTMLElement>('[data-slot="combobox-content"]')?.parentElement;

    await waitFor(() => expect(positioner?.style.getPropertyValue('--anchor-width')).toBe('320px'));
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
    expect(chip).toHaveClass('outline-none', 'focus-visible:ring-2');
    // Forced colors drop the ring shadow, so the chip needs its own outline
    expect(chip).toHaveClass('forced-colors:focus-visible:outline-2', 'forced-colors:focus-visible:outline-solid');
  });

  it('requires a remove label on a chip whose remove button can show', () => {
    // @ts-expect-error The remove button shows by default and shows only an icon
    const noLabel: React.ComponentProps<typeof ComboboxChip> = {};
    const noButton: React.ComponentProps<typeof ComboboxChip> = { showRemove: false };
    const canRemove = FRUITS.includes('Apple');
    // @ts-expect-error The remove button can show, so it needs a name
    const computedNoLabel: React.ComponentProps<typeof ComboboxChip> = { showRemove: canRemove };

    expect([noLabel, noButton, computedNoLabel]).toHaveLength(3);
  });

  it('shows no remove button on a chip with showRemove={false}', () => {
    render(
      <Combobox items={FRUITS} multiple defaultValue={['Apple']}>
        <ComboboxChips>
          <ComboboxChip showRemove={false}>Apple</ComboboxChip>
          <ComboboxChipsInput aria-label="Fruits" />
        </ComboboxChips>
      </Combobox>,
    );

    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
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

    await user.click(getInputGroup('Fruit')!);

    expect(await screen.findByRole('option', { name: 'Apple' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveFocus();
  });

  it('shows the focus of the input group in forced colors', () => {
    render(<Example />);

    // Forced colors drop the ring shadow, and the inputs have no border or outline
    expect(getInputGroup('Fruit')).toHaveClass('forced-colors:focus-within:outline-2');
  });

  it('adds no space for the empty text when items match', async () => {
    const { user } = render(<Example />);

    await user.click(getTrigger());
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

  it('keeps its trigger transparent on a press while the list is open', () => {
    render(<Example />);

    // Checks only that the trigger has the class, not that it wins over the ghost Button press in the compiled CSS
    expect(getTrigger()).toHaveClass('data-pressed:bg-transparent', 'aria-expanded:data-pressed:bg-transparent');
  });

  it('shows an icon in the trigger, the clear button and the selected item', async () => {
    // Without a value, the trigger shows and the clear button is not there
    const { unmount } = render(<Example />);

    expect(getTrigger().querySelector('svg')).toBeInTheDocument();
    expect(getClear()).not.toBeInTheDocument();

    unmount();

    // With a value, the clear button takes the place of the trigger, so the list opens from the input
    const { user } = render(<Example defaultValue="Banana" />);

    expect(getClear()?.querySelector('svg')).toBeInTheDocument();

    await user.click(screen.getByRole('combobox', { name: 'Fruit' }));

    expect((await screen.findByRole('option', { name: 'Banana' })).querySelector('svg')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Apple' }).querySelector('svg')).not.toBeInTheDocument();
  });

  it('disables the input and its buttons from the root', () => {
    // Without a value, the trigger shows
    const { unmount } = render(<Example disabled />);

    expect(screen.getByRole('combobox', { name: 'Fruit' })).toBeDisabled();
    expect(getTrigger()).toBeDisabled();

    unmount();

    // With a value, the clear button shows
    render(<Example defaultValue="Banana" disabled />);

    expect(screen.getByRole('combobox', { name: 'Fruit' })).toBeDisabled();
    expect(getClear()).toBeDisabled();
  });

  it('clears the value from the clear button', async () => {
    const onValueChange = jest.fn();
    const { user } = render(<Example defaultValue="Banana" onValueChange={onValueChange} />);

    await user.click(getClear()!);

    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith(null, expect.anything()));
    expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveValue('');
  });

  it('shows the selected value in a trigger with ComboboxValue', async () => {
    const triggerRef = React.createRef<HTMLButtonElement>();

    const { user } = render(
      <Combobox items={FRUITS} defaultValue="Banana">
        <ComboboxTrigger ref={triggerRef} aria-label="Fruit">
          <ComboboxValue />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput aria-label="Search fruits" showTrigger={false} />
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

    // With the input in the popup, the trigger is the combobox
    const trigger = screen.getByRole('combobox', { name: 'Fruit' });

    expect(triggerRef.current).toBe(trigger);
    expect(trigger).toHaveTextContent('Banana');

    await user.click(trigger);
    fireEvent.click(await screen.findByRole('option', { name: 'Cherry' }));

    await waitFor(() => expect(trigger).toHaveTextContent('Cherry'));
  });

  it('names each group of items with its ComboboxLabel', async () => {
    const groups = [
      { value: 'Fruits', items: ['Apple', 'Banana'] },
      { value: 'Vegetables', items: ['Carrot', 'Leek'] },
    ];

    const { user } = render(
      <Combobox items={groups}>
        <ComboboxInput aria-label="Food" triggerLabel="Show the food" />
        <ComboboxContent>
          <ComboboxList>
            {(group: (typeof groups)[number], index: number) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
                {index < groups.length - 1 && <ComboboxSeparator />}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );

    await user.click(getTrigger('Show the food'));

    const fruits = await screen.findByRole('group', { name: 'Fruits' });
    const vegetables = screen.getByRole('group', { name: 'Vegetables' });

    expect(within(fruits).getByRole('option', { name: 'Apple' })).toBeInTheDocument();
    expect(within(vegetables).getByRole('option', { name: 'Leek' })).toBeInTheDocument();

    // A listbox holds only options and groups, so Base UI gives the separator `role="presentation"`
    const separators = document.querySelectorAll('[data-slot="combobox-separator"]');

    expect(separators).toHaveLength(1);
    expect(fruits).toContainElement(separators[0] as HTMLElement);
    expect(separators[0]).toHaveAttribute('role', 'presentation');
  });

  it('forwards its refs', async () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const contentRef = React.createRef<HTMLDivElement>();
    const itemRef = React.createRef<HTMLDivElement>();

    const { user } = render(
      <Combobox items={FRUITS} defaultValue="Apple">
        <ComboboxInput ref={inputRef} aria-label="Fruit" triggerLabel="Show the fruits" />
        <ComboboxContent ref={contentRef}>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} ref={item === 'Apple' ? itemRef : undefined} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );

    expect(inputRef.current).toBe(screen.getByRole('combobox', { name: 'Fruit' }));

    await user.click(getTrigger());

    const option = await screen.findByRole('option', { name: 'Apple' });

    expect(contentRef.current).toContainElement(option);
    expect(itemRef.current).toBe(option);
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
