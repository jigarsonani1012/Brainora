import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-cyan-300 via-sky-500 to-violet-500 px-5 py-2.5 text-slate-950 shadow-[0_12px_40px_rgba(34,211,238,0.22)] hover:scale-[1.01] dark:from-cyan-400 dark:via-sky-500 dark:to-violet-500",
        secondary:
          "border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] px-5 py-2.5 text-[color:var(--shell-text)] hover:border-cyan-400/40 hover:bg-[color:var(--shell-soft)]",
        ghost:
          "px-3 py-2 text-[color:var(--shell-muted)] hover:bg-[color:var(--shell-soft)] hover:text-[color:var(--shell-text)]",
      },
      size: {
        default: "",
        sm: "px-3 py-2 text-xs",
        lg: "px-6 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
