import Link from "next/link";
import * as Icons from "lucide-react";
import { agents } from "@/features/agents/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function AgentGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {agents.map((agent) => {
        const Icon = ((Icons as unknown) as Record<string, Icons.LucideIcon>)[agent.icon] || Icons.Bot;

        return (
          <Link key={agent.id} href={`/agents/${agent.slug}`}>
            <Card className="group h-full transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25">
              <div className={`inline-flex rounded-2xl bg-gradient-to-r ${agent.accent} p-[1px]`}>
                <div className="rounded-2xl bg-slate-950/90 p-3">
                  <Icon className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{agent.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{agent.tagline}</p>
                </div>
                <Badge className="capitalize">{agent.category}</Badge>
              </div>
              <div className="mt-5 space-y-2 text-sm text-slate-500">
                {agent.capabilities.map((capability) => (
                  <p key={capability}>- {capability}</p>
                ))}
              </div>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
