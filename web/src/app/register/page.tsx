import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Create account</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">Launch your AI workspace</h2>
          <div className="mt-6 space-y-4">
            <Input placeholder="Full name" />
            <Input placeholder="Email address" />
            <Input placeholder="Password" type="password" />
            <Button className="w-full">Create account</Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
