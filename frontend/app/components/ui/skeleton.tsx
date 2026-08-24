import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

/**
 * Pulsing placeholder block for loading states. Size it with className
 * (e.g. `h-4 w-32`, `h-48 w-full`) — it has no intrinsic dimensions.
 */
export function Skeleton({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("bg-surface-alt animate-pulse rounded-md", className)}
      {...props}
    />
  );
}
