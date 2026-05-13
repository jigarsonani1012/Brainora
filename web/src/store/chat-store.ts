"use client";

import { create } from "zustand";
import { agents } from "@/features/agents/data";
import { ChatMessage, ChatSession, ProviderKey } from "@/types";
import { createId } from "@/lib/utils";

interface ChatState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  setActiveSession: (id: string) => void;
  createSession: (agentSlug: string, provider?: ProviderKey) => string;
  addMessage: (sessionId: string, message: ChatMessage) => void;
  patchLastAssistantMessage: (sessionId: string, delta: string) => void;
}

function initialSession(agentSlug = "assistant"): ChatSession {
  const agent = agents.find((item) => item.slug === agentSlug) || agents[0];

  return {
    id: createId("chat"),
    title: `${agent.name} Chat`,
    agentSlug: agent.slug,
    provider: agent.recommendedProvider,
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: createId("message"),
        role: "assistant",
        content: `Welcome to ${agent.name}. Ask me anything in my specialty and I’ll respond with a practical, polished answer.`,
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

export const useChatStore = create<ChatState>((set) => ({
  sessions: [initialSession()],
  activeSessionId: null,
  setActiveSession: (id) => set({ activeSessionId: id }),
  createSession: (agentSlug, provider) => {
    const agent = agents.find((item) => item.slug === agentSlug) || agents[0];
    const session = initialSession(agent.slug);
    if (provider) {
      session.provider = provider;
    }

    set((state) => ({
      sessions: [session, ...state.sessions],
      activeSessionId: session.id,
    }));

    return session.id;
  },
  addMessage: (sessionId, message) =>
    set((state) => ({
      sessions: state.sessions.map((session) =>
        session.id === sessionId
          ? {
              ...session,
              updatedAt: new Date().toISOString(),
              messages: [...session.messages, message],
            }
          : session
      ),
    })),
  patchLastAssistantMessage: (sessionId, delta) =>
    set((state) => ({
      sessions: state.sessions.map((session) => {
        if (session.id !== sessionId) {
          return session;
        }

        const messages = [...session.messages];
        const lastIndex = messages.length - 1;

        if (lastIndex < 0 || messages[lastIndex]?.role !== "assistant") {
          messages.push({
            id: createId("message"),
            role: "assistant",
            content: delta,
            createdAt: new Date().toISOString(),
          });
        } else {
          messages[lastIndex] = {
            ...messages[lastIndex],
            content: `${messages[lastIndex].content}${delta}`,
          };
        }

        return {
          ...session,
          updatedAt: new Date().toISOString(),
          messages,
        };
      }),
    })),
}));

export function useActiveSession() {
  const activeSessionId = useChatStore((state) => state.activeSessionId);
  const sessions = useChatStore((state) => state.sessions);

  return sessions.find((session) => session.id === activeSessionId) || sessions[0];
}
