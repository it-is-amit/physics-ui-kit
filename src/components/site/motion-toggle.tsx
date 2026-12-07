"use client";

import { Accessibility } from "lucide-react";
import { PressButton } from "@/components/kit";
import { useTheme } from "@/components/site/theme-provider";

export function MotionToggle() {
  const { reducedMotion, setReducedMotion } = useTheme();
  return (
    <PressButton type="button" variant="ghost" size="sm" className="footer-motion-toggle" aria-pressed={reducedMotion} onClick={() => setReducedMotion(!reducedMotion)} icon={<Accessibility aria-hidden="true" size={14} />}>
      {reducedMotion ? "Motion reduced" : "Reduce motion"}
    </PressButton>
  );
}
