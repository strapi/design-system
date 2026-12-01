import * as React from 'react';

import { cn } from 'cn';
import { Popover as PopoverPrimitive } from '@base-ui/react/popover';

const Popover = (props: PopoverPrimitive.Root.Props) => <PopoverPrimitive.Root data-slot="popover" {...props} />;

const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverPrimitive.Trigger.Props>((props, ref) => {
  return <PopoverPrimitive.Trigger ref={ref} data-slot="popover-trigger" {...props} />;
});

const PopoverContent = React.forwardRef<
  HTMLDivElement,
  PopoverPrimitive.Popup.Props &
    Pick<PopoverPrimitive.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'>
>(({ className, align = 'center', alignOffset = 0, side = 'bottom', sideOffset = 4, ...props }, ref) => {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className={cn(
          'isolate z-50',
          // Drift from shadcn: the layer of the old DS popovers, above the overlays
          'z-(--z-index-popover)',
        )}
      >
        <PopoverPrimitive.Popup
          ref={ref}
          data-slot="popover-content"
          className={cn(
            // Drift from shadcn: no enter and exit animation, because the package has no tw-animate-css
            'z-50 flex w-72 origin-(--transform-origin) flex-col gap-4 rounded-md bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden',
            className,
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
});

const PopoverHeader = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<'div'>>(
  ({ className, ...props }, ref) => {
    return (
      <div ref={ref} data-slot="popover-header" className={cn('flex flex-col gap-1 text-sm', className)} {...props} />
    );
  },
);

const PopoverTitle = React.forwardRef<HTMLHeadingElement, PopoverPrimitive.Title.Props>(
  ({ className, ...props }, ref) => {
    return (
      <PopoverPrimitive.Title ref={ref} data-slot="popover-title" className={cn('font-medium', className)} {...props} />
    );
  },
);

const PopoverDescription = React.forwardRef<HTMLParagraphElement, PopoverPrimitive.Description.Props>(
  ({ className, ...props }, ref) => {
    return (
      <PopoverPrimitive.Description
        ref={ref}
        data-slot="popover-description"
        className={cn('text-muted-foreground', className)}
        {...props}
      />
    );
  },
);

export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
