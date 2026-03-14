"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  config?: Record<string, unknown>;
  children: React.ReactNode;
}

const ChartContainer = React.forwardRef<HTMLDivElement, ChartContainerProps>(
  ({ className, children, config, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("w-full", className)}
      style={{ minHeight: "200px" }}
      {...props}
    >
      {children}
    </div>
  )
);
ChartContainer.displayName = "ChartContainer";

export { ChartContainer };
