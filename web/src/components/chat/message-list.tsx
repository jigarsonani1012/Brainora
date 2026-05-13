"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";
import { Copy } from "lucide-react";
import { ChatMessage } from "@/types";
import { formatRelativeDate } from "@/lib/utils";

export function MessageList({
  messages,
}: Readonly<{
  messages: ChatMessage[];
}>) {
  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-[28px] border p-5 ${
            message.role === "assistant"
              ? "border-[color:var(--shell-border)] bg-[color:var(--shell-panel)]"
              : "ml-auto border-cyan-400/20 bg-cyan-400/10"
          }`}
        >
          <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[color:var(--shell-muted)]">
            <span>{message.role}</span>
            <span>{formatRelativeDate(message.createdAt)}</span>
          </div>
          <div className="prose max-w-none dark:prose-invert prose-headings:text-[color:var(--shell-text)] prose-p:text-[color:var(--shell-text)] prose-strong:text-[color:var(--shell-text)] prose-code:text-[color:var(--shell-text)] prose-li:text-[color:var(--shell-text)] prose-pre:rounded-2xl prose-pre:border prose-pre:border-[color:var(--shell-border)] prose-pre:bg-slate-950/70">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
          </div>
          <button
            className="mt-4 inline-flex items-center gap-2 text-xs text-[color:var(--shell-muted)] transition hover:text-[color:var(--shell-text)]"
            onClick={() => navigator.clipboard.writeText(message.content)}
            type="button"
          >
            <Copy className="h-3.5 w-3.5" />
            Copy
          </button>
        </motion.div>
      ))}
    </div>
  );
}
