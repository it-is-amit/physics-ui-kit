import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BouncyModal } from "@/components/kit/bouncy-modal";

describe("BouncyModal", () => {
  it("reports Escape through Radix's controlled callback", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <BouncyModal
        open
        onOpenChange={onOpenChange}
        title="Physics"
        description="A little dialog with weight."
      >
        <p>Modal content</p>
      </BouncyModal>,
    );
    expect(screen.getByRole("dialog", { name: "Physics" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("does not dismiss a protected dialog from outside interaction", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <BouncyModal open onOpenChange={onOpenChange} dismissible={false} title="Unsaved draft">
        <p>Keep editing</p>
      </BouncyModal>,
    );
    await user.click(document.querySelector(".bouncy-modal__backdrop") as HTMLElement);
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
    expect(screen.getByRole("dialog", { name: "Unsaved draft" })).toBeInTheDocument();
  });
});
