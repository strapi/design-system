import * as React from 'react';

import { render, screen } from '@testing-library/react';

import { Badge } from './badge';

describe('Badge', () => {
  it('renders its text in a span', () => {
    render(<Badge>Draft</Badge>);

    expect(screen.getByText('Draft').tagName).toBe('SPAN');
  });

  it('renders the element of its render prop', () => {
    render(<Badge render={<a href="/releases">Releases</a>} />);

    expect(screen.getByRole('link', { name: 'Releases' })).toHaveAttribute('href', '/releases');
  });

  it('marks a link with the badge slot, which the link reset of the stylesheet selects', () => {
    render(<Badge render={<a href="/releases">Releases</a>} />);

    expect(screen.getByRole('link', { name: 'Releases' })).toHaveAttribute('data-slot', 'badge');
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLSpanElement>();

    render(<Badge ref={ref}>Draft</Badge>);

    expect(ref.current).toBe(screen.getByText('Draft'));
  });
});
