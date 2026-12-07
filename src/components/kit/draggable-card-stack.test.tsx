import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DraggableCardStack, directionFor } from "@/components/kit/draggable-card-stack";

describe("DraggableCardStack", () => {
  it("chooses a direction only after distance or velocity crosses the threshold", () => {
    expect(directionFor(80, 0, 120)).toBeNull();
    expect(directionFor(-10, -600, 120)).toBe("left");
    expect(directionFor(140, 0, 120)).toBe("right");
  });

  it("supports arrow keys as an accessible swipe alternative", async () => {
    const user = userEvent.setup();
    const onSwipe = vi.fn();
    render(
      <DraggableCardStack
        items={[
          { id: "one", content: <span>One</span> },
          { id: "two", content: <span>Two</span> },
        ]}
        onSwipe={onSwipe}
      />,
    );
    const stack = screen.getByRole("region", { name: "Draggable card stack" });
    stack.focus();
    await user.keyboard("{ArrowRight}");
    expect(onSwipe).toHaveBeenCalledWith("one", "right");
    expect(screen.getByText("Two")).toBeInTheDocument();
  });
});
