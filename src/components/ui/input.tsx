import * as React from "react";

import { cn } from "@/lib/utils";

/** Shared field styling for inputs, textareas and selects. */
export const fieldClass =
  "w-full rounded-xl border border-input bg-background px-4 text-[0.95rem] text-foreground shadow-[inset_0_1px_2px_hsl(var(--shadow)/0.04)] transition-[border-color,box-shadow] duration-200 placeholder:text-muted-foreground/80 hover:border-foreground/25 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive/15";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input type={type} className={cn(fieldClass, "h-12", className)} ref={ref} {...props} />
  ),
);
Input.displayName = "Input";

export { Input };
