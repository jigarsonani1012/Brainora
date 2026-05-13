import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Profile</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">Operator Overview</h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
            <p>Name: Brainora Demo User</p>
            <p>Email: demo@brainora.ai</p>
            <p>Plan: Pro</p>
            <p>Preferred provider: OpenAI</p>
          </div>
        </Card>

        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Recent Activity</p>
          <div className="mt-4 space-y-3">
            {[
              "Opened Coding Agent workspace",
              "Streamed a research summary",
              "Updated automation settings",
              "Viewed admin analytics dashboard",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
