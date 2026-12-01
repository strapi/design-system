import * as React from 'react';

import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from './popover';

describe('Popover', () => {
  it('opens from its trigger and shows its content', async () => {
    const user = userEvent.setup();

    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Scheduling options</PopoverContent>
      </Popover>,
    );

    expect(screen.queryByText('Scheduling options')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open' }));

    expect(await screen.findByText('Scheduling options')).toBeInTheDocument();
  });

  it('closes when the user presses Escape', async () => {
    const user = userEvent.setup();

    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Scheduling options</PopoverContent>
      </Popover>,
    );

    expect(screen.getByText('Scheduling options')).toBeInTheDocument();

    await user.keyboard('{Escape}');

    await waitFor(() => expect(screen.queryByText('Scheduling options')).not.toBeInTheDocument());
  });

  it('closes from its close button and returns the focus to its trigger', async () => {
    const user = userEvent.setup();

    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <PopoverClose>Done</PopoverClose>
        </PopoverContent>
      </Popover>,
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.click(await screen.findByRole('button', { name: 'Done' }));

    await waitFor(() => expect(screen.queryByRole('button', { name: 'Done' })).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus();
  });

  it('forwards its refs', () => {
    const triggerRef = React.createRef<HTMLButtonElement>();
    const contentRef = React.createRef<HTMLDivElement>();
    const closeRef = React.createRef<HTMLButtonElement>();

    render(
      <Popover defaultOpen>
        <PopoverTrigger ref={triggerRef}>Open</PopoverTrigger>
        <PopoverContent ref={contentRef}>
          <PopoverClose ref={closeRef}>Done</PopoverClose>
        </PopoverContent>
      </Popover>,
    );

    expect(triggerRef.current).toBe(screen.getByRole('button', { name: 'Open' }));
    expect(contentRef.current).toBe(screen.getByRole('dialog'));
    expect(closeRef.current).toBe(screen.getByRole('button', { name: 'Done' }));
  });
});
