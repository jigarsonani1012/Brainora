import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/dashboard/hero";
import { AgentGrid } from "@/components/dashboard/agent-grid";
import { Button } from "@/components/ui/button";
import { AppShell } from "@/components/layout/app-shell";

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <Hero />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Explore Agents</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Specialists for every workflow</h2>
          </div>
          <Link href="/dashboard">
            <Button variant="secondary">
              Open dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <AgentGrid />
      </div>
    </AppShell>
  );
}
