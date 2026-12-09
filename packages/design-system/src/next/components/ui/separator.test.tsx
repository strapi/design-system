import * as React from 'react';

import { render, screen } from '@testing-library/react';

import { Separator } from './separator';

describe('Separator', () => {
  it('is horizontal by default, which the styles select with data-orientation', () => {
    render(<Separator />);

    const separator = screen.getByRole('separator');

    expect(separator).toHaveAttribute('aria-orientation', 'horizontal');
    expect(separator).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('marks a vertical separator with data-orientation', () => {
    render(<Separator orientation="vertical" />);

    expect(screen.getByRole('separator')).toHaveAttribute('data-orientation', 'vertical');
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLDivElement>();

    render(<Separator ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('separator'));
  });
});
