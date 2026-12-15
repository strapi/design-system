import * as React from 'react';

import { cn } from 'cn';

const Label = React.forwardRef<HTMLLabelElement, React.ComponentPropsWithoutRef<'label'>>(
  ({ className, ...props }, ref) => {
    return (
      // oxlint-disable-next-line jsx-a11y/label-has-associated-control -- The caller gives the control as a child or with htmlFor
      <label
        ref={ref}
        data-slot="label"
        className={cn(
          'flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50',
          className,
        )}
        {...props}
      />
    );
  },
);

export { Label };
