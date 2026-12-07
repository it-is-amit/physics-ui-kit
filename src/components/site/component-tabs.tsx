"use client";

import type { ReactNode } from "react";
import { PressButton } from "@/components/kit";
import { ComponentDemo } from "@/components/site/component-demo";
import { InstallSteps } from "@/components/site/install-steps";
import type { ComponentMeta } from "@/registry/components";
import { useState } from "react";

export function componentExample(component: ComponentMeta) {
  const snippets: Record<string, string> = {
    "press-button": `<PressButton physics="snappy" magnetic>\n  Save changes\n</PressButton>`,
    "drop-toast": `toast.success("Message archived", {\n  action: { label: "Undo", onClick: undo },\n})`,
    "bouncy-modal": `<BouncyModal open={open} onOpenChange={setOpen}\n  title="Compose message" physics="bouncy">\n  <ComposeForm />\n</BouncyModal>`,
    "snap-sheet": `<SnapSheet open={open} onOpenChange={setOpen}\n  snapPoints={["30%", "60%", "100%"]}>\n  <MessageDetails />\n</SnapSheet>`,
    "swipe-row": `<SwipeRow actions={actions} onCommit={archive}>\n  <MessagePreview />\n</SwipeRow>`,
    "tag-input": `<TagInput value={recipients} onChange={setRecipients}\n  suggestions={contacts} maxTags={8} />`,
  };
  return snippets[component.slug] ?? "";
}

export function ComponentTabs({ component, codePanel }: { component: ComponentMeta; codePanel: ReactNode }) {
  const [tab, setTab] = useState<"preview" | "code" | "install">("preview");
  return <div className="component-tabs"><div className="component-tabs__bar" role="tablist" aria-label={`${component.name} documentation`}><PressButton type="button" size="sm" variant={tab === "preview" ? "solid" : "ghost"} role="tab" aria-selected={tab === "preview"} className="docs-tab" onClick={() => setTab("preview")}>Preview</PressButton><PressButton type="button" size="sm" variant={tab === "code" ? "solid" : "ghost"} role="tab" aria-selected={tab === "code"} className="docs-tab" onClick={() => setTab("code")}>Code</PressButton><PressButton type="button" size="sm" variant={tab === "install" ? "solid" : "ghost"} role="tab" aria-selected={tab === "install"} className="docs-tab" onClick={() => setTab("install")}>Install</PressButton></div>{tab === "preview" ? <ComponentDemo component={component} /> : null}{tab === "code" ? <div className="component-tabs__panel">{codePanel}</div> : null}{tab === "install" ? <div className="component-tabs__panel"><InstallSteps component={component} /></div> : null}</div>;
}
