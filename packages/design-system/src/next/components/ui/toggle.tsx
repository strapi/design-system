import * as React from 'react';

import { cn } from 'cn';
import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';
import { cva, type VariantProps } from 'class-variance-authority';

const toggleVariants = cva(
  // In dark mode the pressed hover goes darker, because a lighter `--secondary` is the colour of the page
  "group/toggle inline-flex items-center justify-center gap-1 rounded-md text-sm font-semibold whitespace-nowrap text-muted-foreground transition-[color,box-shadow] outline-none not-data-disabled:cursor-pointer hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-pressed:bg-secondary aria-pressed:text-secondary-foreground aria-pressed:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-pressed:hover:text-secondary-foreground dark:aria-invalid:ring-destructive/40 dark:aria-pressed:hover:bg-[color-mix(in_oklch,var(--secondary),black_20%)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-transparent hover:bg-foreground/5',
        // The IconButtonGroup of the old system: white buttons with a border. The `dark:` colours of the Button
        // outline come after `aria-pressed:` in the stylesheet, so the pressed colour repeats under `dark:`
        outline:
          'border border-border bg-background shadow-xs hover:bg-muted dark:border-input dark:bg-input/30 dark:hover:bg-input/50 dark:aria-pressed:bg-secondary',
      },
      size: {
        default: 'h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        sm: 'h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5',
        lg: 'h-10 min-w-10 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

const Toggle = React.forwardRef<HTMLButtonElement, TogglePrimitive.Props & VariantProps<typeof toggleVariants>>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <TogglePrimitive
        ref={ref}
        data-slot="toggle"
        className={cn(toggleVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);

export { Toggle, toggleVariants };
