import { Card } from "@/components/ui/card";
import { dashboardMetrics } from "@/services/dashboard";

export function MetricsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {dashboardMetrics.map((metric) => (
        <Card key={metric.label}>
          <p className="text-sm text-slate-400">{metric.label}</p>
          <p className="mt-4 text-3xl font-semibold tracking-tight">{metric.value}</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">{metric.hint}</p>
        </Card>
      ))}
    </div>
  );
}
