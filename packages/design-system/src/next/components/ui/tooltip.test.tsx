import * as React from 'react';

import { act, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

describe('Tooltip', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('shows its content when the user hovers the trigger, and hides it on leave', async () => {
    const user = userEvent.setup();

    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>Publish</TooltipTrigger>
          <TooltipContent>Publish the entry in all locales</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );

    expect(screen.queryByText('Publish the entry in all locales')).not.toBeInTheDocument();

    await user.hover(screen.getByRole('button', { name: 'Publish' }));

    expect(await screen.findByText('Publish the entry in all locales')).toBeInTheDocument();

    await user.unhover(screen.getByRole('button', { name: 'Publish' }));

    await waitFor(() => expect(screen.queryByText('Publish the entry in all locales')).not.toBeInTheDocument());
  });

  it('opens 500ms after the pointer enters the trigger', async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>Publish</TooltipTrigger>
          <TooltipContent>Publish the entry in all locales</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );

    await user.hover(screen.getByRole('button', { name: 'Publish' }));

    act(() => jest.advanceTimersByTime(499));
    expect(screen.queryByText('Publish the entry in all locales')).not.toBeInTheDocument();

    act(() => jest.advanceTimersByTime(1));
    expect(screen.getByText('Publish the entry in all locales')).toBeInTheDocument();
  });

  it('shows its content when the trigger gets the keyboard focus', async () => {
    const user = userEvent.setup();

    render(
      <Tooltip>
        <TooltipTrigger>Publish</TooltipTrigger>
        <TooltipContent>Publish the entry in all locales</TooltipContent>
      </Tooltip>,
    );

    await user.tab();

    expect(screen.getByRole('button', { name: 'Publish' })).toHaveFocus();
    expect(await screen.findByText('Publish the entry in all locales')).toBeInTheDocument();
  });

  it('forwards its refs', () => {
    const triggerRef = React.createRef<HTMLButtonElement>();
    const contentRef = React.createRef<HTMLDivElement>();

    render(
      <Tooltip defaultOpen>
        <TooltipTrigger ref={triggerRef}>Publish</TooltipTrigger>
        <TooltipContent ref={contentRef}>Publish the entry in all locales</TooltipContent>
      </Tooltip>,
    );

    expect(triggerRef.current).toBe(screen.getByRole('button', { name: 'Publish' }));
    expect(contentRef.current).toHaveTextContent('Publish the entry in all locales');
  });
});
