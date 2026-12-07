export type PhysicsConfig = {
  gravity: number;
  bounce: number;
  friction: number;
  airFriction: number;
  density: number;
};

export type PhysicsPreset = "moon" | "earth" | "jelly";

export type BodyShape = "rectangle" | "circle";

export type BodyOptions = {
  width?: number;
  height?: number;
  shape?: BodyShape;
  x?: number;
  y?: number;
  angle?: number;
  density?: number;
  bounce?: number;
  friction?: number;
  airFriction?: number;
  isStatic?: boolean;
};

export const DEFAULT_PHYSICS_CONFIG: PhysicsConfig = {
  gravity: 1,
  bounce: 0.5,
  friction: 0.1,
  airFriction: 0.01,
  density: 0.002,
};

export const PHYSICS_PRESETS: Record<PhysicsPreset, PhysicsConfig> = {
  moon: { gravity: 0.16, bounce: 0.42, friction: 0.08, airFriction: 0.01, density: 0.002 },
  earth: { ...DEFAULT_PHYSICS_CONFIG },
  jelly: { gravity: 1.2, bounce: 0.86, friction: 0.24, airFriction: 0.018, density: 0.0025 },
};

const LIMITS = {
  gravity: [0, 3],
  bounce: [0, 1],
  friction: [0, 1],
  airFriction: [0, 0.1],
  density: [0.0005, 0.01],
} as const;

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function clampPhysicsConfig(
  next: Partial<PhysicsConfig>,
  base: PhysicsConfig = DEFAULT_PHYSICS_CONFIG,
): PhysicsConfig {
  return {
    gravity: clamp(next.gravity ?? base.gravity, ...LIMITS.gravity),
    bounce: clamp(next.bounce ?? base.bounce, ...LIMITS.bounce),
    friction: clamp(next.friction ?? base.friction, ...LIMITS.friction),
    airFriction: clamp(next.airFriction ?? base.airFriction, ...LIMITS.airFriction),
    density: clamp(next.density ?? base.density, ...LIMITS.density),
  };
}

export function presetConfig(preset: PhysicsPreset) {
  return { ...PHYSICS_PRESETS[preset] };
}
