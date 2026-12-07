"use client";

import { RotateCcw } from "lucide-react";
import { type ReactNode } from "react";

export function DemoStage({ children, onReset }: { children: ReactNode; onReset: () => void }) {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[28px] border-2 border-ink bg-surface p-4 shadow-[5px_5px_0_var(--ink)] sm:p-6">
      <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(var(--grid-line)_1px,transparent_1px)] [background-size:18px_18px]" />
      <button
        type="button"
        onClick={onReset}
        className="absolute right-4 top-4 z-20 inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-ink bg-paper px-3 text-xs font-bold shadow-[2px_2px_0_var(--ink)] transition-transform hover:-translate-y-0.5"
      >
        <RotateCcw aria-hidden="true" size={14} /> Reset
      </button>
      <div className="relative z-10 flex min-h-[328px] items-center justify-center pt-8">
        {children}
      </div>
    </div>
  );
}
