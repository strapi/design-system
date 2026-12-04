import * as React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { Input } from './input';

describe('Input', () => {
  it('takes the text that the user types', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(<Input aria-label="Email" type="email" onChange={onChange} />);

    const input = screen.getByRole('textbox', { name: 'Email' });

    await user.type(input, 'name@example.com');

    expect(input).toHaveValue('name@example.com');
    expect(input).toHaveAttribute('type', 'email');
    expect(onChange).toHaveBeenCalled();
  });

  it('takes its name from a label', () => {
    render(
      <>
        <label htmlFor="email">Email</label>
        <Input id="email" />
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLInputElement>();

    render(<Input ref={ref} aria-label="Email" />);

    expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Email' }));
  });

  it('merges its className with the default classes', () => {
    render(<Input aria-label="Email" className="h-10" />);

    const input = screen.getByRole('textbox', { name: 'Email' });

    expect(input).toHaveClass('h-10', 'w-full');
    expect(input).not.toHaveClass('h-9');
  });

  it('ignores the user when it is disabled', async () => {
    const user = userEvent.setup();

    render(<Input aria-label="Email" disabled />);

    const input = screen.getByRole('textbox', { name: 'Email' });

    await user.type(input, 'name@example.com');

    expect(input).toBeDisabled();
    expect(input).toHaveValue('');
  });

  it('is invalid when aria-invalid is set', () => {
    render(<Input aria-label="Email" aria-invalid />);

    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInvalid();
  });
});
