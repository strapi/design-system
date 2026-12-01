import * as React from 'react';

import { render, screen } from '@testing-library/react';

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from './avatar';

describe('Avatar', () => {
  it('shows the fallback while the image is not loaded', () => {
    render(
      <Avatar>
        <AvatarImage src="/kai.png" alt="Kai Doe" />
        <AvatarFallback>KD</AvatarFallback>
      </Avatar>,
    );

    expect(screen.getByText('KD')).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: 'Kai Doe' })).not.toBeInTheDocument();
  });

  it('sets its size', () => {
    render(
      <Avatar size="lg">
        <AvatarFallback>KD</AvatarFallback>
      </Avatar>,
    );

    expect(screen.getByText('KD').parentElement).toHaveAttribute('data-size', 'lg');
  });

  it('forwards its refs', () => {
    const avatarRef = React.createRef<HTMLSpanElement>();
    const fallbackRef = React.createRef<HTMLSpanElement>();
    const badgeRef = React.createRef<HTMLSpanElement>();
    const groupRef = React.createRef<HTMLDivElement>();
    const countRef = React.createRef<HTMLDivElement>();

    render(
      <AvatarGroup ref={groupRef}>
        <Avatar ref={avatarRef}>
          <AvatarFallback ref={fallbackRef}>KD</AvatarFallback>
          <AvatarBadge ref={badgeRef} />
        </Avatar>
        <AvatarGroupCount ref={countRef}>+3</AvatarGroupCount>
      </AvatarGroup>,
    );

    expect(fallbackRef.current).toBe(screen.getByText('KD'));
    expect(avatarRef.current).toBe(fallbackRef.current?.parentElement);
    expect(badgeRef.current?.dataset.slot).toBe('avatar-badge');
    expect(groupRef.current?.dataset.slot).toBe('avatar-group');
    expect(countRef.current).toBe(screen.getByText('+3'));
  });
});
