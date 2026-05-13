import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <AppShell>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Admin Control</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">Manage users, agents, prompts, and usage</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "User lifecycle management",
              "Agent prompt governance",
              "Subscription oversight",
              "Usage analytics",
              "Provider cost visibility",
              "Feature flags and rollout safety",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Current Focus</p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
            <p>Moderate agent quality and adjust provider routing.</p>
            <p>Track active subscriptions and plan limits.</p>
            <p>Review top-performing agents and feature adoption.</p>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
