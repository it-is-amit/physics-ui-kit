import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PressButton } from "@/components/kit/press-button";

describe("PressButton", () => {
  it("exposes a native loading state and preserves the accessible name", () => {
    render(<PressButton loading>Save changes</PressButton>);
    const button = screen.getByRole("button", { name: "Save changes" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("confirms a pointer hold only after the hold threshold", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(<PressButton holdToConfirm onConfirm={onConfirm}>Delete all</PressButton>);
    const button = screen.getByRole("button", { name: "Delete all" });

    fireEvent.pointerDown(button);
    vi.advanceTimersByTime(799);
    expect(onConfirm).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onConfirm).toHaveBeenCalledTimes(1);
    fireEvent.pointerUp(button);
    vi.useRealTimers();
  });

  it("cancels a hold when the pointer leaves", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(<PressButton holdToConfirm onConfirm={onConfirm}>Delete all</PressButton>);
    const button = screen.getByRole("button", { name: "Delete all" });
    fireEvent.pointerDown(button);
    fireEvent.pointerLeave(button);
    vi.advanceTimersByTime(900);
    expect(onConfirm).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});
