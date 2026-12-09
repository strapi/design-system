import * as React from 'react';

import { render, screen } from '@testing-library/react';

import { Separator } from './separator';

describe('Separator', () => {
  it('sizes each orientation with data-orientation, which Base UI writes', () => {
    render(<Separator />);

    const separator = screen.getByRole('separator');

    expect(separator).toHaveClass('data-[orientation=horizontal]:h-px', 'data-[orientation=vertical]:w-px');
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLDivElement>();

    render(<Separator ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('separator'));
  });
});
