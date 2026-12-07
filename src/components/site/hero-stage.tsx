"use client";

import { FallingTags } from "@/components/kit/falling-tags";

const heroTags = [
  { label: "Button", color: "var(--peach)" },
  { label: "Toast", color: "var(--lime)" },
  { label: "Card Stack", color: "var(--lilac)" },
  { label: "Modal", color: "var(--sky)" },
  { label: "Tags", color: "var(--peach)" },
  { label: "Physics", color: "var(--lime)" },
  { label: "Motion", color: "var(--lilac)" },
];

export function HeroStage() {
  return (
    <div className="noise relative min-h-[390px] overflow-hidden rounded-[28px] border-2 border-ink bg-surface p-4 shadow-[6px_6px_0_var(--ink)] sm:min-h-[460px] sm:p-6">
      <div className="absolute inset-x-5 top-5 z-20 flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-muted sm:inset-x-7 sm:top-7">
        <span>Hero playground</span>
        <span className="rounded-full border border-ink/20 bg-paper/80 px-3 py-1 normal-case tracking-normal">
          Go on, throw them.
        </span>
      </div>
      <div className="relative z-10 pt-12 sm:pt-14">
        <FallingTags
          items={heroTags}
          height={340}
          className="!rounded-[20px] !border-0 !bg-transparent !shadow-none"
        />
      </div>
      <div className="absolute inset-x-0 bottom-5 z-20 text-center text-xs font-semibold text-muted/80 sm:bottom-7">
        Drag a piece. Nothing precious here.
      </div>
    </div>
  );
}
