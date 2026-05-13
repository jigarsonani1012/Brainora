import { AppShell } from "@/components/layout/app-shell";
import { AgentGrid } from "@/components/dashboard/agent-grid";

export default function AgentsPage() {
  return (
    <AppShell>
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Agent Catalog</p>
        <h2 className="text-4xl font-semibold tracking-tight">Choose an AI specialist</h2>
        <p className="max-w-3xl text-sm leading-7 text-slate-400">
          Route users into focused workspaces with dynamic routes like <code>/agents/code</code>,
          <code> /agents/research</code>, and <code>/agents/finance</code>.
        </p>
        <AgentGrid />
      </div>
    </AppShell>
  );
}
