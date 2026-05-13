import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-12 w-full rounded-2xl border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] px-4 py-3 text-sm text-[color:var(--shell-text)] outline-none transition placeholder:text-[color:var(--shell-muted)] focus:border-cyan-400/50 focus:bg-[color:var(--shell-soft)]",
      className
    )}
    {...props}
  />
));

Input.displayName = "Input";
