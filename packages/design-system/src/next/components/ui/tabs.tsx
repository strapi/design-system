import * as React from 'react';

import { cn } from 'cn';
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cva, type VariantProps } from 'class-variance-authority';

const Tabs = React.forwardRef<HTMLDivElement, TabsPrimitive.Root.Props>(
  ({ className, orientation = 'horizontal', ...props }, ref) => {
    return (
      <TabsPrimitive.Root
        ref={ref}
        data-slot="tabs"
        data-orientation={orientation}
        orientation={orientation}
        className={cn('group/tabs flex w-full data-horizontal:flex-col data-vertical:gap-2', className)}
        {...props}
      />
    );
  },
);

const tabsListVariants = cva(
  'group/tabs-list relative z-0 flex text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch',
  {
    variants: {
      variant: {
        default: 'items-end',
        line: 'items-stretch',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

const TabsList = React.forwardRef<HTMLDivElement, TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <TabsPrimitive.List
        ref={ref}
        data-slot="tabs-list"
        data-variant={variant}
        className={cn(tabsListVariants({ variant }), className)}
        {...props}
      />
    );
  },
);

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsPrimitive.Tab.Props>(({ className, ...props }, ref) => {
  return (
    <TabsPrimitive.Tab
      ref={ref}
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex cursor-pointer items-center justify-center gap-1.5 border-0 text-sm font-semibold whitespace-nowrap text-muted-foreground outline-none group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start focus-visible:ring-3 focus-visible:ring-ring/50 data-[invalid=true]:text-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50 data-active:text-secondary-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // The `regular` variant of the old Tabs: grey tabs that share the width, and an active tab that rises out of them
        'group-data-[variant=default]/tabs-list:flex-1 group-data-[variant=default]/tabs-list:border-b group-data-[variant=default]/tabs-list:border-border group-data-[variant=default]/tabs-list:bg-muted group-data-[variant=default]/tabs-list:p-3 group-data-[variant=default]/tabs-list:[&:not([data-active])+&:not([data-active])]:border-l',
        'group-data-[variant=default]/tabs-list:data-active:z-1 group-data-[variant=default]/tabs-list:data-active:rounded-t-md group-data-[variant=default]/tabs-list:data-active:border-background group-data-[variant=default]/tabs-list:data-active:bg-background group-data-[variant=default]/tabs-list:data-active:p-4 group-data-[variant=default]/tabs-list:data-active:shadow-[0px_1px_4px_rgba(33,33,52,0.1)] dark:group-data-[variant=default]/tabs-list:data-active:shadow-[1px_1px_10px_rgba(3,3,5,0.2)]',
        // The `simple` variant of the old Tabs: uppercase labels and a bar under the active tab. The old label sits in the
        // 1.5rem line box of its button, so the line height is 1.5rem and the tab is as high as the old one
        'group-data-[variant=line]/tabs-list:p-4 group-data-[variant=line]/tabs-list:text-2xs group-data-[variant=line]/tabs-list:leading-[1.5rem] group-data-[variant=line]/tabs-list:uppercase',
        'after:absolute after:bg-current after:opacity-0 group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-0 group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:right-0 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
        className,
      )}
      {...props}
    />
  );
});

const TabsContent = React.forwardRef<HTMLDivElement, TabsPrimitive.Panel.Props>(({ className, ...props }, ref) => {
  return (
    <TabsPrimitive.Panel
      ref={ref}
      data-slot="tabs-content"
      className={cn(
        'flex-1 outline-none',
        // Under the `regular` tabs, the panel covers the bottom of the active tab shadow
        'group-has-[>[data-slot=tabs-list][data-variant=default]]/tabs:relative group-has-[>[data-slot=tabs-list][data-variant=default]]/tabs:z-1 group-has-[>[data-slot=tabs-list][data-variant=default]]/tabs:bg-background',
        className,
      )}
      {...props}
    />
  );
});

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
