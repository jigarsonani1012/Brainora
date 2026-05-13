import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: Readonly<{
  className?: string;
  children: React.ReactNode;
}>) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-[color:var(--shell-border)] bg-[color:var(--shell-card)] p-6 shadow-[0_18px_70px_var(--shell-shadow)] backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}
