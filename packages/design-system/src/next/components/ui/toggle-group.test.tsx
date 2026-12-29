import * as React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { ToggleGroup, ToggleGroupItem } from './toggle-group';

describe('ToggleGroup', () => {
  it('presses the item that the user clicks, releases the other one and calls onValueChange', async () => {
    const user = userEvent.setup();
    const onValueChange = jest.fn();

    render(
      <ToggleGroup aria-label="Status" defaultValue={['draft']} onValueChange={onValueChange}>
        <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
        <ToggleGroupItem value="published">Published</ToggleGroupItem>
      </ToggleGroup>,
    );

    expect(screen.getByRole('button', { name: 'Draft' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: 'Published' }));

    expect(screen.getByRole('button', { name: 'Draft' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Published' })).toHaveAttribute('aria-pressed', 'true');
    expect(onValueChange).toHaveBeenCalledWith(['published'], expect.anything());
  });

  it('keeps the type of its values when the caller controls it', async () => {
    type Status = 'draft' | 'published';

    const user = userEvent.setup();

    // `test:ts` fails here if the ToggleGroup loses its `Value` generic
    const Controlled = () => {
      const [value, setValue] = React.useState<Status[]>(['draft']);

      return (
        <ToggleGroup aria-label="Status" value={value} onValueChange={setValue}>
          <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
          <ToggleGroupItem value="published">Published</ToggleGroupItem>
        </ToggleGroup>
      );
    };

    render(<Controlled />);

    await user.click(screen.getByRole('button', { name: 'Published' }));

    expect(screen.getByRole('button', { name: 'Draft' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Published' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('keeps several items pressed when it is multiple', async () => {
    const user = userEvent.setup();

    render(
      <ToggleGroup aria-label="Formatting" multiple defaultValue={['bold']}>
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    );

    await user.click(screen.getByRole('button', { name: 'Italic' }));

    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('moves the focus with the arrow keys', async () => {
    const user = userEvent.setup();

    render(
      <ToggleGroup aria-label="Status">
        <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
        <ToggleGroupItem value="published">Published</ToggleGroupItem>
      </ToggleGroup>,
    );

    await user.tab();
    expect(screen.getByRole('button', { name: 'Draft' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Published' })).toHaveFocus();
  });

  it('moves the focus with the up and down arrow keys when it is vertical', async () => {
    const user = userEvent.setup();

    render(
      <ToggleGroup aria-label="Status" orientation="vertical">
        <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
        <ToggleGroupItem value="published">Published</ToggleGroupItem>
      </ToggleGroup>,
    );

    await user.tab();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('button', { name: 'Published' })).toHaveFocus();
  });

  it('keeps the gap when the caller sets a style', () => {
    render(
      <ToggleGroup aria-label="Status" spacing={0} style={{ '--caller': '1' } as React.CSSProperties}>
        <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
      </ToggleGroup>,
    );

    const group = screen.getByRole('group', { name: 'Status' });

    expect(group.style.getPropertyValue('--gap')).toBe('0');
    expect(group.style.getPropertyValue('--caller')).toBe('1');
  });

  it('does not press an item when the group is disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = jest.fn();

    render(
      <ToggleGroup aria-label="Status" disabled onValueChange={onValueChange}>
        <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
      </ToggleGroup>,
    );

    await user.click(screen.getByRole('button', { name: 'Draft' }));

    expect(screen.getByRole('button', { name: 'Draft' })).toHaveAttribute('aria-pressed', 'false');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('gives its items the variant and the size of the group', () => {
    render(
      <ToggleGroup aria-label="Status" variant="outline" size="sm" spacing={0}>
        <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
      </ToggleGroup>,
    );

    const item = screen.getByRole('button', { name: 'Draft' });

    expect(item).toHaveAttribute('data-variant', 'outline');
    expect(item).toHaveAttribute('data-size', 'sm');
    expect(item).toHaveAttribute('data-spacing', '0');
    expect(item).toHaveClass('border-border', 'h-8');
  });

  it('forwards its refs', () => {
    const groupRef = React.createRef<HTMLDivElement>();
    const itemRef = React.createRef<HTMLButtonElement>();

    render(
      <ToggleGroup ref={groupRef} aria-label="Status">
        <ToggleGroupItem ref={itemRef} value="draft">
          Draft
        </ToggleGroupItem>
      </ToggleGroup>,
    );

    expect(groupRef.current).toHaveAttribute('data-slot', 'toggle-group');
    expect(itemRef.current).toBe(screen.getByRole('button', { name: 'Draft' }));
  });
});
