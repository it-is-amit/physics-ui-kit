import { describe, expect, it } from "vitest";
import {
  dismissToast,
  enqueueToast,
  type ToastItem,
  type ToastState,
} from "@/components/kit/gravity-toast";

function item(id: string): ToastItem {
  return { id, title: id, tone: "info", duration: 1000 };
}

describe("toast queue", () => {
  it("keeps six notifications visible and queues the rest", () => {
    let state: ToastState = { visible: [], queued: [] };
    for (let index = 0; index < 8; index += 1) state = enqueueToast(state, item(String(index)));
    expect(state.visible).toHaveLength(6);
    expect(state.queued).toHaveLength(2);
  });

  it("promotes the oldest queued notification when one expires", () => {
    const state: ToastState = { visible: [item("visible")], queued: [item("queued")] };
    const next = dismissToast(state, "visible");
    expect(next.visible.map((toast) => toast.id)).toEqual(["queued"]);
    expect(next.queued).toHaveLength(0);
  });
});
