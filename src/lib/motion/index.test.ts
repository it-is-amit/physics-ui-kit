import { describe, expect, it } from "vitest";
import { SPRING_PRESETS } from "@/lib/motion";

describe("motion exports", () => {
  it("includes the complete public preset vocabulary", () => {
    expect(Object.keys(SPRING_PRESETS)).toEqual([
      "snappy",
      "natural",
      "playful",
      "bouncy",
      "heavy",
      "floaty",
    ]);
  });
});
