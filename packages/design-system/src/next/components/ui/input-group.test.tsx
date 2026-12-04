import * as React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './input-group';

describe('InputGroup', () => {
  it('shows its addons next to the input', () => {
    render(
      <InputGroup aria-label="Website">
        <InputGroupInput aria-label="Domain" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );

    const group = screen.getByRole('group', { name: 'Website' });

    expect(group).toContainElement(screen.getByRole('textbox', { name: 'Domain' }));
    expect(group).toHaveTextContent('https://');
    expect(group).toHaveTextContent('.com');
  });

  it('takes the text that the user types', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <InputGroup>
        <InputGroupInput aria-label="Search" onChange={onChange} />
      </InputGroup>,
    );

    const input = screen.getByRole('textbox', { name: 'Search' });

    await user.type(input, 'button');

    expect(input).toHaveValue('button');
    expect(onChange).toHaveBeenCalled();
  });

  it('takes text on many lines with a textarea', async () => {
    const user = userEvent.setup();

    render(
      <InputGroup>
        <InputGroupTextarea aria-label="Message" />
      </InputGroup>,
    );

    const textarea = screen.getByRole('textbox', { name: 'Message' });

    await user.type(textarea, 'Hello{Enter}World');

    expect(textarea).toHaveValue('Hello\nWorld');
  });

  it('focuses the input when the user clicks an addon', async () => {
    const user = userEvent.setup();

    render(
      <InputGroup>
        <InputGroupInput aria-label="Domain" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );

    await user.click(screen.getByText('https://'));

    expect(screen.getByRole('textbox', { name: 'Domain' })).toHaveFocus();
  });

  it('runs the button of an addon, without focusing the input', async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();

    render(
      <InputGroup>
        <InputGroupInput aria-label="Search" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={onClick}>Clear</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    );

    await user.click(screen.getByRole('button', { name: 'Clear' }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('textbox', { name: 'Search' })).not.toHaveFocus();
  });

  it('does not submit the form when the user clicks a button of an addon', () => {
    const onSubmit = jest.fn((event: React.FormEvent) => event.preventDefault());

    render(
      <form onSubmit={onSubmit}>
        <InputGroup>
          <InputGroupInput aria-label="Search" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Clear</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>,
    );

    // Not `user.click`: test/env-setup.js mocks PointerEvent with a plain Event, so jsdom never submits the form
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the form with a button of type submit', () => {
    const onSubmit = jest.fn((event: React.FormEvent) => event.preventDefault());

    render(
      <form onSubmit={onSubmit}>
        <InputGroup>
          <InputGroupInput aria-label="Search" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton type="submit">Search</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>,
    );

    // Not `user.click`: test/env-setup.js mocks PointerEvent with a plain Event, so jsdom never submits the form
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('forwards the ref of each part', () => {
    const groupRef = React.createRef<HTMLDivElement>();
    const addonRef = React.createRef<HTMLDivElement>();
    const buttonRef = React.createRef<HTMLButtonElement>();
    const textRef = React.createRef<HTMLSpanElement>();
    const inputRef = React.createRef<HTMLInputElement>();
    const textareaRef = React.createRef<HTMLTextAreaElement>();

    render(
      <>
        <InputGroup ref={groupRef} aria-label="Search group">
          <InputGroupInput ref={inputRef} aria-label="Search" />
          <InputGroupAddon ref={addonRef} aria-label="Search addon">
            <InputGroupText ref={textRef}>Find</InputGroupText>
            <InputGroupButton ref={buttonRef}>Clear</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea ref={textareaRef} aria-label="Message" />
        </InputGroup>
      </>,
    );

    expect(groupRef.current).toBe(screen.getByRole('group', { name: 'Search group' }));
    expect(addonRef.current).toBe(screen.getByRole('group', { name: 'Search addon' }));
    expect(textRef.current).toBe(screen.getByText('Find'));
    expect(buttonRef.current).toBe(screen.getByRole('button', { name: 'Clear' }));
    expect(inputRef.current).toBe(screen.getByRole('textbox', { name: 'Search' }));
    expect(textareaRef.current).toBe(screen.getByRole('textbox', { name: 'Message' }));
  });

  it('merges its className with the default classes', () => {
    render(
      <InputGroup aria-label="Search group" className="h-10">
        <InputGroupInput aria-label="Search" />
      </InputGroup>,
    );

    const group = screen.getByRole('group', { name: 'Search group' });

    expect(group).toHaveClass('h-10', 'w-full');
    expect(group).not.toHaveClass('h-9');
  });

  it('ignores the user when the input is disabled', async () => {
    const user = userEvent.setup();

    render(
      <InputGroup data-disabled="true">
        <InputGroupInput aria-label="Search" disabled />
        <InputGroupAddon>
          <InputGroupText>Find</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );

    const input = screen.getByRole('textbox', { name: 'Search' });

    await user.click(screen.getByText('Find'));
    await user.type(input, 'button');

    expect(input).toBeDisabled();
    expect(input).not.toHaveFocus();
    expect(input).toHaveValue('');
  });

  it('ignores the user when the textarea is disabled', async () => {
    const user = userEvent.setup();

    render(
      <InputGroup>
        <InputGroupTextarea aria-label="Message" disabled />
      </InputGroup>,
    );

    const textarea = screen.getByRole('textbox', { name: 'Message' });

    await user.type(textarea, 'Hello');

    expect(textarea).toBeDisabled();
    expect(textarea).toHaveValue('');
  });

  it('is invalid when aria-invalid is set on the control', () => {
    render(
      <>
        <InputGroup>
          <InputGroupInput aria-label="Search" aria-invalid />
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea aria-label="Message" aria-invalid />
        </InputGroup>
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Search' })).toBeInvalid();
    expect(screen.getByRole('textbox', { name: 'Message' })).toBeInvalid();
  });
});
