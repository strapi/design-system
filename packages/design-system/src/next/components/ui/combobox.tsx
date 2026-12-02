import * as React from 'react';

import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { CaretDownIcon, CheckIcon, XIcon } from '@strapi/icons/regular';
import { cn } from 'cn';

/*
 * Starts from the hand-written Combobox of #2082, not the shadcn base-vega output. The main differences:
 * - ComboboxInputGroup holds the input, ComboboxTrigger and ComboboxClear. Base-vega folds them into ComboboxInput
 *   (`showTrigger`, `showClear`) on its `input-group` registry item
 * - ComboboxItemIndicator is a part of its own. Base-vega builds the check into ComboboxItem
 * - ComboboxChip takes a `removeLabel`, and the highlight is `bg-muted`, not `bg-accent`
 * - ComboboxContent scrolls. Base-vega keeps the popup `overflow-hidden` and scrolls ComboboxList
 * - ComboboxEmpty stays in the layout and drops its padding with `empty:p-0`. Base-vega hides it until the list is empty
 * - No ComboboxValue, ComboboxGroup, ComboboxLabel, ComboboxCollection, ComboboxSeparator or useComboboxAnchor
 */

// The root keeps the Base UI generics for the item type, so it has no wrapper
const Combobox = ComboboxPrimitive.Root;

const inputGroupClassName = cn(
  'flex min-h-10 w-full items-center gap-0.5 rounded-md border border-border bg-background pr-2 text-sm',
  'focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
  // Forced colors drop the ring shadow, and the inputs have no border or outline
  'forced-colors:focus-within:outline-2',
  'data-disabled:cursor-not-allowed data-disabled:bg-input/80 data-disabled:opacity-50',
  // A Field.Root sets `data-invalid` on the group. A bare input carries `aria-invalid`
  'data-invalid:border-destructive data-invalid:focus-within:border-destructive data-invalid:focus-within:ring-destructive/20 dark:data-invalid:focus-within:ring-destructive/40',
  'has-aria-invalid:border-destructive has-aria-invalid:focus-within:border-destructive has-aria-invalid:focus-within:ring-destructive/20 dark:has-aria-invalid:focus-within:ring-destructive/40',
);

const iconButtonClassName = cn(
  'flex size-6 items-center justify-center rounded-sm text-muted-foreground outline-none',
  'hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring',
);

const ComboboxInputGroup = React.forwardRef<HTMLDivElement, ComboboxPrimitive.InputGroup.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.InputGroup
        ref={ref}
        data-slot="combobox-input-group"
        className={cn(inputGroupClassName, className)}
        {...props}
      />
    );
  },
);

const ComboboxInput = React.forwardRef<HTMLInputElement, ComboboxPrimitive.Input.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Input
        ref={ref}
        data-slot="combobox-input"
        className={cn(
          // The group shows the focus. Only `!` beats the global `:focus-visible` outline of the old DS
          'h-10 min-w-0 flex-1 border-0 bg-transparent pr-3 pl-4 outline-none! disabled:cursor-not-allowed',
          className,
        )}
        {...props}
      />
    );
  },
);

const ComboboxTrigger = React.forwardRef<HTMLButtonElement, ComboboxPrimitive.Trigger.Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Trigger
        ref={ref}
        data-slot="combobox-trigger"
        className={cn(iconButtonClassName, className)}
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

const ComboboxClear = React.forwardRef<HTMLButtonElement, ComboboxPrimitive.Clear.Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Clear
        ref={ref}
        data-slot="combobox-clear"
        className={cn(iconButtonClassName, className)}
        {...props}
      >
        {children ?? <XIcon className="size-3.5" />}
      </ComboboxPrimitive.Clear>
    );
  },
);

type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;

const ComboboxContent = React.forwardRef<HTMLDivElement, ComboboxContentProps>(
  ({ className, side = 'bottom', align = 'start', sideOffset = 4, alignOffset, ...props }, ref) => {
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
            // Drift from #2082: the layer of the old DS popovers, above the overlays
            'z-(--z-index-popover)',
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

const ComboboxEmpty = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Empty.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Empty
        ref={ref}
        data-slot="combobox-empty"
        className={cn('px-2 py-1.5 text-sm text-muted-foreground empty:p-0', className)}
        {...props}
      />
    );
  },
);

const ComboboxList = React.forwardRef<HTMLDivElement, ComboboxPrimitive.List.Props>((props, ref) => {
  return <ComboboxPrimitive.List ref={ref} data-slot="combobox-list" {...props} />;
});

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

const ComboboxItemIndicator = React.forwardRef<HTMLSpanElement, ComboboxPrimitive.ItemIndicator.Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <ComboboxPrimitive.ItemIndicator
        ref={ref}
        data-slot="combobox-item-indicator"
        className={cn('flex size-4 items-center justify-center text-primary', className)}
        {...props}
      >
        {children ?? <CheckIcon className="size-4" />}
      </ComboboxPrimitive.ItemIndicator>
    );
  },
);

const ComboboxChips = React.forwardRef<HTMLDivElement, Omit<ComboboxPrimitive.Chips.Props, 'render'>>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Chips
        ref={ref}
        data-slot="combobox-chips"
        className={cn(inputGroupClassName, 'flex-wrap gap-1.5 px-1.5 py-1.5', className)}
        {...props}
        // The input group is the default anchor of the popup, so the popup aligns with the chips box
        render={<ComboboxPrimitive.InputGroup />}
      />
    );
  },
);

// The remove button shows only an icon, so it needs its name, e.g. "Remove France"
type ComboboxChipProps = ComboboxPrimitive.Chip.Props & { removeLabel: string };

const ComboboxChip = React.forwardRef<HTMLDivElement, ComboboxChipProps>(
  ({ className, children, removeLabel, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Chip
        ref={ref}
        data-slot="combobox-chip"
        className={cn(
          'flex h-7 max-w-full items-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground outline-none!',
          'focus-visible:ring-2 focus-visible:ring-ring data-disabled:opacity-50',
          className,
        )}
        {...props}
      >
        <span className="min-w-0 truncate">{children}</span>
        <ComboboxPrimitive.ChipRemove
          aria-label={removeLabel}
          data-slot="combobox-chip-remove"
          className="flex size-4 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
        >
          <XIcon className="size-3" />
        </ComboboxPrimitive.ChipRemove>
      </ComboboxPrimitive.Chip>
    );
  },
);

const ComboboxChipsInput = React.forwardRef<HTMLInputElement, ComboboxPrimitive.Input.Props>(
  ({ className, onKeyDown, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Input
        ref={ref}
        data-slot="combobox-chips-input"
        onKeyDown={(event) => {
          onKeyDown?.(event);
          // Base UI clears every chip on Escape when the list is closed. Skip it, so the key reaches the parent
          if (event.key === 'Escape' && event.currentTarget.getAttribute('aria-expanded') !== 'true') {
            event.preventBaseUIHandler();
          }
        }}
        className={cn(
          // The chips box shows the focus. Only `!` beats the global `:focus-visible` outline of the old DS
          'h-7 min-w-16 flex-1 border-0 bg-transparent px-1.5 outline-none!',
          className,
        )}
        {...props}
      />
    );
  },
);

export {
  Combobox,
  ComboboxInputGroup,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
};
