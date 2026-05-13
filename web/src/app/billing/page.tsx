import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BillingPage() {
  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          {
            name: "Starter",
            price: "$19",
            points: ["3 agents", "50k tokens", "Single user", "Basic analytics"],
          },
          {
            name: "Pro",
            price: "$59",
            points: ["All agents", "250k tokens", "Realtime streaming", "Priority support"],
          },
          {
            name: "Scale",
            price: "Custom",
            points: ["Unlimited seats", "Admin controls", "Custom providers", "SLA support"],
          },
        ].map((plan) => (
          <Card key={plan.name} className="flex h-full flex-col">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{plan.name}</p>
            <h2 className="mt-3 text-4xl font-semibold">{plan.price}</h2>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              {plan.points.map((point) => (
                <p key={point}>• {point}</p>
              ))}
            </div>
            <Button className="mt-auto">Choose plan</Button>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
