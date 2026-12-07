"use client";

import { RotateCcw } from "lucide-react";
import { PHYSICS_PRESETS, type PhysicsConfig, type PhysicsPreset } from "@/lib/physics/config";

export type PhysicsControlKey = keyof Pick<
  PhysicsConfig,
  "gravity" | "bounce" | "friction" | "airFriction"
>;

const labels: Record<PhysicsControlKey, string> = {
  gravity: "Gravity",
  bounce: "Bounce",
  friction: "Friction",
  airFriction: "Air drag",
};

const ranges: Record<PhysicsControlKey, { min: number; max: number; step: number }> = {
  gravity: { min: 0, max: 3, step: 0.01 },
  bounce: { min: 0, max: 1, step: 0.01 },
  friction: { min: 0, max: 1, step: 0.01 },
  airFriction: { min: 0, max: 0.1, step: 0.001 },
};

export type SpringControlConfig = { stiffness: number; damping: number };

export function PhysicsControls({
  config,
  onChange,
  onReset,
  controls = ["gravity", "bounce", "friction"],
  spring,
  onSpringChange,
}: {
  config: PhysicsConfig;
  onChange: (next: Partial<PhysicsConfig>) => void;
  onReset: () => void;
  controls?: PhysicsControlKey[];
  spring?: SpringControlConfig;
  onSpringChange?: (next: Partial<SpringControlConfig>) => void;
}) {
  function applyPreset(preset: PhysicsPreset) {
    onChange(PHYSICS_PRESETS[preset]);
  }

  return (
    <aside className="rounded-[24px] border-2 border-ink bg-surface p-5 shadow-[4px_4px_0_var(--ink)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent">
            Tinker panel
          </p>
          <h2 className="display mt-1 text-2xl font-black tracking-[-0.05em]">Give it a nudge.</h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-muted transition-transform hover:-rotate-45 hover:text-ink"
          aria-label="Reset demo"
        >
          <RotateCcw aria-hidden="true" size={16} />
        </button>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {(["moon", "earth", "jelly"] as PhysicsPreset[]).map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => applyPreset(preset)}
            className="min-h-10 rounded-full border-2 border-ink/20 px-3 text-xs font-bold capitalize text-muted transition-colors hover:border-ink hover:text-ink"
          >
            {preset}
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-5">
        {controls.map((key) => {
          const range = ranges[key];
          const value = config[key];
          return (
            <label key={key} className="block">
              <span className="mb-2 flex items-center justify-between text-sm font-bold">
                <span>{labels[key]}</span>
                <output className="font-mono text-xs text-muted">
                  {value.toFixed(key === "airFriction" ? 3 : 2)}
                </output>
              </span>
              <input
                type="range"
                min={range.min}
                max={range.max}
                step={range.step}
                value={value}
                onChange={(event) => onChange({ [key]: Number(event.target.value) })}
                className="w-full accent-[var(--accent)]"
              />
            </label>
          );
        })}
      </div>
      {spring && onSpringChange ? (
        <div className="mt-7 border-t border-ink/10 pt-6">
          <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent">
            Spring
          </p>
          <div className="space-y-5">
            {(["stiffness", "damping"] as const).map((key) => {
              const range =
                key === "stiffness"
                  ? { min: 100, max: 800, step: 1 }
                  : { min: 5, max: 80, step: 1 };
              return (
                <label key={key} className="block">
                  <span className="mb-2 flex items-center justify-between text-sm font-bold">
                    <span className="capitalize">{key}</span>
                    <output className="font-mono text-xs text-muted">{spring[key]}</output>
                  </span>
                  <input
                    type="range"
                    min={range.min}
                    max={range.max}
                    step={range.step}
                    value={spring[key]}
                    onChange={(event) => onSpringChange({ [key]: Number(event.target.value) })}
                    className="w-full accent-[var(--accent)]"
                  />
                </label>
              );
            })}
          </div>
        </div>
      ) : null}
    </aside>
  );
}
