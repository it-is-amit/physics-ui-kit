import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SnapSheet } from "@/components/kit/snap-sheet";

describe("SnapSheet", () => {
  it("keeps a controlled dialog present long enough to report Escape", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<SnapSheet open onOpenChange={onOpenChange} title="Details"><p>Readable details</p></SnapSheet>);
    expect(screen.getByRole("dialog", { name: "Details" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
