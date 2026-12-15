import * as React from 'react';

import { render, screen } from '@testing-library/react';

import { Separator } from './separator';

describe('Separator', () => {
  it('sizes each orientation with the shadcn variants', () => {
    render(<Separator />);

    const separator = screen.getByRole('separator');

    expect(separator).toHaveClass('data-horizontal:h-px', 'data-vertical:w-px');
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLDivElement>();

    render(<Separator ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('separator'));
  });
});
