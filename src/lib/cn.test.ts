import { describe, expect, it } from "vitest";
import { cn } from "@/lib/cn";

describe("cn", () => {
  it("merges conditional classes and resolves Tailwind conflicts", () => {
    expect(cn("rounded-lg bg-paper", false && "hidden", "bg-accent")).toBe("rounded-lg bg-accent");
  });
});
