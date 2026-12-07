"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { PressButton } from "@/components/kit";
import { ComponentDemo } from "@/components/site/component-demo";
import { InstallSteps } from "@/components/site/install-steps";
import type { ComponentMeta } from "@/registry/components";

export function ComponentTabs({ component, codePanel }: { component: ComponentMeta; codePanel: ReactNode }) {
  const [tab, setTab] = useState<"preview" | "code" | "install">("preview");
  return <div className="component-tabs"><div className="component-tabs__bar" role="tablist" aria-label={`${component.name} documentation`}><PressButton type="button" size="sm" variant={tab === "preview" ? "solid" : "ghost"} role="tab" aria-selected={tab === "preview"} className="docs-tab" onClick={() => setTab("preview")}>Preview</PressButton><PressButton type="button" size="sm" variant={tab === "code" ? "solid" : "ghost"} role="tab" aria-selected={tab === "code"} className="docs-tab" onClick={() => setTab("code")}>Code</PressButton><PressButton type="button" size="sm" variant={tab === "install" ? "solid" : "ghost"} role="tab" aria-selected={tab === "install"} className="docs-tab" onClick={() => setTab("install")}>Install</PressButton></div>{tab === "preview" ? <ComponentDemo component={component} /> : null}{tab === "code" ? <div className="component-tabs__panel">{codePanel}</div> : null}{tab === "install" ? <div className="component-tabs__panel"><InstallSteps component={component} /></div> : null}</div>;
}
