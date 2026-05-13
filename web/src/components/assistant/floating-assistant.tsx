"use client";

import Link from "next/link";
import { Sparkles, Waypoints } from "lucide-react";
import { agents } from "@/features/agents/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function FloatingAssistant() {
  return (
    <Card className="sticky top-4 overflow-hidden p-0">
      <div className="border-b border-[color:var(--shell-border)] bg-gradient-to-br from-cyan-400/10 to-violet-500/10 p-6">
        <div className="mb-4 flex items-center justify-between">
          <Badge>Universal Assistant</Badge>
          <Sparkles className="h-5 w-5 text-cyan-200" />
        </div>
        <h3 className="text-2xl font-semibold tracking-tight">Need help choosing the right AI?</h3>
        <p className="mt-3 text-sm leading-7 text-[color:var(--shell-muted)]">
          Brainora&apos;s universal assistant routes users to the right specialist, explains
          features, and keeps the workflow feeling guided instead of cluttered.
        </p>
      </div>

      <div className="space-y-5 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--shell-muted)]">
            Best Next Agents
          </p>
          <div className="mt-3 space-y-3">
            {agents.slice(1, 5).map((agent) => (
              <Link
                key={agent.slug}
                href={`/agents/${agent.slug}`}
                className="flex items-start justify-between rounded-2xl border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] p-4 transition hover:border-cyan-400/30 hover:bg-[color:var(--shell-soft)]"
              >
                <div>
                  <p className="font-medium text-[color:var(--shell-text)]">{agent.name}</p>
                  <p className="mt-1 text-sm text-[color:var(--shell-muted)]">{agent.tagline}</p>
                </div>
                <Waypoints className="mt-1 h-4 w-4 text-cyan-200" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] p-4">
          <p className="text-sm font-medium text-[color:var(--shell-text)]">Recommended workflow</p>
          <p className="mt-2 text-sm leading-7 text-[color:var(--shell-muted)]">
            Universal Assistant - Research Agent - Startup Agent - Marketing Agent for a polished
            go-to-market sprint.
          </p>
        </div>
      </div>
    </Card>
  );
}
