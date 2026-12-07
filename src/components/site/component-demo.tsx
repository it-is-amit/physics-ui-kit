"use client";

import { Archive, Check, Trash2 } from "lucide-react";
import { useState } from "react";
import { BouncyModal, PressButton, SnapSheet, SwipeRow, TagInput, toast } from "@/components/kit";
import { DemoStage } from "@/components/site/demo-stage";
import { PhysicsControls } from "@/components/site/physics-controls";
import { SPRING_PRESETS, type SpringConfig } from "@/lib/motion/springs";
import type { ComponentMeta } from "@/registry/components";

export function ComponentDemo({ component }: { component: ComponentMeta }) {
  const [physics, setPhysics] = useState<SpringConfig>(() => ({ ...SPRING_PRESETS[typeof component.physics === "string" ? component.physics : "natural"] }));
  const [resetKey, setResetKey] = useState(0);
  const [open, setOpen] = useState(false);
  const [buttonStatus, setButtonStatus] = useState<"idle" | "loading" | "success">("idle");
  const [tags, setTags] = useState(["React", "Motion"]);

  function reset() {
    setPhysics({ ...SPRING_PRESETS[typeof component.physics === "string" ? component.physics : "natural"] });
    setOpen(false);
    setButtonStatus("idle");
    setTags(["React", "Motion"]);
    setResetKey((key) => key + 1);
  }

  return (
    <div className="demo-layout">
      <DemoStage onReset={reset}>
        {component.slug === "press-button" ? (
          <div className="demo-stack">
            <PressButton status={buttonStatus} physics={physics} onClick={() => { setButtonStatus("loading"); window.setTimeout(() => setButtonStatus("success"), 500); }} icon={buttonStatus === "success" ? <Check aria-hidden="true" size={16} /> : undefined}>{buttonStatus === "success" ? "Saved" : "Save changes"}</PressButton>
            <PressButton variant="danger" size="sm" holdToConfirm onConfirm={() => toast.error("Destructive action confirmed", { description: "The hold completed without a shortcut." })}>Hold to confirm</PressButton>
            <p className="demo-caption">Press, release, interrupt. The velocity stays continuous.</p>
          </div>
        ) : null}
        {component.slug === "drop-toast" ? (
          <div className="demo-stack">
            <PressButton physics={physics} onClick={() => toast.success("Message archived", { description: "Hover the toast to pause its timer.", action: { label: "Undo", onClick: () => toast.info("Archive undone") } })}>Drop a notification</PressButton>
            <p className="demo-caption">Flick a toast or focus it and press Escape.</p>
          </div>
        ) : null}
        {component.slug === "bouncy-modal" ? (
          <PressButton onClick={() => setOpen(true)}>Open a focused dialog</PressButton>
        ) : null}
        {component.slug === "snap-sheet" ? (
          <PressButton onClick={() => setOpen(true)}>Peek into the sheet</PressButton>
        ) : null}
        {component.slug === "swipe-row" ? (
          <div className="demo-row-wrap">
            <SwipeRow key={resetKey} physics={physics} actions={[{ label: "Archive", icon: <Archive size={15} />, tone: "accent", onAction: () => toast.success("Archived") }, { label: "Delete", icon: <Trash2 size={15} />, tone: "danger", onAction: () => toast.error("Deleted") }]} onCommit={() => toast.error("Row committed")}>
              <div className="inbox-row-copy"><b>Quarterly product notes</b><span>Swipe or use the menu. The content stays readable.</span></div>
            </SwipeRow>
          </div>
        ) : null}
        {component.slug === "tag-input" ? (
          <div className="demo-tag-wrap"><TagInput value={tags} onChange={setTags} suggestions={["TypeScript", "Accessibility", "Performance", "Design"]} maxTags={5} placeholder="Add a skill…" /><p className="demo-caption">Drag chips to reorder. Paste a comma-separated list.</p></div>
        ) : null}
      </DemoStage>
      <PhysicsControls physics={physics} onChange={(next) => setPhysics((current) => ({ ...current, ...next }))} onReset={reset} />
      {component.slug === "bouncy-modal" ? <BouncyModal open={open} onOpenChange={setOpen} dismissible title="A dialog with mass" description="Try Escape, click outside, or drag down." physics={physics}><p className="modal-demo-copy">Focus is trapped here while the close spring finishes. Nothing vanishes halfway through the motion.</p></BouncyModal> : null}
      {component.slug === "snap-sheet" ? <SnapSheet open={open} onOpenChange={setOpen} title="Message details" description="A scrollable surface with intentional snap points." physics={physics}><div className="sheet-demo-copy"><p>Snap sheets work well for mobile details and desktop drawers because the content remains normal content.</p><p>Drag the header to move between 30%, 60%, and full height. The body can scroll without stealing the gesture.</p></div></SnapSheet> : null}
    </div>
  );
}
