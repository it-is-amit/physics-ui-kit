import { describe, expect, it } from "vitest";
import { dampingRatio, resolveSpring, approximateSettleTime, SPRING_PRESETS } from "@/lib/motion/springs";

describe("spring helpers", () => {
  it("resolves named and custom physics without dropping defaults", () => {
    expect(resolveSpring("bouncy")).toMatchObject(SPRING_PRESETS.bouncy);
    expect(resolveSpring({ stiffness: 100 }, "snappy")).toMatchObject({ stiffness: 100, damping: 34, mass: 1 });
  });

  it("calculates the damping ratio and a bounded settle estimate", () => {
    expect(dampingRatio(SPRING_PRESETS.natural)).toBeCloseTo(0.81, 1);
    expect(approximateSettleTime(SPRING_PRESETS.bouncy)).toBeGreaterThan(0);
    expect(approximateSettleTime(SPRING_PRESETS.bouncy)).toBeLessThanOrEqual(0.8);
  });
});
