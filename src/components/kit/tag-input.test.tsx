import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TagInput } from "@/components/kit/tag-input";

describe("TagInput", () => {
  it("adds with Enter, rejects duplicates, and removes with Backspace", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TagInput defaultValue={["React"]} onChange={onChange} aria-label="Recipients" />);
    const input = screen.getByRole("textbox", { name: "Recipients" });

    await user.type(input, "Motion");
    await user.keyboard("{Enter}");
    expect(screen.getByText("Motion")).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith(["React", "Motion"]);

    await user.type(input, "React");
    await user.keyboard("{Enter}");
    expect(screen.getByRole("alert")).toHaveTextContent("already here");

    await user.clear(input);
    await user.keyboard("{Backspace}");
    expect(screen.queryByText("Motion")).not.toBeInTheDocument();
  });

  it("parses comma-separated paste and enforces validation", () => {
    render(<TagInput validateTag={(tag) => tag.length > 2 || "Use at least three characters"} aria-label="Labels" />);
    const input = screen.getByRole("textbox", { name: "Labels" });
    fireEvent.paste(input, { clipboardData: { getData: () => "ui,go" } });
    expect(screen.queryByText("ui")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("at least three");
  });
});
