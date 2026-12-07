import { describe, expect, it } from "vitest";
import { pointerVelocity, speed, velocityRotation, velocitySquash } from "@/lib/motion/velocity";

describe("velocity helpers", () => {
  it("preserves release velocity and derives secondary motion", () => {
    const velocity = pointerVelocity({ x: 0, y: 0 }, { x: 40, y: -20 }, 16);
    expect(velocity.x).toBeCloseTo(41.67, 1);
    expect(speed(velocity)).toBeGreaterThan(40);
    expect(velocityRotation(velocity)).toBeGreaterThan(0);
    expect(velocitySquash(velocity).x).toBeGreaterThan(1);
  });
});
