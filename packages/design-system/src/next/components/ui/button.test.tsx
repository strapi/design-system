import * as React from 'react';

import { render, screen } from '@testing-library/react';

import { Button } from './button';

describe('Button', () => {
  it('renders and forwards its props', () => {
    render(
      <Button type="submit" aria-describedby="hint">
        Save
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('aria-describedby', 'hint');
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLButtonElement>();

    render(<Button ref={ref}>Save</Button>);

    expect(ref.current).toBe(screen.getByRole('button'));
  });

  it('gives the sm size the text-xs step', () => {
    render(<Button size="sm">Save</Button>);

    const button = screen.getByRole('button');

    expect(button).toHaveClass('text-xs');
    expect(button).not.toHaveClass('text-sm');
  });
});

describe('Button cursor', () => {
  it('shows a pointer on a Button that is not disabled', () => {
    render(<Button>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveClass('not-data-disabled:cursor-pointer');
    expect(button).not.toHaveAttribute('data-disabled');
  });

  it.each([
    ['disabled', { disabled: true }],
    ['focusableWhenDisabled', { disabled: true, focusableWhenDisabled: true }],
  ])('shows no pointer on a Button with %s', (_, props) => {
    render(<Button {...props}>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveAttribute('data-disabled');
    // A focusable disabled Button still gets pointer events, so a plain cursor-pointer would show on it
    expect(button.className).not.toMatch(/(^|\s)cursor-pointer(\s|$)/);
  });
});

describe('Button motion and weight', () => {
  it('animates only its colours, at 120 ms with the easeOutQuad curve, when motion is allowed', () => {
    render(<Button>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveClass(
      'motion-safe:transition-colors',
      'motion-safe:duration-120',
      'motion-safe:ease-[cubic-bezier(0.25,0.46,0.45,0.94)]',
    );
    // The initial transition-property is `all`, so a duration without motion-safe animates every property
    expect(button.className).not.toMatch(/(^|\s)(transition-all|duration-\S+|ease-\S+)(\s|$)/);
    expect(button.className).not.toMatch(/filter|brightness/);
  });

  it('does not move on press', () => {
    render(<Button>Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' }).className).not.toMatch(/translate/);
  });

  it('uses the semibold weight', () => {
    render(<Button>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveClass('font-semibold');
  });
});

describe('Button variant colours', () => {
  it.each([
    [
      'default',
      [
        'bg-button-primary',
        'text-primary-foreground',
        'hover:bg-[color-mix(in_srgb,var(--button-primary),white_20%)]',
        'active:bg-[color-mix(in_srgb,var(--button-primary),white_10%)]',
      ],
    ],
    [
      'destructive',
      [
        'bg-destructive',
        'text-background',
        'hover:bg-[color-mix(in_srgb,var(--destructive),white_20%)]',
        'active:bg-[color-mix(in_srgb,var(--destructive),white_10%)]',
      ],
    ],
    [
      'success',
      [
        'bg-success',
        'text-background',
        'hover:bg-[color-mix(in_srgb,var(--success),white_20%)]',
        'active:bg-[color-mix(in_srgb,var(--success),white_10%)]',
        'focus-visible:border-success/40',
        'focus-visible:ring-success/20',
        'dark:focus-visible:ring-success/40',
      ],
    ],
    [
      'secondary',
      [
        'border-secondary-foreground/25',
        'bg-secondary',
        'text-secondary-foreground',
        'hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]',
        'active:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_10%)]',
      ],
    ],
    ['outline', ['hover:bg-muted', 'active:bg-input', 'dark:hover:bg-input/50', 'dark:active:bg-input/70']],
    ['ghost', ['hover:bg-foreground/5', 'active:bg-foreground/10']],
    [
      'ghost-destructive',
      [
        'hover:bg-destructive/5',
        'active:bg-destructive/8',
        'dark:hover:bg-destructive/10',
        'dark:active:bg-destructive/15',
      ],
    ],
  ] as const)('gives the %s variant its rest, hover and press colours', (variant, classes) => {
    render(<Button variant={variant}>Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(...classes);
  });

  it('keeps the hover look of the link variant on press', () => {
    render(<Button variant="link">Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' }).className).not.toMatch(/(^|\s|:)active:/);
  });

  // An open trigger keeps the hover colour, and a press on it still shows
  it.each([
    [
      'outline',
      [
        'aria-expanded:bg-muted',
        'aria-expanded:active:bg-input',
        'dark:aria-expanded:bg-input/50',
        'dark:aria-expanded:active:bg-input/70',
      ],
    ],
    [
      'secondary',
      [
        'aria-expanded:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]',
        'aria-expanded:active:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_10%)]',
      ],
    ],
    ['ghost', ['aria-expanded:bg-foreground/5', 'aria-expanded:active:bg-foreground/10']],
    [
      'ghost-destructive',
      [
        'aria-expanded:bg-destructive/5',
        'aria-expanded:active:bg-destructive/8',
        'dark:aria-expanded:bg-destructive/10',
        'dark:aria-expanded:active:bg-destructive/15',
      ],
    ],
  ] as const)('gives an open %s trigger its hover colour and its press colour', (variant, classes) => {
    render(
      <Button variant={variant} aria-expanded>
        Open
      </Button>,
    );

    expect(screen.getByRole('button', { name: 'Open' })).toHaveClass(...classes);
  });
});

describe('Button padding', () => {
  it.each(['default', 'sm', 'lg'] as const)('gives the %s size the padding and gap of the old Button', (size) => {
    render(<Button size={size}>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveClass('px-4', 'gap-2');
    expect(button.className).not.toMatch(/has-data-\[icon=/);
  });
});
