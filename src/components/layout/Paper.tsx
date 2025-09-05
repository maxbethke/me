import React, {PropsWithChildren} from "react";

interface PaperProps extends PropsWithChildren {
  className?: string;
}

export const Paper: React.FC<PaperProps> = ({children, className, ...props}) => (
  <div
    className={'bg-white rounded-lg border border-gray-400 shadow ' + (className ?? '')}
    {...props}
  >
    {children}
  </div>
)
