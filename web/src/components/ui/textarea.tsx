import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[120px] w-full rounded-3xl border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] px-4 py-3 text-sm text-[color:var(--shell-text)] outline-none transition placeholder:text-[color:var(--shell-muted)] focus:border-cyan-400/50 focus:bg-[color:var(--shell-soft)]",
        className
      )}
      {...props}
    />
  )
);

Textarea.displayName = "Textarea";
