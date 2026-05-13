"use client";

import { useState } from "react";
import { Paperclip, SendHorizonal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ChatComposer({
  onSubmit,
  disabled,
}: Readonly<{
  onSubmit: (value: string) => Promise<void>;
  disabled?: boolean;
}>) {
  const [value, setValue] = useState("");

  return (
    <div className="rounded-[30px] border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] p-4 shadow-[0_14px_46px_var(--shell-shadow)]">
      <Textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Ask Brainora to build, explain, plan, or refine something..."
        className="min-h-[140px] border-0 bg-transparent p-0"
      />
      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-[color:var(--shell-border)] px-4 py-2 text-sm text-[color:var(--shell-muted)] transition hover:border-cyan-400/30 hover:text-[color:var(--shell-text)]"
        >
          <Paperclip className="h-4 w-4" />
          Upload file
        </button>
        <Button
          onClick={async () => {
            const next = value.trim();
            if (!next || disabled) {
              return;
            }
            setValue("");
            await onSubmit(next);
          }}
          disabled={disabled || !value.trim()}
        >
          <SendHorizonal className="mr-2 h-4 w-4" />
          Send
        </Button>
      </div>
    </div>
  );
}
