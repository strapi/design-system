import * as React from 'react';

import { render, screen } from '@testing-library/react';

import { Label } from './label';
import { RadioGroup, RadioGroupItem } from './radio-group';

describe('Label', () => {
  it('names the control of its htmlFor', () => {
    render(
      <>
        <Label htmlFor="title">Title</Label>
        <input id="title" />
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Title' })).toBeInTheDocument();
  });

  it('fades next to a disabled native input', () => {
    render(
      <>
        <input id="title" className="peer" disabled />
        <Label htmlFor="title">Title</Label>
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Title' })).toBeDisabled();
    expect(screen.getByText('Title')).toHaveClass('peer-disabled:opacity-50');
  });

  it('fades next to a disabled radio, which sets data-disabled and not the disabled attribute', () => {
    render(
      <RadioGroup aria-label="Availability">
        <RadioGroupItem value="central" id="central" disabled />
        <Label htmlFor="central">Central</Label>
      </RadioGroup>,
    );

    expect(screen.getByRole('radio', { name: 'Central' })).toHaveAttribute('data-disabled');
    expect(screen.getByText('Central')).toHaveClass('peer-data-disabled:opacity-50');
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLLabelElement>();

    render(<Label ref={ref}>Title</Label>);

    expect(ref.current).toBe(screen.getByText('Title'));
  });
});
