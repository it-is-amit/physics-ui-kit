"use client";

import { Accessibility } from "lucide-react";
import { useTheme } from "@/components/site/theme-provider";

export function MotionToggle() {
  const { reducedMotion, setReducedMotion } = useTheme();

  return (
    <button
      type="button"
      aria-pressed={reducedMotion}
      onClick={() => setReducedMotion(!reducedMotion)}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink/20 px-3 text-sm font-semibold text-muted transition-colors hover:border-ink hover:text-ink"
    >
      <Accessibility aria-hidden="true" size={16} />
      {reducedMotion ? "Motion reduced" : "Reduce motion"}
    </button>
  );
}
