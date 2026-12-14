import * as React from 'react';

import { cn } from 'cn';
import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap outline-none select-none not-data-disabled:cursor-pointer focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 motion-safe:transition-colors motion-safe:duration-120 motion-safe:ease-[cubic-bezier(0.25,0.46,0.45,0.94)] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-button-primary text-primary-foreground hover:bg-[color-mix(in_oklab,var(--button-primary),var(--primary-foreground)_5%)] active:bg-[color-mix(in_oklab,var(--button-primary),var(--primary-foreground)_10%)]',
        outline:
          'border-border bg-background shadow-xs hover:bg-[color-mix(in_oklab,var(--background),var(--foreground)_5%)] hover:text-foreground active:bg-[color-mix(in_oklab,var(--background),var(--foreground)_10%)] aria-expanded:bg-[color-mix(in_oklab,var(--background),var(--foreground)_5%)] aria-expanded:text-foreground aria-expanded:active:bg-[color-mix(in_oklab,var(--background),var(--foreground)_10%)] dark:border-input dark:bg-input/30 dark:hover:bg-[color-mix(in_oklab,var(--input)_30%,var(--foreground)_5%)] dark:active:bg-[color-mix(in_oklab,var(--input)_30%,var(--foreground)_10%)] dark:aria-expanded:bg-[color-mix(in_oklab,var(--input)_30%,var(--foreground)_5%)] dark:aria-expanded:active:bg-[color-mix(in_oklab,var(--input)_30%,var(--foreground)_10%)]',
        secondary:
          'border-border bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklab,var(--secondary),var(--foreground)_3%)] active:bg-[color-mix(in_oklab,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
        ghost:
          'hover:bg-foreground/5 hover:text-foreground active:bg-foreground/10 aria-expanded:bg-foreground/5 aria-expanded:text-foreground aria-expanded:active:bg-foreground/10',
        destructive:
          'bg-destructive text-background hover:bg-[color-mix(in_oklab,var(--destructive),var(--primary-foreground)_3%)] focus-visible:border-destructive/40 focus-visible:ring-destructive/20 active:bg-[color-mix(in_oklab,var(--destructive),var(--primary-foreground)_6%)] dark:focus-visible:ring-destructive/40',
        'ghost-destructive':
          'text-destructive hover:bg-destructive/5 hover:text-destructive focus-visible:border-destructive/40 focus-visible:ring-destructive/20 active:bg-destructive/8 aria-expanded:bg-destructive/5 aria-expanded:text-destructive dark:hover:bg-destructive/10 dark:focus-visible:ring-destructive/40 dark:active:bg-destructive/4 dark:aria-expanded:bg-destructive/10',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default:
          'h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5',
        lg: 'h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        icon: 'size-9',
        'icon-xs':
          "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

const Button = React.forwardRef<HTMLButtonElement, ButtonPrimitive.Props & VariantProps<typeof buttonVariants>>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <ButtonPrimitive
        ref={ref}
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);

export { Button, buttonVariants };
