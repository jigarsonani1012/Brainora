import { AppShell } from "@/components/layout/app-shell";
import { Hero } from "@/components/dashboard/hero";
import { MetricsGrid } from "@/components/dashboard/metrics-grid";
import { AgentGrid } from "@/components/dashboard/agent-grid";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Hero />
        <MetricsGrid />
        <AgentGrid />
      </div>
    </AppShell>
  );
}
