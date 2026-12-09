import * as React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { RadioGroup, RadioGroupItem } from './radio-group';

describe('RadioGroup', () => {
  it('checks the item that the user clicks and calls onValueChange with its value', async () => {
    const user = userEvent.setup();
    const onValueChange = jest.fn();

    render(
      <RadioGroup aria-label="Availability" defaultValue="central" onValueChange={onValueChange}>
        <RadioGroupItem value="central" aria-label="Central" />
        <RadioGroupItem value="per-space" aria-label="Per space" />
      </RadioGroup>,
    );

    expect(screen.getByRole('radio', { name: 'Central' })).toBeChecked();

    await user.click(screen.getByRole('radio', { name: 'Per space' }));

    expect(screen.getByRole('radio', { name: 'Per space' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Central' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith('per-space', expect.anything());
  });

  it('moves the check with the arrow keys', async () => {
    const user = userEvent.setup();

    render(
      <RadioGroup aria-label="Availability" defaultValue="central">
        <RadioGroupItem value="central" aria-label="Central" />
        <RadioGroupItem value="per-space" aria-label="Per space" />
      </RadioGroup>,
    );

    await user.tab();
    expect(screen.getByRole('radio', { name: 'Central' })).toHaveFocus();

    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('radio', { name: 'Per space' })).toHaveFocus();
    expect(screen.getByRole('radio', { name: 'Per space' })).toBeChecked();
  });

  it('checks a radio card when the user clicks its description', async () => {
    const user = userEvent.setup();

    render(
      <RadioGroup aria-label="Availability" defaultValue="central">
        <label>
          <RadioGroupItem value="central" />
          <span>Central</span>
          <span>The documents are shared by every space.</span>
        </label>
        <label>
          <RadioGroupItem value="per-space" />
          <span>Per space</span>
          <span>Each space has its own documents.</span>
        </label>
      </RadioGroup>,
    );

    await user.click(screen.getByText('Each space has its own documents.'));

    expect(screen.getByRole('radio', { name: /Per space/ })).toBeChecked();
  });

  it('does not check a disabled item', async () => {
    const user = userEvent.setup();

    render(
      <RadioGroup aria-label="Availability" defaultValue="central">
        <RadioGroupItem value="central" aria-label="Central" />
        <RadioGroupItem value="per-space" aria-label="Per space" disabled />
      </RadioGroup>,
    );

    await user.click(screen.getByRole('radio', { name: 'Per space' }));

    expect(screen.getByRole('radio', { name: 'Central' })).toBeChecked();
  });

  it('makes the visible radio of a disabled item look disabled', () => {
    render(
      <RadioGroup aria-label="Availability">
        <RadioGroupItem value="central" aria-label="Central" disabled />
      </RadioGroup>,
    );

    const radio = screen.getByRole('radio', { name: 'Central' });

    expect(radio).toHaveAttribute('data-disabled');
    expect(radio).toHaveClass('data-disabled:cursor-not-allowed', 'data-disabled:opacity-50');
  });

  it('shows only its own focus ring, without the outline of the old DS', () => {
    render(
      <RadioGroup aria-label="Availability">
        <RadioGroupItem value="central" aria-label="Central" />
      </RadioGroup>,
    );

    // Only `!` beats the global `:focus-visible` outline of the old DS, as on the inputs
    expect(screen.getByRole('radio', { name: 'Central' })).toHaveClass('outline-none!');
  });

  it('forwards its refs', () => {
    const groupRef = React.createRef<HTMLDivElement>();
    const itemRef = React.createRef<HTMLSpanElement>();

    render(
      <RadioGroup ref={groupRef} aria-label="Availability">
        <RadioGroupItem ref={itemRef} value="central" aria-label="Central" />
      </RadioGroup>,
    );

    expect(groupRef.current).toBe(screen.getByRole('radiogroup'));
    expect(itemRef.current).toBe(screen.getByRole('radio'));
  });
});
