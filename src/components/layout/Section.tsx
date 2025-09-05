import React, {PropsWithChildren} from "react";

interface SectionProps extends PropsWithChildren {
  className?: string;
}

export const Section: React.FC<SectionProps> = ({children, className, ...props}) => (
  <div
    className={'flex flex-col gap-2 p-2 ' + (className ?? '')}
    {...props}
  >
    {children}
  </div>
)
