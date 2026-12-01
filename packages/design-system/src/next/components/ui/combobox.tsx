import * as React from 'react';

import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { CaretDownIcon, CheckIcon, XIcon } from '@strapi/icons/regular';
import { cn } from 'cn';

// The root keeps the Base UI generics for the item type, so it has no wrapper
const Combobox = ComboboxPrimitive.Root;

const ComboboxValue = ComboboxPrimitive.Value;

const ComboboxInput = React.forwardRef<HTMLInputElement, ComboboxPrimitive.Input.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Input
        ref={ref}
        data-slot="combobox-input"
        className={cn(
          'h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none',
          'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    );
  },
);
ComboboxInput.displayName = 'ComboboxInput';

const ComboboxTrigger = React.forwardRef<HTMLButtonElement, ComboboxPrimitive.Trigger.Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Trigger
        ref={ref}
        data-slot="combobox-trigger"
        className={cn(
          'flex size-6 items-center justify-center rounded-sm text-muted-foreground outline-none',
          'hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
        {...props}
      >
        {children ?? (
          <ComboboxPrimitive.Icon>
            <CaretDownIcon className="size-4" />
          </ComboboxPrimitive.Icon>
        )}
      </ComboboxPrimitive.Trigger>
    );
  },
);
ComboboxTrigger.displayName = 'ComboboxTrigger';

const ComboboxClear = React.forwardRef<HTMLButtonElement, ComboboxPrimitive.Clear.Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Clear
        ref={ref}
        data-slot="combobox-clear"
        className={cn(
          'flex size-6 items-center justify-center rounded-sm text-muted-foreground outline-none',
          'hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
        {...props}
      >
        {children ?? <XIcon className="size-3.5" />}
      </ComboboxPrimitive.Clear>
    );
  },
);
ComboboxClear.displayName = 'ComboboxClear';

type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset'> & {
    positionerClassName?: string;
  };

const ComboboxContent = React.forwardRef<HTMLDivElement, ComboboxContentProps>(
  (
    { className, positionerClassName, side = 'bottom', align = 'start', sideOffset = 4, alignOffset, ...props },
    ref,
  ) => {
    return (
      <ComboboxPrimitive.Portal>
        <ComboboxPrimitive.Positioner
          data-slot="combobox-positioner"
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          className={cn(
            'z-50',
            // Drift from shadcn: the layer of the old DS popovers, above the overlays
            'z-(--z-index-popover)',
            positionerClassName,
          )}
        >
          <ComboboxPrimitive.Popup
            ref={ref}
            data-slot="combobox-content"
            className={cn(
              'max-h-[min(38.4rem,var(--available-height))] w-(--anchor-width) overflow-x-hidden overflow-y-auto',
              'rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md outline-none',
              className,
            )}
            {...props}
          />
        </ComboboxPrimitive.Positioner>
      </ComboboxPrimitive.Portal>
    );
  },
);
ComboboxContent.displayName = 'ComboboxContent';

const ComboboxEmpty = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Empty.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Empty
        ref={ref}
        data-slot="combobox-empty"
        className={cn('px-2 py-1.5 text-sm text-muted-foreground', className)}
        {...props}
      />
    );
  },
);
ComboboxEmpty.displayName = 'ComboboxEmpty';

const ComboboxList = React.forwardRef<HTMLDivElement, ComboboxPrimitive.List.Props>((props, ref) => {
  return <ComboboxPrimitive.List ref={ref} data-slot="combobox-list" {...props} />;
});
ComboboxList.displayName = 'ComboboxList';

const ComboboxItem = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Item.Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Item
        ref={ref}
        data-slot="combobox-item"
        className={cn(
          'flex cursor-default items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none',
          'data-highlighted:bg-muted data-highlighted:text-foreground',
          'data-disabled:pointer-events-none data-disabled:opacity-50',
          className,
        )}
        {...props}
      >
        {children}
      </ComboboxPrimitive.Item>
    );
  },
);
ComboboxItem.displayName = 'ComboboxItem';

const ComboboxItemIndicator = ({ className, children, ...props }: ComboboxPrimitive.ItemIndicator.Props) => {
  return (
    <ComboboxPrimitive.ItemIndicator
      data-slot="combobox-item-indicator"
      className={cn('flex size-4 items-center justify-center text-primary', className)}
      {...props}
    >
      {children ?? <CheckIcon className="size-4" />}
    </ComboboxPrimitive.ItemIndicator>
  );
};

const ComboboxGroup = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Group.Props>((props, ref) => {
  return <ComboboxPrimitive.Group ref={ref} data-slot="combobox-group" {...props} />;
});
ComboboxGroup.displayName = 'ComboboxGroup';

const ComboboxGroupLabel = React.forwardRef<HTMLDivElement, ComboboxPrimitive.GroupLabel.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.GroupLabel
        ref={ref}
        data-slot="combobox-group-label"
        className={cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', className)}
        {...props}
      />
    );
  },
);
ComboboxGroupLabel.displayName = 'ComboboxGroupLabel';

const ComboboxSeparator = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Separator.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Separator
        ref={ref}
        data-slot="combobox-separator"
        className={cn('-mx-1 my-1 h-px bg-border', className)}
        {...props}
      />
    );
  },
);
ComboboxSeparator.displayName = 'ComboboxSeparator';

export {
  Combobox,
  ComboboxValue,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxSeparator,
};
