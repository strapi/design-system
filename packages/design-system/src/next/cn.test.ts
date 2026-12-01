import { clsx } from 'clsx';
import { cn as cnPackage } from 'cn';
import { twMerge } from 'tailwind-merge';

import { buttonVariants } from './components/ui/button';

import { cn } from '.';

const VARIANTS = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'ghost-destructive', 'link'] as const;
const SIZES = ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'] as const;
// Classes that a caller adds and that conflict with the Button classes
const OVERRIDES = ['', 'h-12 px-4', 'rounded-full gap-3 text-base', 'bg-destructive hover:bg-destructive/80'];

describe('cn', () => {
  it('is the cn of the cn package', () => {
    expect(cn).toBe(cnPackage);
  });

  it('merges the Button classes as twMerge(clsx()) does', () => {
    // `buttonVariants` only joins the classes. `Button` merges them with `cn`
    const cases = VARIANTS.flatMap((variant) =>
      SIZES.flatMap((size) => OVERRIDES.map((className) => [buttonVariants({ variant, size }), className])),
    );

    expect(cases.map((args) => cn(...args))).toEqual(cases.map((args) => twMerge(clsx(...args))));
  });
});
