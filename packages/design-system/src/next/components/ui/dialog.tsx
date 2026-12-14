import * as React from 'react';

import { cn } from 'cn';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { XIcon } from '@strapi/icons/regular';

import { Button } from './button';

const Dialog = (props: DialogPrimitive.Root.Props) => <DialogPrimitive.Root data-slot="dialog" {...props} />;

const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogPrimitive.Trigger.Props>((props, ref) => {
  return <DialogPrimitive.Trigger ref={ref} data-slot="dialog-trigger" {...props} />;
});

const DialogPortal = React.forwardRef<HTMLDivElement, DialogPrimitive.Portal.Props>((props, ref) => {
  return <DialogPrimitive.Portal ref={ref} data-slot="dialog-portal" {...props} />;
});

const DialogClose = React.forwardRef<HTMLButtonElement, DialogPrimitive.Close.Props>((props, ref) => {
  return <DialogPrimitive.Close ref={ref} data-slot="dialog-close" {...props} />;
});

const DialogOverlay = React.forwardRef<HTMLDivElement, DialogPrimitive.Backdrop.Props>(
  ({ className, ...props }, ref) => {
    return (
      <DialogPrimitive.Backdrop
        ref={ref}
        data-slot="dialog-overlay"
        className={cn(
          'fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0',
          'z-(--z-index-overlay)',
          'bg-black/20 supports-backdrop-filter:backdrop-blur-none',
          className,
        )}
        {...props}
      />
    );
  },
);

type DialogContentProps = Omit<DialogPrimitive.Popup.Props, 'ref'> &
  ({ showCloseButton: false; closeLabel?: string } | { showCloseButton?: boolean; closeLabel: string });

const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, children, showCloseButton = true, closeLabel, ...props }, ref) => {
    return (
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Popup
          ref={ref}
          data-slot="dialog-content"
          className={cn(
            'fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 rounded-xl bg-popover p-6 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-md data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
            'z-(--z-index-overlay)',
            'max-w-[calc(100%-3.2rem)]',
            'top-6 flex max-h-[calc(100%-4.8rem)] translate-y-0 flex-col gap-0 p-0 sm:max-w-140',
            'rounded-md shadow-[0_2px_15px] ring-0 shadow-black/16',
            className,
          )}
          {...props}
        >
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close
              data-slot="dialog-close"
              render={
                <Button variant="ghost" className={cn('absolute top-4 right-4', 'top-3 right-6')} size="icon-sm" />
              }
            >
              <XIcon />
              <span className="sr-only">{closeLabel}</span>
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogPortal>
    );
  },
);

const DialogHeader = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<'div'>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="dialog-header"
        className={cn(
          'flex flex-col gap-2',
          'min-h-14 shrink-0 flex-row items-center justify-between rounded-t-md border-b border-border bg-muted py-3 pr-16 pl-6',
          'dark:border-accent',
          className,
        )}
        {...props}
      />
    );
  },
);

const DialogBody = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<'div'>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="dialog-body"
        className={cn('flex min-h-0 flex-col gap-4 overflow-y-auto px-6 py-4 text-sm leading-normal', className)}
        {...props}
      />
    );
  },
);

type DialogFooterProps = React.ComponentPropsWithoutRef<'div'> &
  ({ showCloseButton: boolean; closeLabel: string } | { showCloseButton?: false; closeLabel?: string });

const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, showCloseButton = false, closeLabel, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="dialog-footer"
        className={cn(
          'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
          'shrink-0 flex-row justify-between rounded-b-md border-t border-border bg-muted px-6 py-4 sm:justify-between',
          'dark:border-accent',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close render={<Button variant="outline" />}>{closeLabel}</DialogPrimitive.Close>
        )}
      </div>
    );
  },
);

const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogPrimitive.Title.Props>(
  ({ className, ...props }, ref) => {
    return (
      <DialogPrimitive.Title
        ref={ref}
        data-slot="dialog-title"
        className={cn('leading-none font-medium', 'text-base font-semibold', className)}
        {...props}
      />
    );
  },
);

const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogPrimitive.Description.Props>(
  ({ className, ...props }, ref) => {
    return (
      <DialogPrimitive.Description
        ref={ref}
        data-slot="dialog-description"
        className={cn(
          'text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
          'text-foreground',
          className,
        )}
        {...props}
      />
    );
  },
);

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
