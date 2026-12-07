"use client";

import { RotateCcw } from "lucide-react";
import { PressButton } from "@/components/kit";
import type { ReactNode } from "react";

export function DemoStage({ children, onReset, className = "" }: { children: ReactNode; onReset: () => void; className?: string }) {
  return (
    <div className={`demo-stage ${className}`}>
      <div className="demo-stage__grid" aria-hidden="true" />
      <PressButton type="button" variant="ghost" size="sm" className="demo-stage__reset" onClick={onReset} icon={<RotateCcw aria-hidden="true" size={14} />}>Reset</PressButton>
      <div className="demo-stage__content">{children}</div>
    </div>
  );
}
