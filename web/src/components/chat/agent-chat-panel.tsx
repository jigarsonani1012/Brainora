"use client";

import { useEffect, useMemo, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { agentMap } from "@/features/agents/data";
import { useActiveSession, useChatStore } from "@/store/chat-store";
import { createId } from "@/lib/utils";
import { streamAgentReply } from "@/services/chat";
import { MessageList } from "./message-list";
import { ChatComposer } from "./chat-composer";

export function AgentChatPanel({
  agentSlug,
}: Readonly<{
  agentSlug: string;
}>) {
  const session = useActiveSession();
  const sessions = useChatStore((state) => state.sessions);
  const addMessage = useChatStore((state) => state.addMessage);
  const patchLastAssistantMessage = useChatStore((state) => state.patchLastAssistantMessage);
  const createSession = useChatStore((state) => state.createSession);
  const setActiveSession = useChatStore((state) => state.setActiveSession);
  const [isStreaming, setIsStreaming] = useState(false);

  const agent = agentMap[agentSlug] || agentMap.assistant;

  useEffect(() => {
    if (!session || session.agentSlug !== agentSlug) {
      const id = createSession(agentSlug, agent.recommendedProvider);
      setActiveSession(id);
    }
  }, [agent.recommendedProvider, agentSlug, createSession, session, setActiveSession]);

  const currentSession = useMemo(() => {
    return (
      sessions.find((item) => item.id === session?.id && item.agentSlug === agentSlug) ||
      sessions.find((item) => item.agentSlug === agentSlug) ||
      session
    );
  }, [agentSlug, session, sessions]);

  const activeSessionId = currentSession?.id;

  async function sendMessage(content: string) {
    if (!activeSessionId) {
      return;
    }

    const userMessage = {
      id: createId("message"),
      role: "user" as const,
      content,
      createdAt: new Date().toISOString(),
    };

    addMessage(activeSessionId, userMessage);
    addMessage(activeSessionId, {
      id: createId("message"),
      role: "assistant",
      content: "",
      createdAt: new Date().toISOString(),
    });
    setIsStreaming(true);

    try {
      await streamAgentReply(
        {
          agentSlug,
          provider: currentSession.provider,
          messages: [...currentSession.messages, userMessage].slice(-3).map((message) => ({
            role: message.role,
            content: message.content,
          })),
        },
        (delta) => patchLastAssistantMessage(activeSessionId, delta)
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Streaming failed.");
    } finally {
      setIsStreaming(false);
    }
  }

  if (!currentSession) {
    return null;
  }

  return (
    <div className="space-y-5">
      <div className="rounded-[32px] border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] p-6 shadow-[0_18px_60px_var(--shell-shadow)]">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-[color:var(--shell-muted)]">
              Live Workspace
            </p>
            <h3 className="mt-1 text-2xl font-semibold">{agent.name}</h3>
          </div>
          <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-700 dark:text-emerald-200">
            {currentSession.provider} active
          </div>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-[color:var(--shell-muted)]">
          {agent.description}
        </p>
      </div>

      <div className="rounded-[32px] border border-[color:var(--shell-border)] bg-[color:var(--shell-card)] p-5 shadow-[0_18px_60px_var(--shell-shadow)]">
        <MessageList messages={currentSession.messages} />
        {isStreaming ? (
          <div className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-700 dark:text-cyan-200">
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Streaming response
          </div>
        ) : null}
      </div>

      <ChatComposer onSubmit={sendMessage} disabled={isStreaming} />
    </div>
  );
}
