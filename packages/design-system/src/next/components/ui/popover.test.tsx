import * as React from 'react';

import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from './popover';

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

  it('closes when the user presses Escape and returns the focus to its trigger', async () => {
    const user = userEvent.setup();

    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Scheduling options</PopoverContent>
      </Popover>,
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await screen.findByText('Scheduling options');
    await user.keyboard('{Escape}');

    await waitFor(() => expect(screen.queryByText('Scheduling options')).not.toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus();
  });

  it('names and describes its dialog from the title and the description', () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Schedule</PopoverTitle>
            <PopoverDescription>Pick a date to publish the entry.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>,
    );

    expect(screen.getByRole('dialog', { name: 'Schedule' })).toHaveAccessibleDescription(
      'Pick a date to publish the entry.',
    );
  });

  it('forwards its refs', () => {
    const triggerRef = React.createRef<HTMLButtonElement>();
    const contentRef = React.createRef<HTMLDivElement>();
    const headerRef = React.createRef<HTMLDivElement>();
    const titleRef = React.createRef<HTMLHeadingElement>();
    const descriptionRef = React.createRef<HTMLParagraphElement>();

    render(
      <Popover defaultOpen>
        <PopoverTrigger ref={triggerRef}>Open</PopoverTrigger>
        <PopoverContent ref={contentRef}>
          <PopoverHeader ref={headerRef}>
            <PopoverTitle ref={titleRef}>Schedule</PopoverTitle>
            <PopoverDescription ref={descriptionRef}>Pick a date.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>,
    );

    expect(triggerRef.current).toBe(screen.getByRole('button', { name: 'Open' }));
    expect(contentRef.current).toBe(screen.getByRole('dialog'));
    expect(titleRef.current).toBe(screen.getByRole('heading', { name: 'Schedule' }));
    expect(descriptionRef.current).toBe(screen.getByText('Pick a date.'));
    expect(headerRef.current).toContainElement(titleRef.current);
  });
});
