import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { AgentChatPanel } from "@/components/chat/agent-chat-panel";
import { agentMap } from "@/features/agents/data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default async function AgentWorkspacePage({
  params,
}: Readonly<{
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  const agent = agentMap[slug];

  if (!agent) {
    notFound();
  }

  const Icon = ((Icons as unknown) as Record<string, Icons.LucideIcon>)[agent.icon] || Icons.Bot;

  return (
    <AppShell>
      <div className="space-y-6">
        <Card className="overflow-hidden">
          <div className={`h-1.5 w-full bg-gradient-to-r ${agent.accent}`} />
          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex rounded-2xl bg-white/[0.04] p-3">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-4xl font-semibold tracking-tight">{agent.name}</h2>
                <Badge className="capitalize">{agent.category}</Badge>
              </div>
              <p className="mt-4 text-base leading-8 text-slate-300">{agent.description}</p>
            </div>

            <div className="w-full max-w-sm rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Suggested prompts</p>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                {agent.starters.map((starter) => (
                  <div key={starter} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                    {starter}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <AgentChatPanel agentSlug={slug} />
      </div>
    </AppShell>
  );
}
