import * as React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

describe('Tabs', () => {
  it('shows the panel of the tab that the user clicks and calls onValueChange with its value', async () => {
    const user = userEvent.setup();
    const onValueChange = jest.fn();

    render(
      <Tabs defaultValue="content" onValueChange={onValueChange}>
        <TabsList aria-label="Settings">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>
        <TabsContent value="content">Content settings</TabsContent>
        <TabsContent value="media">Media settings</TabsContent>
      </Tabs>,
    );

    expect(screen.getByRole('tab', { name: 'Content' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Content settings');

    await user.click(screen.getByRole('tab', { name: 'Media' }));

    expect(screen.getByRole('tab', { name: 'Media' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Media settings');
    expect(onValueChange).toHaveBeenCalledWith('media', expect.anything());
  });

  it('moves the focus with the left and right arrow keys and selects the tab on Enter', async () => {
    const user = userEvent.setup();

    render(
      <Tabs defaultValue="content">
        <TabsList aria-label="Settings">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    await user.tab();
    expect(screen.getByRole('tab', { name: 'Content' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('tab', { name: 'Media' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Content' })).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Enter}');

    expect(screen.getByRole('tab', { name: 'Media' })).toHaveAttribute('aria-selected', 'true');
  });

  it('selects the focused tab right away when the list has activateOnFocus', async () => {
    const user = userEvent.setup();

    render(
      <Tabs defaultValue="content">
        <TabsList aria-label="Settings" activateOnFocus>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    await user.tab();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('tab', { name: 'Media' })).toHaveAttribute('aria-selected', 'true');
  });

  it('moves the focus with the up and down arrow keys when it is vertical', async () => {
    const user = userEvent.setup();

    render(
      <Tabs defaultValue="content" orientation="vertical">
        <TabsList aria-label="Settings">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');

    await user.tab();
    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('tab', { name: 'Media' })).toHaveFocus();
  });

  it('does not select a disabled tab', async () => {
    const user = userEvent.setup();

    render(
      <Tabs defaultValue="content">
        <TabsList aria-label="Settings">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="media" disabled>
            Media
          </TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    await user.click(screen.getByRole('tab', { name: 'Media' }));

    expect(screen.getByRole('tab', { name: 'Content' })).toHaveAttribute('aria-selected', 'true');
  });

  it('gives the list the line variant', () => {
    render(
      <Tabs defaultValue="content">
        <TabsList aria-label="Settings" variant="line">
          <TabsTrigger value="content">Content</TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    expect(screen.getByRole('tablist')).toHaveAttribute('data-variant', 'line');
  });

  it('makes the label of an invalid tab red', () => {
    render(
      <Tabs defaultValue="content">
        <TabsList aria-label="Settings">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="media" data-invalid>
            Media
          </TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    const tab = screen.getByRole('tab', { name: 'Media' });

    expect(tab).toHaveAttribute('data-invalid', 'true');
    expect(tab).toHaveClass('data-[invalid=true]:text-destructive');
  });

  it('forwards its refs', () => {
    const tabsRef = React.createRef<HTMLDivElement>();
    const listRef = React.createRef<HTMLDivElement>();
    const triggerRef = React.createRef<HTMLButtonElement>();
    const contentRef = React.createRef<HTMLDivElement>();

    render(
      <Tabs ref={tabsRef} defaultValue="content">
        <TabsList ref={listRef} aria-label="Settings">
          <TabsTrigger ref={triggerRef} value="content">
            Content
          </TabsTrigger>
        </TabsList>
        <TabsContent ref={contentRef} value="content">
          Content settings
        </TabsContent>
      </Tabs>,
    );

    expect(tabsRef.current).toHaveAttribute('data-slot', 'tabs');
    expect(listRef.current).toBe(screen.getByRole('tablist'));
    expect(triggerRef.current).toBe(screen.getByRole('tab'));
    expect(contentRef.current).toBe(screen.getByRole('tabpanel'));
  });
});
