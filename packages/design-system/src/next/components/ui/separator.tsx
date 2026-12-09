import * as React from 'react';

import { cn } from 'cn';
import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';

const Separator = React.forwardRef<HTMLDivElement, SeparatorPrimitive.Props>(
  ({ className, orientation = 'horizontal', ...props }, ref) => {
    return (
      <SeparatorPrimitive
        ref={ref}
        data-slot="separator"
        orientation={orientation}
        className={cn(
          'shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch',
          className,
        )}
        {...props}
      />
    );
  },
);

export { Separator };
