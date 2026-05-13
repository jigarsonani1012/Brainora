"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  BriefcaseBusiness,
  CreditCard,
  LayoutDashboard,
  PanelLeft,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { FloatingAssistant } from "@/components/assistant/floating-assistant";
import { useUiStore } from "@/store/ui-store";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/agents", label: "Agents", icon: Bot },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/profile", label: "Profile", icon: UserRound },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
];

export function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const assistantOpen = useUiStore((state) => state.assistantOpen);
  const toggleAssistant = useUiStore((state) => state.toggleAssistant);

  return (
    <div className="relative min-h-screen overflow-hidden text-[color:var(--shell-text)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_22%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.12),transparent_24%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <aside className="hidden w-[285px] shrink-0 rounded-[32px] border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] p-5 shadow-[0_18px_70px_var(--shell-shadow)] backdrop-blur-xl xl:flex xl:flex-col">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500">
              <Sparkles className="h-6 w-6 text-slate-950" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">Brainora</p>
              <p className="text-sm text-[color:var(--shell-muted)]">AI Operating System</p>
            </div>
          </div>

          <Badge className="mb-5 w-fit">12 agents online</Badge>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                    active
                      ? "bg-cyan-400/10 text-[color:var(--shell-text)] shadow-[0_10px_40px_rgba(59,130,246,0.12)]"
                      : "text-[color:var(--shell-muted)] hover:bg-[color:var(--shell-soft)] hover:text-[color:var(--shell-text)]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-[28px] border border-cyan-400/15 bg-gradient-to-br from-cyan-400/10 to-violet-500/10 p-5">
            <p className="text-sm font-semibold">Brainora Command Layer</p>
            <p className="mt-2 text-sm leading-6 text-[color:var(--shell-muted)]">
              Multi-provider orchestration, route-based agents, and a universal floating assistant
              built into one premium workspace.
            </p>
          </div>
        </aside>

        <main className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="mb-6 flex items-center justify-between rounded-[28px] border border-[color:var(--shell-border)] bg-[color:var(--shell-panel)] px-5 py-4 shadow-[0_18px_50px_var(--shell-shadow)] backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <button className="rounded-2xl border border-[color:var(--shell-border)] p-2 text-[color:var(--shell-muted)] xl:hidden">
                <PanelLeft className="h-5 w-5" />
              </button>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[color:var(--shell-muted)]">
                  Brainora
                </p>
                <h1 className="text-lg font-semibold tracking-tight">Multi-agent AI workspace</h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="secondary" className="hidden sm:inline-flex">
                <BriefcaseBusiness className="mr-2 h-4 w-4" />
                Team workspace
              </Button>
              <Button variant="ghost" onClick={toggleAssistant}>
                {assistantOpen ? "Hide Assistant" : "Show Assistant"}
              </Button>
            </div>
          </header>

          <div className="flex min-h-[calc(100vh-140px)] gap-6">
            <section className="min-w-0 flex-1">{children}</section>

            <AnimatePresence initial={false}>
              {assistantOpen ? (
                <motion.aside
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 18 }}
                  className="hidden w-[360px] shrink-0 2xl:block"
                >
                  <FloatingAssistant />
                </motion.aside>
              ) : null}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
