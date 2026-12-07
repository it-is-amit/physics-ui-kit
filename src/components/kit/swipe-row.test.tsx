import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SwipeRow } from "@/components/kit/swipe-row";

describe("SwipeRow", () => {
  it("offers menu actions and a keyboard Delete alternative", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(<SwipeRow actions={[{ label: "Archive", tone: "accent", onAction }]}><span>Message preview</span></SwipeRow>);
    const row = screen.getByRole("group", { name: "Swipeable list item" });
    await user.click(screen.getByRole("button", { name: "Show row actions" }));
    await user.click(screen.getByRole("button", { name: "Archive" }));
    expect(onAction).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(row, { key: "Delete" });
    expect(screen.getByText("Item deleted")).toBeInTheDocument();
  });
});
