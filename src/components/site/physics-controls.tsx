"use client";

import { RotateCcw } from "lucide-react";
import { PressButton } from "@/components/kit";
import { dampingRatio, approximateSettleTime, resolveSpring, SPRING_PRESETS, type SpringConfig, type SpringPhysics, type SpringPresetName } from "@/lib/motion/springs";

function graphPath(spring: SpringConfig) {
  const ratio = dampingRatio(spring);
  const natural = Math.sqrt(spring.stiffness / spring.mass);
  const damped = natural * Math.sqrt(Math.max(0.001, 1 - ratio * ratio));
  const points = Array.from({ length: 88 }, (_, index) => {
    const time = (index / 87) * 1.2;
    const envelope = Math.exp(-ratio * natural * time);
    const value = ratio < 1
      ? 1 - envelope * (Math.cos(damped * time) + (ratio / Math.sqrt(Math.max(0.001, 1 - ratio * ratio))) * Math.sin(damped * time))
      : 1 - Math.exp(-natural * time);
    return `${(index / 87) * 240},${58 - Math.max(-1.2, Math.min(1.2, value)) * 32}`;
  });
  return `M ${points.join(" L ")}`;
}

export function PhysicsControls({ physics, onChange, onReset }: { physics: SpringPhysics; onChange: (next: Partial<SpringConfig>) => void; onReset: () => void }) {
  const spring = resolveSpring(physics);
  const ratio = dampingRatio(spring);
  const settle = approximateSettleTime(spring);

  return (
    <aside className="controls-panel">
      <div className="controls-panel__heading">
        <div><p className="mono-label">Spring lab</p><h2>Feel the curve.</h2></div>
        <PressButton type="button" variant="ghost" size="sm" className="controls-panel__reset" onClick={onReset} aria-label="Reset spring controls" icon={<RotateCcw aria-hidden="true" size={15} />} />
      </div>
      <div className="spring-graph" aria-label={`Spring graph with damping ratio ${ratio.toFixed(2)}`}>
        <svg viewBox="0 0 240 80" role="img" aria-hidden="true"><path d="M 0 58 H 240" className="spring-graph__axis" /><path d={graphPath(spring)} className="spring-graph__path" /></svg>
        <div className="spring-graph__stats"><span>ζ {ratio.toFixed(2)}</span><span>settles ≈ {Math.round(settle * 1000)}ms</span></div>
      </div>
      <div className="controls-panel__presets" aria-label="Spring presets">
        {(Object.keys(SPRING_PRESETS) as SpringPresetName[]).map((preset) => <PressButton type="button" key={preset} size="sm" variant="ghost" onClick={() => onChange(SPRING_PRESETS[preset])} className="preset-chip">{preset}</PressButton>)}
      </div>
      <div className="controls-panel__sliders">
        <SpringSlider label="Stiffness" value={spring.stiffness} min={60} max={700} step={1} onChange={(value) => onChange({ stiffness: value })} />
        <SpringSlider label="Damping" value={spring.damping} min={4} max={80} step={1} onChange={(value) => onChange({ damping: value })} />
        <SpringSlider label="Mass" value={spring.mass} min={0.5} max={3} step={0.1} onChange={(value) => onChange({ mass: value })} />
      </div>
    </aside>
  );
}

function SpringSlider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void }) {
  return <label className="spring-slider"><span><b>{label}</b><output>{value.toFixed(step < 1 ? 1 : 0)}</output></span><input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} /></label>;
}
