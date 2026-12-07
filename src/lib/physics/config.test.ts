import { describe, expect, it } from "vitest";
import { clampPhysicsConfig, DEFAULT_PHYSICS_CONFIG, presetConfig } from "@/lib/physics/config";

describe("physics config", () => {
  it("fills missing values from the defaults", () => {
    expect(clampPhysicsConfig({ gravity: 2 })).toEqual({
      ...DEFAULT_PHYSICS_CONFIG,
      gravity: 2,
    });
  });

  it("clamps values to safe engine limits", () => {
    expect(clampPhysicsConfig({ gravity: -2, bounce: 4, airFriction: 2, density: 0 })).toEqual({
      gravity: 0,
      bounce: 1,
      friction: 0.1,
      airFriction: 0.1,
      density: 0.0005,
    });
  });

  it("returns independent preset objects", () => {
    const first = presetConfig("moon");
    first.gravity = 3;
    expect(presetConfig("moon").gravity).toBe(0.16);
  });
});
