import * as React from 'react';

import { cn } from 'cn';
import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { CaretDownIcon, CheckIcon, XIcon } from '@strapi/icons/regular';

import { Button } from './button';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from './input-group';

const Combobox = ComboboxPrimitive.Root;

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

const ComboboxTrigger = React.forwardRef<HTMLButtonElement, ComboboxPrimitive.Trigger.Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Trigger
        ref={ref}
        data-slot="combobox-trigger"
        className={cn("[&_svg:not([class*='size-'])]:size-4", className)}
        {...props}
      >
        {children}
        <CaretDownIcon className="pointer-events-none size-4 text-muted-foreground" />
      </ComboboxPrimitive.Trigger>
    );
  },
);

const ComboboxClear = React.forwardRef<HTMLButtonElement, ComboboxPrimitive.Clear.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Clear
        ref={ref}
        data-slot="combobox-clear"
        render={<InputGroupButton variant="ghost" size="icon-xs" />}
        className={cn(className)}
        {...props}
      >
        <XIcon className="pointer-events-none" />
      </ComboboxPrimitive.Clear>
    );
  },
);

// Omit `ref` before `forwardRef` maps over the union, so TypeScript reports only the missing label
type ComboboxInputProps = Omit<ComboboxPrimitive.Input.Props, 'ref'> &
  ({ showClear: boolean; clearLabel: string } | { showClear?: false; clearLabel?: string }) &
  ({ showTrigger: false; triggerLabel?: string } | { showTrigger?: boolean; triggerLabel: string });

const ComboboxInput = React.forwardRef<HTMLInputElement, ComboboxInputProps>(
  (
    {
      className,
      children,
      disabled = false,
      showTrigger = true,
      showClear = false,
      triggerLabel,
      clearLabel,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    return (
      <ComboboxPrimitive.InputGroup
        render={
          <InputGroup
            className={cn(
              'h-10 w-auto',
              'forced-colors:focus-within:outline-2 forced-colors:focus-within:outline-solid',
              'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-input/80',
              className,
            )}
          />
        }
      >
        <ComboboxPrimitive.Input
          ref={ref}
          disabled={disabled}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            // Base UI clears the value on Escape when no popup is open
            if (event.key === 'Escape' && !event.currentTarget.hasAttribute('data-popup-open')) {
              event.preventBaseUIHandler();
            }
          }}
          render={<InputGroupInput className="pl-4" />}
          {...props}
        />
        <InputGroupAddon align="inline-end">
          {showTrigger && (
            <InputGroupButton
              size="icon-xs"
              variant="ghost"
              render={<ComboboxTrigger />}
              data-slot="input-group-button"
              className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
              disabled={disabled}
              tabIndex={-1}
              aria-label={triggerLabel}
              // A Field label reaches the button through `aria-labelledby`, which beats `aria-label`
              aria-labelledby={undefined}
            />
          )}
          {showClear && <ComboboxClear disabled={disabled} aria-label={clearLabel} />}
        </InputGroupAddon>
        {children}
      </ComboboxPrimitive.InputGroup>
    );
  },
);

type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'anchor'> &
  Pick<ComboboxPrimitive.Portal.Props, 'container'>;

const ComboboxContent = React.forwardRef<HTMLDivElement, ComboboxContentProps>(
  (
    { className, side = 'bottom', sideOffset = 6, align = 'start', alignOffset = 0, anchor, container, ...props },
    ref,
  ) => {
    return (
      <ComboboxPrimitive.Portal container={container}>
        <ComboboxPrimitive.Positioner
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          anchor={anchor}
          className="isolate z-(--z-index-popover)"
        >
          <ComboboxPrimitive.Popup
            ref={ref}
            data-slot="combobox-content"
            data-chips={!!anchor}
            className={cn(
              'group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-md bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
              className,
            )}
            {...props}
          />
        </ComboboxPrimitive.Positioner>
      </ComboboxPrimitive.Portal>
    );
  },
);

