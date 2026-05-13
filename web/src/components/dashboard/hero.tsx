import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.16),transparent_28%)]" />
      <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <Badge>AI SaaS Operating System</Badge>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Brainora unifies multi-agent AI workflows into one premium operating layer.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
            Run specialist agents for code, research, finance, marketing, study, automation, and
            more. Stream answers in real time, keep multi-chat history organized, and give users a
            global assistant that actually helps them navigate.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/agents/code">
              <Button>
                Open Coding Agent
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/agents">
              <Button variant="secondary">Explore all agents</Button>
            </Link>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-slate-950/50 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-200">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium">Universal Assistant</p>
              <p className="text-sm text-slate-400">Global floating help layer</p>
            </div>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
            <p>Routes users to the best AI agent for the task.</p>
            <p>Explains product capabilities without sounding robotic.</p>
            <p>Keeps the product approachable even when the stack is powerful.</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
