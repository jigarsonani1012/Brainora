"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  if (!resolvedTheme) {
    return (
      <Button variant="ghost" className="gap-2">
        <SunMedium className="h-4 w-4" />
        Theme
      </Button>
    );
  }

  const isDark = resolvedTheme !== "light";

  return (
    <Button
      variant="ghost"
      className="gap-2"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      type="button"
    >
      {isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
      {isDark ? "Light mode" : "Dark mode"}
    </Button>
  );
}
