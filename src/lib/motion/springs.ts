import type { Transition } from "motion/react";

export type SpringPresetName = "snappy" | "natural" | "playful" | "bouncy" | "heavy" | "floaty";

export type SpringConfig = {
  stiffness: number;
  damping: number;
  mass: number;
  restDelta?: number;
  restSpeed?: number;
};

export type SpringPhysics = SpringPresetName | Partial<SpringConfig> | undefined;

export const SPRING_PRESETS: Record<SpringPresetName, SpringConfig> = {
  // Damping ratio 0.76: quick, controlled settling for small controls.
  snappy: { stiffness: 500, damping: 34, mass: 1, restDelta: 0.001, restSpeed: 0.001 },
  // Damping ratio 0.81: close to critically damped, natural and calm.
  natural: { stiffness: 220, damping: 24, mass: 1, restDelta: 0.001, restSpeed: 0.001 },
  // Damping ratio 0.56: a friendly, visible overshoot without a long tail.
  playful: { stiffness: 260, damping: 18, mass: 1, restDelta: 0.001, restSpeed: 0.001 },
  // Damping ratio 0.46: roughly one to three clear oscillations.
  bouncy: { stiffness: 300, damping: 16, mass: 1, restDelta: 0.001, restSpeed: 0.001 },
  // Damping ratio 0.60: larger objects feel slower and heavier.
  heavy: { stiffness: 140, damping: 20, mass: 2, restDelta: 0.001, restSpeed: 0.001 },
  // Damping ratio 0.58: gentle movement for ambient surfaces.
  floaty: { stiffness: 90, damping: 11, mass: 1, restDelta: 0.001, restSpeed: 0.001 },
};

export function resolveSpring(physics: SpringPhysics, fallback: SpringPresetName = "natural"): SpringConfig {
  const base = typeof physics === "string" ? SPRING_PRESETS[physics] : SPRING_PRESETS[fallback];
  return {
    ...base,
    ...(typeof physics === "object" ? physics : {}),
  };
}

export function springTransition(physics: SpringPhysics, fallback: SpringPresetName = "natural"): Transition {
  const spring = resolveSpring(physics, fallback);
  return {
    type: "spring",
    stiffness: spring.stiffness,
    damping: spring.damping,
    mass: spring.mass,
    restDelta: spring.restDelta,
    restSpeed: spring.restSpeed,
  };
}

export function dampingRatio({ stiffness, damping, mass }: SpringConfig) {
  return damping / (2 * Math.sqrt(stiffness * mass));
}

export function approximateSettleTime(config: SpringConfig) {
  const ratio = dampingRatio(config);
  const naturalFrequency = Math.sqrt(config.stiffness / config.mass);
  const envelope = ratio * naturalFrequency;
  return Math.min(0.8, Math.max(0.16, 4.6 / Math.max(1, envelope)));
}
