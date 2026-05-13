import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Settings</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">Workspace preferences</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "Theme switching with next-themes",
              "Preferred AI provider",
              "Streaming animation speed",
              "Default startup agent",
              "Notifications and toasts",
              "Usage privacy controls",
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
