import * as React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { Toggle } from './toggle';

describe('Toggle', () => {
  it('toggles its pressed state when the user clicks it and calls onPressedChange', async () => {
    const user = userEvent.setup();
    const onPressedChange = jest.fn();

    render(<Toggle onPressedChange={onPressedChange}>Bold</Toggle>);

    const toggle = screen.getByRole('button', { name: 'Bold' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(onPressedChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLButtonElement>();

    render(<Toggle ref={ref}>Bold</Toggle>);

    expect(ref.current).toBe(screen.getByRole('button', { name: 'Bold' }));
  });
});
