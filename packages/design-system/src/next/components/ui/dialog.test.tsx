import * as React from 'react';

import { render, screen, waitFor } from '@test/utils';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';

describe('Dialog', () => {
  it('opens from its trigger and closes from its close button', async () => {
    const { user } = render(
      <Dialog>
        <DialogTrigger>Delete</DialogTrigger>
        <DialogContent closeLabel="Close the dialog">
          <DialogTitle>Delete the space?</DialogTitle>
          <DialogDescription>You cannot undo this action.</DialogDescription>
        </DialogContent>
      </Dialog>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delete' }));

    const dialog = screen.getByRole('dialog', { name: 'Delete the space?' });

    expect(dialog).toHaveAccessibleDescription('You cannot undo this action.');

    await user.click(screen.getByRole('button', { name: 'Close the dialog' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes when the user presses Escape', async () => {
    const onOpenChange = jest.fn();
    const { user } = render(
      <Dialog defaultOpen onOpenChange={onOpenChange}>
        <DialogContent closeLabel="Close">
          <DialogTitle>Delete the space?</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    expect(screen.getByRole('dialog', { name: 'Delete the space?' })).toBeInTheDocument();

    await user.keyboard('{Escape}');

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
  });

  it('closes from a DialogClose in the footer', async () => {
    const { user } = render(
      <Dialog defaultOpen>
        <DialogContent closeLabel="Close">
          <DialogTitle>Delete the space?</DialogTitle>
          <DialogFooter>
            <DialogClose>Cancel</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole('button', { name: 'Cancel' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('shows no close button with showCloseButton={false}', () => {
    render(
      <Dialog defaultOpen>
        <DialogContent showCloseButton={false}>
          <DialogTitle>Delete the space?</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders a footer close button with its label when showCloseButton is true', async () => {
    const { user } = render(
      <Dialog defaultOpen>
        <DialogContent showCloseButton={false}>
          <DialogTitle>Delete the space?</DialogTitle>
          <DialogFooter showCloseButton closeLabel="Dismiss" />
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole('button', { name: 'Dismiss' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('renders no footer close button by default', () => {
    render(
      <Dialog defaultOpen>
        <DialogContent showCloseButton={false}>
          <DialogTitle>Delete the space?</DialogTitle>
          <DialogFooter />
        </DialogContent>
      </Dialog>,
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('requires a label on each close button that can show', () => {
    // @ts-expect-error The close button shows by default and shows only an icon
    const noContentLabel: React.ComponentProps<typeof DialogContent> = {};
    const noContentButton: React.ComponentProps<typeof DialogContent> = { showCloseButton: false };
    const canClose = ['Delete'].includes('Delete');
    // @ts-expect-error The close button can show, so it needs a name
    const computedNoContentLabel: React.ComponentProps<typeof DialogContent> = { showCloseButton: canClose };
    // @ts-expect-error The footer close button has no text without a label
    const noFooterLabel: React.ComponentProps<typeof DialogFooter> = { showCloseButton: true };
    const noFooterButton: React.ComponentProps<typeof DialogFooter> = {};

    expect([noContentLabel, noContentButton, computedNoContentLabel, noFooterLabel, noFooterButton]).toHaveLength(5);
  });

  it('sets the data-slot of each part', () => {
    render(
      <Dialog defaultOpen>
        <DialogTrigger>Delete</DialogTrigger>
        <DialogContent closeLabel="Close">
          <DialogHeader>
            <DialogTitle>Delete the space?</DialogTitle>
            <DialogDescription>You cannot undo this action.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose>Cancel</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );

    expect(screen.getByText('Delete')).toHaveAttribute('data-slot', 'dialog-trigger');
    expect(screen.getByRole('dialog')).toHaveAttribute('data-slot', 'dialog-content');
    expect(screen.getByRole('heading', { name: 'Delete the space?' })).toHaveAttribute('data-slot', 'dialog-title');
    expect(screen.getByText('You cannot undo this action.')).toHaveAttribute('data-slot', 'dialog-description');
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveAttribute('data-slot', 'dialog-close');
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('data-slot', 'dialog-close');
    expect(document.querySelectorAll('[data-slot="dialog-overlay"]')).toHaveLength(1);
    expect(document.querySelectorAll('[data-slot="dialog-header"]')).toHaveLength(1);
    expect(document.querySelectorAll('[data-slot="dialog-footer"]')).toHaveLength(1);
  });

  it('puts the dialog and its overlay on the overlay layer of the old DS', () => {
    render(
      <Dialog defaultOpen>
        <DialogContent closeLabel="Close">
          <DialogTitle>Delete the space?</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    const overlay = document.querySelector('[data-slot="dialog-overlay"]');
    const content = screen.getByRole('dialog');

    expect(overlay).toHaveClass('z-(--z-index-overlay)');
    expect(overlay).not.toHaveClass('z-50');
    expect(content).toHaveClass('z-(--z-index-overlay)');
    expect(content).not.toHaveClass('z-50');
  });

  it('keeps a 16px gap to the viewport edges, with a 10px rem', () => {
    render(
      <Dialog defaultOpen>
        <DialogContent closeLabel="Close">
          <DialogTitle>Delete the space?</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    const content = screen.getByRole('dialog');

    expect(content).toHaveClass('max-w-[calc(100%-3.2rem)]', 'sm:max-w-md');
    expect(content).not.toHaveClass('max-w-[calc(100%-2rem)]');
  });

  it('forwards its refs', () => {
    const triggerRef = React.createRef<HTMLButtonElement>();
    const contentRef = React.createRef<HTMLDivElement>();
    const headerRef = React.createRef<HTMLDivElement>();
    const titleRef = React.createRef<HTMLHeadingElement>();
    const descriptionRef = React.createRef<HTMLParagraphElement>();
    const footerRef = React.createRef<HTMLDivElement>();
    const closeRef = React.createRef<HTMLButtonElement>();

    render(
      <Dialog defaultOpen>
        <DialogTrigger ref={triggerRef}>Delete</DialogTrigger>
        <DialogContent ref={contentRef} closeLabel="Close">
          <DialogHeader ref={headerRef}>
            <DialogTitle ref={titleRef}>Delete the space?</DialogTitle>
            <DialogDescription ref={descriptionRef}>You cannot undo this action.</DialogDescription>
          </DialogHeader>
          <DialogFooter ref={footerRef}>
            <DialogClose ref={closeRef}>Cancel</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );

    expect(triggerRef.current).toBe(screen.getByText('Delete'));
    expect(contentRef.current).toBe(screen.getByRole('dialog'));
    expect(headerRef.current).toHaveAttribute('data-slot', 'dialog-header');
    expect(titleRef.current).toBe(screen.getByRole('heading', { name: 'Delete the space?' }));
    expect(descriptionRef.current).toBe(screen.getByText('You cannot undo this action.'));
    expect(footerRef.current).toHaveAttribute('data-slot', 'dialog-footer');
    expect(closeRef.current).toBe(screen.getByRole('button', { name: 'Cancel' }));
  });
});
