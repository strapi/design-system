import * as React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from './field';
import { RadioGroup, RadioGroupItem } from './radio-group';

describe('Field', () => {
  it('renders a group with the slot and the orientation that the styles select', () => {
    render(<Field orientation="horizontal" aria-label="Central" />);

    const field = screen.getByRole('group', { name: 'Central' });

    expect(field).toHaveAttribute('data-slot', 'field');
    expect(field).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('is vertical by default', () => {
    render(<Field aria-label="Central" />);

    expect(screen.getByRole('group', { name: 'Central' })).toHaveAttribute('data-orientation', 'vertical');
  });

  it('gives a FieldLabel with htmlFor as the name of a RadioGroupItem', () => {
    render(
      <RadioGroup aria-label="Availability">
        <Field orientation="horizontal">
          <RadioGroupItem value="central" id="central" />
          <FieldLabel htmlFor="central">Central</FieldLabel>
        </Field>
      </RadioGroup>,
    );

    expect(screen.getByRole('radio', { name: 'Central' })).toBeInTheDocument();
  });

  it('checks the RadioGroupItem of a choice card when the user clicks its description', async () => {
    const user = userEvent.setup();

    render(
      <RadioGroup aria-label="Availability" defaultValue="central">
        <FieldLabel htmlFor="central">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Central</FieldTitle>
              <FieldDescription>Every space shares the same documents.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="central" id="central" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="per-space">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Per space</FieldTitle>
              <FieldDescription>Each space has its own documents.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="per-space" id="per-space" />
          </Field>
        </FieldLabel>
      </RadioGroup>,
    );

    await user.click(screen.getByText('Each space has its own documents.'));

    expect(screen.getByRole('radio', { name: /Per space/ })).toBeChecked();
  });

  it('names a fieldset with its FieldLegend', () => {
    render(
      <FieldSet>
        <FieldLegend>Availability</FieldLegend>
      </FieldSet>,
    );

    expect(screen.getByRole('group', { name: 'Availability' })).toHaveAttribute('data-slot', 'field-set');
    expect(screen.getByText('Availability')).toHaveAttribute('data-variant', 'legend');
  });

  it('marks each part with the slot that the styles select', () => {
    render(
      <FieldGroup>
        <FieldContent>
          <FieldLabel>Label</FieldLabel>
          <FieldTitle>Title</FieldTitle>
          <FieldDescription>Description</FieldDescription>
        </FieldContent>
        <FieldSeparator>Or</FieldSeparator>
      </FieldGroup>,
    );

    expect(screen.getByText('Label')).toHaveAttribute('data-slot', 'field-label');
    expect(screen.getByText('Title')).toHaveAttribute('data-slot', 'field-label');
    expect(screen.getByText('Description')).toHaveAttribute('data-slot', 'field-description');
    expect(screen.getByText('Description').parentElement).toHaveAttribute('data-slot', 'field-content');
    expect(screen.getByText('Or')).toHaveAttribute('data-slot', 'field-separator-content');
    expect(screen.getByText('Or').parentElement).toHaveAttribute('data-slot', 'field-separator');
    expect(screen.getByRole('separator').parentElement?.parentElement).toHaveAttribute('data-slot', 'field-group');
  });

  it('forwards its refs', () => {
    const refs = {
      field: React.createRef<HTMLDivElement>(),
      content: React.createRef<HTMLDivElement>(),
      label: React.createRef<HTMLLabelElement>(),
      title: React.createRef<HTMLDivElement>(),
      description: React.createRef<HTMLParagraphElement>(),
      error: React.createRef<HTMLDivElement>(),
      group: React.createRef<HTMLDivElement>(),
      legend: React.createRef<HTMLLegendElement>(),
      separator: React.createRef<HTMLDivElement>(),
      set: React.createRef<HTMLFieldSetElement>(),
    };

    render(
      <FieldSet ref={refs.set}>
        <FieldLegend ref={refs.legend}>Legend</FieldLegend>
        <FieldGroup ref={refs.group}>
          <Field ref={refs.field}>
            <FieldContent ref={refs.content}>
              <FieldLabel ref={refs.label}>Label</FieldLabel>
              <FieldTitle ref={refs.title}>Title</FieldTitle>
              <FieldDescription ref={refs.description}>Description</FieldDescription>
              <FieldError ref={refs.error}>Error</FieldError>
            </FieldContent>
          </Field>
          <FieldSeparator ref={refs.separator} />
        </FieldGroup>
      </FieldSet>,
    );

    expect(refs.set.current?.tagName).toBe('FIELDSET');
    expect(refs.legend.current).toBe(screen.getByText('Legend'));
    expect(refs.group.current).toHaveAttribute('data-slot', 'field-group');
    expect(refs.field.current).toHaveAttribute('data-slot', 'field');
    expect(refs.content.current).toHaveAttribute('data-slot', 'field-content');
    expect(refs.label.current).toBe(screen.getByText('Label'));
    expect(refs.title.current).toBe(screen.getByText('Title'));
    expect(refs.description.current).toBe(screen.getByText('Description'));
    expect(refs.error.current).toBe(screen.getByRole('alert'));
    expect(refs.separator.current).toHaveAttribute('data-slot', 'field-separator');
  });
});

describe('FieldError', () => {
  it('shows its children in an alert', () => {
    render(<FieldError errors={[{ message: 'Ignored' }]}>Pick an option</FieldError>);

    expect(screen.getByRole('alert')).toHaveTextContent('Pick an option');
    expect(screen.getByRole('alert')).toHaveAttribute('data-slot', 'field-error');
  });

  it('shows one error as text', () => {
    render(<FieldError errors={[{ message: 'Pick an option' }]} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Pick an option');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('shows several errors as a list', () => {
    render(<FieldError errors={[{ message: 'Pick an option' }, { message: 'The option is not available' }]} />);

    const items = screen.getAllByRole('listitem');

    expect(items.map((item) => item.textContent)).toEqual(['Pick an option', 'The option is not available']);
  });

  it('shows a repeated error once', () => {
    render(<FieldError errors={[{ message: 'Pick an option' }, { message: 'Pick an option' }]} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Pick an option');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('skips an empty error in the list', () => {
    render(
      <FieldError errors={[{ message: 'Pick an option' }, undefined, { message: 'The option is not available' }]} />,
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('renders nothing without errors', () => {
    const { container } = render(<FieldError errors={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing without errors and children', () => {
    const { container } = render(<FieldError />);

    expect(container).toBeEmptyDOMElement();
  });
});
