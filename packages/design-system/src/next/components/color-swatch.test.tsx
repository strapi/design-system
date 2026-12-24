import * as React from 'react';

import { render, screen } from '@test/utils';

import { ColorSwatch, ColorSwatchGroup } from './color-swatch';

describe('ColorSwatch', () => {
  it('checks the swatch that the user clicks and calls onValueChange with its value', async () => {
    const onValueChange = jest.fn();

    const { user } = render(
      <ColorSwatchGroup aria-label="Color" defaultValue="violet" onValueChange={onValueChange}>
        <ColorSwatch value="violet" color="#7c3aed" aria-label="Violet" />
        <ColorSwatch value="rose" color="#f43f5e" aria-label="Rose" />
      </ColorSwatchGroup>,
    );

    expect(screen.getByRole('radio', { name: 'Violet' })).toBeChecked();

    await user.click(screen.getByRole('radio', { name: 'Rose' }));

    expect(screen.getByRole('radio', { name: 'Rose' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Violet' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith('rose', expect.anything());
  });

  it('moves the check with the arrow keys', async () => {
    const { user } = render(
      <ColorSwatchGroup aria-label="Color" defaultValue="violet">
        <ColorSwatch value="violet" color="#7c3aed" aria-label="Violet" />
        <ColorSwatch value="rose" color="#f43f5e" aria-label="Rose" />
      </ColorSwatchGroup>,
    );

    await user.tab();
    expect(screen.getByRole('radio', { name: 'Violet' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('radio', { name: 'Rose' })).toHaveFocus();
    expect(screen.getByRole('radio', { name: 'Rose' })).toBeChecked();
  });

  it('shows the check icon only on the checked swatch', () => {
    render(
      <ColorSwatchGroup aria-label="Color" defaultValue="violet">
        <ColorSwatch value="violet" color="#7c3aed" aria-label="Violet" />
        <ColorSwatch value="rose" color="#f43f5e" aria-label="Rose" />
      </ColorSwatchGroup>,
    );

    expect(screen.getByRole('radio', { name: 'Violet' }).querySelector('svg')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Rose' }).querySelector('svg')).not.toBeInTheDocument();
  });

  it('passes the color through a custom property on the dot and keeps the style of the consumer', () => {
    render(
      <ColorSwatchGroup aria-label="Color">
        <ColorSwatch
          value="rose"
          color="var(--color-rose-500)"
          aria-label="Rose"
          style={{ '--test': '1' } as React.CSSProperties}
        />
      </ColorSwatchGroup>,
    );

    const radio = screen.getByRole('radio', { name: 'Rose' });

    const dot = radio.querySelector('[data-slot="color-swatch-dot"]') as HTMLElement;

    expect(dot.style.getPropertyValue('--swatch-color')).toBe('var(--color-rose-500)');
    expect(radio.style.getPropertyValue('--test')).toBe('1');
  });

  it('does not check a disabled swatch', async () => {
    const { user } = render(
      <ColorSwatchGroup aria-label="Color" defaultValue="violet">
        <ColorSwatch value="violet" color="#7c3aed" aria-label="Violet" />
        <ColorSwatch value="rose" color="#f43f5e" aria-label="Rose" disabled />
      </ColorSwatchGroup>,
    );

    await user.click(screen.getByRole('radio', { name: 'Rose' }));

    expect(screen.getByRole('radio', { name: 'Violet' })).toBeChecked();
  });

  it('makes a disabled swatch look disabled', () => {
    render(
      <ColorSwatchGroup aria-label="Color">
        <ColorSwatch value="rose" color="#f43f5e" aria-label="Rose" disabled />
      </ColorSwatchGroup>,
    );

    const radio = screen.getByRole('radio', { name: 'Rose' });

    expect(radio).toHaveAttribute('data-disabled');
    expect(radio).toHaveClass('data-disabled:cursor-not-allowed', 'data-disabled:opacity-50');
  });

  it('merges the className of the consumer last', () => {
    render(
      <ColorSwatchGroup aria-label="Color" className="gap-2">
        <ColorSwatch value="rose" color="#f43f5e" aria-label="Rose" className="size-12" />
      </ColorSwatchGroup>,
    );

    expect(screen.getByRole('radiogroup')).toHaveClass('flex', 'flex-wrap', 'gap-2');
    expect(screen.getByRole('radio', { name: 'Rose' })).toHaveClass('size-12');
  });

  it('forwards its refs', () => {
    const groupRef = React.createRef<HTMLDivElement>();
    const swatchRef = React.createRef<HTMLSpanElement>();

    render(
      <ColorSwatchGroup ref={groupRef} aria-label="Color">
        <ColorSwatch ref={swatchRef} value="rose" color="#f43f5e" aria-label="Rose" />
      </ColorSwatchGroup>,
    );

    expect(groupRef.current).toBe(screen.getByRole('radiogroup'));
    expect(swatchRef.current).toBe(screen.getByRole('radio'));
  });
});
