import { describe, expect, it } from "vitest";
import { syncBodyToDom } from "@/lib/physics/sync-dom";

describe("syncBodyToDom", () => {
  it("writes a compositor-friendly transform from a body's cached size", () => {
    const element = document.createElement("div");
    syncBodyToDom({
      element,
      width: 40,
      height: 20,
      body: { position: { x: 80, y: 60 }, angle: 0.25 } as never,
    });
    expect(element.style.transform).toBe("translate3d(60px, 50px, 0px) rotate(0.25rad)");
  });
});
