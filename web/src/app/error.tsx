"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0b0f19] p-6 text-white">
      <div className="max-w-xl rounded-[32px] border border-white/10 bg-white/[0.03] p-8">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Something broke</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Brainora hit an unexpected error</h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">{error.message}</p>
        <Button className="mt-6" onClick={reset}>
          Try again
        </Button>
      </div>
    </div>
  );
}
