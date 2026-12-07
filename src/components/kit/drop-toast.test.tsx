import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Toaster, toast } from "@/components/kit/drop-toast";

describe("DropToast", () => {
  it("supports update-by-id, actions, and dismissal", async () => {
    const user = userEvent.setup();
    render(<Toaster />);
    const id = toast.info("Uploading", { duration: Infinity, action: { label: "Undo", onClick: () => undefined } });
    expect(await screen.findByText("Uploading")).toBeInTheDocument();

    toast.update(id, { message: "Uploaded", tone: "success" });
    expect(await screen.findByText("Uploaded")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Undo" }));
    await waitFor(() => expect(screen.queryByText("Uploaded")).not.toBeInTheDocument());
  });

  it("dismisses with Escape while keeping the live-region semantics", async () => {
    const user = userEvent.setup();
    render(<Toaster />);
    toast.error("Something went wrong", { duration: Infinity });
    const toastCard = await screen.findByRole("alert");
    toastCard.focus();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Something went wrong")).not.toBeInTheDocument());
  });
});
