import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ElasticButton } from "@/components/kit/elastic-button";

describe("ElasticButton", () => {
  it("keeps a native button available when reduced motion is requested", () => {
    const original = window.matchMedia;
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }) as typeof window.matchMedia;
    render(<ElasticButton>Still works</ElasticButton>);
    expect(screen.getByRole("button", { name: "Still works" })).toBeInTheDocument();
    window.matchMedia = original;
  });
});
