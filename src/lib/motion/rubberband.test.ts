import { describe, expect, it } from "vitest";
import { rubberband, nearestIndex } from "@/lib/motion/rubberband";

describe("rubberband", () => {
  it("resists both directions and never changes a value in bounds", () => {
    expect(rubberband(0, 300)).toBe(0);
    expect(rubberband(60, 300)).toBeLessThan(60);
    expect(rubberband(-60, 300)).toBeGreaterThan(-60);
    expect(nearestIndex([100, 300, 600], 340)).toBe(1);
  });
});
