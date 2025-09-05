import React, {PropsWithChildren} from "react";

interface BodyTextProps extends PropsWithChildren {
  className?: string;
}

export const BodyText: React.FC<BodyTextProps> = ({children, className, ...props}) => (
  <p
    className={'text-gray-500 ' + (className ?? '')}
    {...props}
  >
    {children}
  </p>
)
