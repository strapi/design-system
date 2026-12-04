import * as React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { Textarea } from './textarea';

describe('Textarea', () => {
  it('takes the text that the user types, on many lines', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(<Textarea aria-label="Message" onChange={onChange} />);

    const textarea = screen.getByRole('textbox', { name: 'Message' });

    await user.type(textarea, 'Hello{Enter}World');

    expect(textarea).toHaveValue('Hello\nWorld');
    expect(onChange).toHaveBeenCalled();
  });

  it('takes its name from a label', () => {
    render(
      <>
        <label htmlFor="message">Message</label>
        <Textarea id="message" />
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Message' })).toBeInTheDocument();
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLTextAreaElement>();

    render(<Textarea ref={ref} aria-label="Message" />);

    expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Message' }));
  });

  it('merges its className with the default classes', () => {
    render(<Textarea aria-label="Message" className="min-h-24" />);

    const textarea = screen.getByRole('textbox', { name: 'Message' });

    expect(textarea).toHaveClass('min-h-24', 'w-full');
    expect(textarea).not.toHaveClass('min-h-16');
  });

  it('ignores the user when it is disabled', async () => {
    const user = userEvent.setup();

    render(<Textarea aria-label="Message" disabled />);

    const textarea = screen.getByRole('textbox', { name: 'Message' });

    await user.type(textarea, 'Hello');

    expect(textarea).toBeDisabled();
    expect(textarea).toHaveValue('');
  });

  it('is invalid when aria-invalid is set', () => {
    render(<Textarea aria-label="Message" aria-invalid />);

    expect(screen.getByRole('textbox', { name: 'Message' })).toBeInvalid();
  });
});