const ComboboxList = React.forwardRef<HTMLDivElement, ComboboxPrimitive.List.Props>(({ className, ...props }, ref) => {
  return (
    <ComboboxPrimitive.List
      ref={ref}
      data-slot="combobox-list"
      className={cn(
        'max-h-[min(38.4rem,calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0',
        className,
      )}
      {...props}
    />
  );
});

const ComboboxItem = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Item.Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Item
        ref={ref}
        data-slot="combobox-item"
        className={cn(
          "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className,
        )}
        {...props}
      >
        {children}
        <ComboboxPrimitive.ItemIndicator
          render={<span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />}
        >
          <CheckIcon className="pointer-events-none" />
        </ComboboxPrimitive.ItemIndicator>
      </ComboboxPrimitive.Item>
    );
  },
);

const ComboboxGroup = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Group.Props>(
  ({ className, ...props }, ref) => {
    return <ComboboxPrimitive.Group ref={ref} data-slot="combobox-group" className={cn(className)} {...props} />;
  },
);

const ComboboxLabel = React.forwardRef<HTMLDivElement, ComboboxPrimitive.GroupLabel.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.GroupLabel
        ref={ref}
        data-slot="combobox-label"
        className={cn('px-2 py-1.5 text-xs text-muted-foreground', className)}
        {...props}
      />
    );
  },
);

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
  return <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />;
}

const ComboboxEmpty = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Empty.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Empty
        ref={ref}
        data-slot="combobox-empty"
        className={cn(
          'flex w-full justify-center py-2 text-center text-sm text-muted-foreground empty:p-0',
          className,
        )}
        {...props}
      />
    );
  },
);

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

const ComboboxChips = React.forwardRef<HTMLDivElement, ComboboxPrimitive.Chips.Props>(
  ({ className, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Chips
        ref={ref}
        data-slot="combobox-chips"
        className={cn(
          'flex min-h-10 flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent bg-clip-padding px-2.5 py-1.5 text-sm shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1.5 dark:bg-input/30 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40',
          'forced-colors:focus-within:outline-2',
          'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-input/80',
          className,
        )}
        {...props}
      />
    );
  },
);

type ComboboxChipProps = Omit<ComboboxPrimitive.Chip.Props, 'ref'> &
  (
    | { showRemove: false; removeLabel?: string }
    | {
        /** Hiding the button does not stop Backspace or Delete from removing the chip, so block that in `onValueChange` */
        showRemove?: boolean;
        removeLabel: string;
      }
  );

const ComboboxChip = React.forwardRef<HTMLDivElement, ComboboxChipProps>(
  ({ className, children, showRemove = true, removeLabel, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Chip
        ref={ref}
        data-slot="combobox-chip"
        className={cn(
          'flex h-[calc(--spacing(5.5))] w-fit max-w-full items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0',
          'outline-none! focus-visible:ring-2 focus-visible:ring-ring forced-colors:focus-visible:outline-2! forced-colors:focus-visible:outline-solid!',
          className,
        )}
        {...props}
      >
        <span className="min-w-0 truncate">{children}</span>
        {showRemove && (
          <ComboboxPrimitive.ChipRemove
            render={<Button variant="ghost" size="icon-xs" />}
            className="-ml-1 opacity-50 hover:opacity-100"
            data-slot="combobox-chip-remove"
            aria-label={removeLabel}
          >
            <XIcon className="pointer-events-none" />
          </ComboboxPrimitive.ChipRemove>
        )}
      </ComboboxPrimitive.Chip>
    );
  },
);

const ComboboxChipsInput = React.forwardRef<HTMLInputElement, ComboboxPrimitive.Input.Props>(
  ({ className, onKeyDown, ...props }, ref) => {
    return (
      <ComboboxPrimitive.Input
        ref={ref}
        data-slot="combobox-chip-input"
        onKeyDown={(event) => {
          onKeyDown?.(event);
          // Base UI clears the value on Escape when no popup is open
          if (event.key === 'Escape' && !event.currentTarget.hasAttribute('data-popup-open')) {
            event.preventBaseUIHandler();
          }
        }}
        className={cn(
          'min-w-16 flex-1 border-0 p-0 outline-none! placeholder:text-muted-foreground',
          className,
        )}
        {...props}
      />
    );
  },
);

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
};
