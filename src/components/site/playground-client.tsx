"use client";

import { Archive, Trash2 } from "lucide-react";
import { useState } from "react";
import { BouncyModal, PressButton, SnapSheet, SwipeRow, TagInput, toast } from "@/components/kit";
import { DemoStage } from "@/components/site/demo-stage";
import { PhysicsControls } from "@/components/site/physics-controls";
import { SPRING_PRESETS, type SpringConfig } from "@/lib/motion/springs";

export function PlaygroundClient() {
  const [physics, setPhysics] = useState<SpringConfig>({ ...SPRING_PRESETS.natural });
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [tags, setTags] = useState(["Motion", "A11y"]);
  const [key, setKey] = useState(0);
  function reset() { setPhysics({ ...SPRING_PRESETS.natural }); setModalOpen(false); setSheetOpen(false); setTags(["Motion", "A11y"]); setKey((current) => current + 1); }
  return <div className="playground-layout"><div className="playground-demos"><DemoStage onReset={reset}><div className="playground-stack"><p className="mono-label">PressButton + DropToast</p><PressButton magnetic physics={physics} onClick={() => toast.success("A useful notification", { description: "It can be interrupted, paused, or dismissed." })}>Trigger a toast</PressButton><p className="demo-caption">Move toward the button for a subtle pull, then interrupt the release.</p></div></DemoStage><DemoStage onReset={reset}><div className="playground-stack"><p className="mono-label">SwipeRow</p><SwipeRow key={key} physics={physics} actions={[{ label: "Archive", icon: <Archive size={15} />, tone: "accent", onAction: () => toast.success("Archived") }, { label: "Delete", icon: <Trash2 size={15} />, tone: "danger", onAction: () => toast.error("Deleted") }]} onCommit={() => toast.error("Row committed")}><div className="inbox-row-copy"><b>One row, several paths</b><span>Swipe, open the menu, press Delete, or use Enter.</span></div></SwipeRow></div></DemoStage><DemoStage onReset={reset}><div className="playground-stack"><p className="mono-label">TagInput + overlays</p><TagInput value={tags} onChange={setTags} suggestions={["TypeScript", "Keyboard", "Springs"]} /><div className="playground-actions"><PressButton variant="outline" onClick={() => setSheetOpen(true)}>Open sheet</PressButton><PressButton variant="outline" onClick={() => setModalOpen(true)}>Open modal</PressButton></div></div></DemoStage></div><PhysicsControls physics={physics} onChange={(next) => setPhysics((current) => ({ ...current, ...next }))} onReset={reset} /><BouncyModal open={modalOpen} onOpenChange={setModalOpen} title="A focused modal" description="The exit is animated before the dialog unmounts." physics={physics}><p className="modal-demo-copy">Try Escape, outside click, or drag down. When dismissible is false, the same surface can wobble instead of losing your draft.</p></BouncyModal><SnapSheet open={sheetOpen} onOpenChange={setSheetOpen} title="A useful sheet" description="Scroll the content, drag the handle, or press Escape." physics={physics}><div className="sheet-demo-copy"><p>Snap points are percentages or pixels. Release velocity chooses the next useful point.</p><p>Normal touch scrolling stays available in the content area.</p></div></SnapSheet></div>;
}
