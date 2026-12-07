"use client";

import { useState } from "react";
import { motion, useSpring } from "motion/react";
import { PressButton } from "@/components/kit";
import { dampingRatio, approximateSettleTime, resolveSpring, SPRING_PRESETS, type SpringPresetName } from "@/lib/motion/springs";

export function SpringVisualizer() {
  const [preset, setPreset] = useState<SpringPresetName>("natural");
  const [active, setActive] = useState(false);
  const spring = resolveSpring(preset);
  const x = useSpring(0, { stiffness: spring.stiffness, damping: spring.damping, mass: spring.mass });
  const ratio = dampingRatio(spring);
  return (
    <div className="visualizer">
      <div className="visualizer__top"><div><p className="mono-label">Spring visualizer</p><h3>Same destination.<br /><em>Different feeling.</em></h3></div><span className="visualizer__ratio">ζ {ratio.toFixed(2)}</span></div>
      <div className="visualizer__track"><motion.div className="visualizer__orb" style={{ x }} animate={{ scale: active ? [1, 0.84, 1.06, 1] : 1 }} transition={{ duration: 0.5, ease: "easeOut" }} onAnimationComplete={() => setActive(false)} /><span className="visualizer__target" /></div>
      <div className="visualizer__controls"><div className="visualizer__presets">{(Object.keys(SPRING_PRESETS) as SpringPresetName[]).map((name) => <PressButton key={name} type="button" size="sm" variant="ghost" aria-pressed={name === preset} className={`visualizer-preset ${name === preset ? "active" : ""}`} onClick={() => { setPreset(name); x.set(0); }}>{name}</PressButton>)}</div><PressButton size="sm" variant="outline" onClick={() => { setActive(true); x.set(210); }}>Play spring</PressButton></div>
      <div className="visualizer__footer"><span>{spring.stiffness} stiffness · {spring.damping} damping · {spring.mass} mass</span><span>settles ≈ {Math.round(approximateSettleTime(spring) * 1000)}ms</span></div>
    </div>
  );
}
