import * as React from 'react';

import { cn } from 'cn';
import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import { CheckIcon } from '@strapi/icons/regular';

type ColorSwatchGroupProps = RadioGroupPrimitive.Props;

type ColorSwatchProps = RadioPrimitive.Root.Props & {
  color: string;
};

const ColorSwatchGroup = React.forwardRef<HTMLDivElement, ColorSwatchGroupProps>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive
      ref={ref}
      data-slot="color-swatch-group"
      className={cn('-m-1 flex flex-wrap', className)}
      {...props}
    />
  );
});

const ColorSwatch = React.forwardRef<HTMLSpanElement, ColorSwatchProps>(({ className, color, ...props }, ref) => {
  return (
    <RadioPrimitive.Root
      ref={ref}
      data-slot="color-swatch"
      className={cn(
        'group/color-swatch relative flex size-9 shrink-0 items-center justify-center cursor-pointer rounded-full outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span
        data-slot="color-swatch-dot"
        style={{ '--swatch-color': color } as React.CSSProperties}
        className="flex size-7 items-center justify-center rounded-full bg-(--swatch-color) forced-color-adjust-none motion-safe:transition motion-safe:duration-150 motion-safe:ease-out group-not-data-disabled/color-swatch:group-hover/color-swatch:scale-115 group-not-data-disabled/color-swatch:group-hover/color-swatch:shadow-md group-not-data-disabled/color-swatch:group-active/color-swatch:scale-105 group-focus-visible/color-swatch:outline-2 group-focus-visible/color-swatch:outline-offset-2 group-focus-visible/color-swatch:outline-primary"
      >
        <RadioPrimitive.Indicator
          data-slot="color-swatch-indicator"
          className="flex items-center justify-center text-[oklch(from_var(--swatch-color)_clamp(0,(0.6-l)*1000,1)_0_0)]"
        >
          <CheckIcon className="size-3" />
        </RadioPrimitive.Indicator>
      </span>
    </RadioPrimitive.Root>
  );
});

export { ColorSwatchGroup, ColorSwatch };
export type { ColorSwatchGroupProps, ColorSwatchProps };
