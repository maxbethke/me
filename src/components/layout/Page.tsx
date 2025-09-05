import React, {PropsWithChildren} from "react";
import {Footer} from "@/components/Footer";

interface PageProps extends PropsWithChildren {
  className?: string;
}

export const Page: React.FC<PageProps> = ({children, className, ...props}) => (
  <div
    className={`flex flex-col justify-center items-center gap-4 ${className || ''}`}
    {...props}
  >
    {children}
    <Footer/>
  </div>
)
