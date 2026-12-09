"use client";

import { Archive, ChevronRight, Clock3, Mail, Plus, Send, Trash2, UserPlus } from "lucide-react";
import { useState } from "react";
import { BouncyModal, PressButton, SnapSheet, SwipeRow, TagInput, toast } from "@/components/kit";
import { DemoStage } from "@/components/site/demo-stage";
import { PhysicsControls } from "@/components/site/physics-controls";
import { SPRING_PRESETS, type SpringConfig } from "@/lib/motion/springs";
import type { ComponentMeta } from "@/registry/components";

const contacts = ["Maya Chen", "Rohan Shah", "Nora Iqbal", "Kinetix team"];

export function ComponentDemo({ component }: { component: ComponentMeta }) {
  const [physics, setPhysics] = useState<SpringConfig>(() => ({ ...SPRING_PRESETS[typeof component.physics === "string" ? component.physics : "natural"] }));
  const [resetKey, setResetKey] = useState(0);
  const [open, setOpen] = useState(false);
  const [buttonStatus, setButtonStatus] = useState<"idle" | "loading" | "success">("idle");
  const [tags, setTags] = useState(["Maya Chen", "Rohan Shah"]);

  function reset() {
    setPhysics({ ...SPRING_PRESETS[typeof component.physics === "string" ? component.physics : "natural"] });
    setOpen(false);
    setButtonStatus("idle");
    setTags(["Maya Chen", "Rohan Shah"]);
    setResetKey((key) => key + 1);
  }

  function saveSettings() {
    setButtonStatus("loading");
    window.setTimeout(() => setButtonStatus("success"), 550);
    window.setTimeout(() => setButtonStatus("idle"), 1900);
  }

  return (
    <div className="demo-layout">
      <DemoStage onReset={reset}>
        {component.slug === "press-button" ? (
          <div className="demo-context demo-context--settings">
            <div className="demo-context__bar"><span><span className="demo-context__dot" /> Project settings</span><span className="mono-label">Unsaved changes</span></div>
            <div className="demo-settings__body"><div className="demo-settings__avatar">AV</div><div><b>Workspace profile</b><p>Update the details your team sees.</p></div></div>
            <div className="demo-settings__row"><span>Workspace name</span><strong>Kinetix Studio</strong></div>
            <div className="demo-settings__footer"><span>Changes stay local until saved.</span><PressButton status={buttonStatus} physics={physics} onClick={saveSettings}>{buttonStatus === "success" ? "Saved" : "Save changes"}</PressButton></div>
            <p className="demo-caption">The button compresses under pressure, stretches toward the pointer, and settles without a timed snap.</p>
          </div>
        ) : null}
        {component.slug === "drop-toast" ? (
          <div className="demo-context demo-context--inbox">
            <div className="demo-context__bar"><span><Mail aria-hidden="true" size={14} /> Inbox</span><span className="demo-context__count">12 unread</span></div>
            <div className="demo-inbox-row"><span className="demo-avatar demo-avatar--orange">MC</span><div><b>Motion review</b><p>The release feels much better now.</p></div><time>10:24</time></div>
            <div className="demo-context__actions"><PressButton variant="outline" size="sm" onClick={() => toast.success("Thread archived", { description: "Motion review moved to Archive.", action: { label: "Undo", onClick: () => toast.info("Thread restored") }, physics })} icon={<Archive aria-hidden="true" size={14} />}>Archive thread</PressButton><span>Hover or focus the toast to pause it.</span></div>
          </div>
        ) : null}
        {component.slug === "bouncy-modal" ? (
          <div className="demo-context demo-context--invite">
            <div className="demo-context__bar"><span><UserPlus aria-hidden="true" size={14} /> Team access</span><span className="mono-label">3 members</span></div>
            <div className="demo-invite__copy"><b>Bring someone into the review</b><p>Invite a teammate without losing the work you already have open.</p></div>
            <PressButton onClick={() => setOpen(true)} icon={<Plus aria-hidden="true" size={15} />}>Invite teammate</PressButton>
            <span className="demo-context__note">Focus is trapped inside the dialog while it is open.</span>
          </div>
        ) : null}
        {component.slug === "snap-sheet" ? (
          <div className="demo-context demo-context--order">
            <div className="demo-context__bar"><span><Clock3 aria-hidden="true" size={14} /> Review queue</span><span className="demo-context__count">4 items</span></div>
            <div className="demo-order__line"><span className="demo-order__thumb" /><div><b>Motion review.pdf</b><p>Updated a few seconds ago</p></div><strong>2.4 MB</strong></div>
            <PressButton variant="outline" onClick={() => setOpen(true)} icon={<ChevronRight aria-hidden="true" size={15} />}>Open details</PressButton>
            <span className="demo-context__note">Drag the sheet header. Scroll stays inside the details surface.</span>
          </div>
        ) : null}
        {component.slug === "swipe-row" ? (
          <div className="demo-context demo-context--swipe">
            <div className="demo-context__bar"><span><Mail aria-hidden="true" size={14} /> Inbox</span><span className="mono-label">Swipe actions</span></div>
            <SwipeRow key={resetKey} physics={physics} actions={[{ label: "Archive", icon: <Archive aria-hidden="true" size={15} />, tone: "accent", onAction: () => toast.success("Conversation archived") }, { label: "Delete", icon: <Trash2 aria-hidden="true" size={15} />, tone: "danger", onAction: () => toast.error("Conversation deleted") }]} onCommit={() => toast.error("Conversation deleted")}>
              <div className="inbox-row-copy"><div><b>Maya Chen</b><time>10:24</time></div><strong>The motion feels right</strong><span>A tiny detail: the release follows the gesture.</span></div>
            </SwipeRow>
            <p className="demo-caption">Drag the row, choose the menu, or focus it and press Delete.</p>
          </div>
        ) : null}
        {component.slug === "tag-input" ? (
          <div className="demo-context demo-context--recipients">
            <div className="demo-context__bar"><span><Send aria-hidden="true" size={14} /> New message</span><span className="mono-label">To</span></div>
            <TagInput value={tags} onChange={setTags} suggestions={contacts} maxTags={5} placeholder="Add a teammate…" physics={physics} aria-label="Message recipients" />
            <div className="demo-recipients__footer"><span>{tags.length} recipients selected</span><PressButton size="sm" variant="outline" icon={<Send aria-hidden="true" size={14} />}>Continue</PressButton></div>
            <p className="demo-caption">New chips fall into place, then settle. Drag one to reorder it.</p>
          </div>
        ) : null}
      </DemoStage>
      <PhysicsControls physics={physics} onChange={(next) => setPhysics((current) => ({ ...current, ...next }))} onReset={reset} />
      {component.slug === "bouncy-modal" ? <BouncyModal open={open} onOpenChange={setOpen} dismissible title="Invite teammate" description="Add someone to the Kinetix Studio review workspace." physics={physics}><div className="demo-modal-form"><label>Email address<input type="email" placeholder="name@company.com" autoFocus /></label><label>Permission<select defaultValue="editor"><option value="editor">Can edit</option><option value="viewer">Can view</option></select></label><div className="demo-modal-form__footer"><PressButton variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel</PressButton><PressButton size="sm" onClick={() => { setOpen(false); toast.success("Invitation sent", { description: "Your teammate can join from their inbox." }); }} icon={<Send aria-hidden="true" size={14} />}>Send invite</PressButton></div></div></BouncyModal> : null}
      {component.slug === "snap-sheet" ? <SnapSheet open={open} onOpenChange={setOpen} title="Review details" description="A useful surface for a quick look without leaving the current task." snapPoints={["42%", "70%", "100%"]} physics={physics}><div className="demo-sheet-content"><div className="demo-sheet-content__status"><span className="demo-avatar demo-avatar--green">MC</span><div><b>Motion review.pdf</b><small>Shared by Maya Chen · 2.4 MB</small></div><span className="demo-status-pill">Ready</span></div><p>This sheet keeps the surrounding context in place while giving the detail enough room to be useful.</p><div className="demo-sheet-content__lines"><span /><span /><span /><span /></div><PressButton variant="outline" icon={<Archive aria-hidden="true" size={14} />}>Save for later</PressButton></div></SnapSheet> : null}
    </div>
  );
}
