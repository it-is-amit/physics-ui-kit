import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PressButton } from "@/components/kit";
import { ComponentCard } from "@/components/site/component-card";
import { components } from "@/registry/components";

export const metadata = { title: "Components" };

export default function DocsIndexPage() {
  return (
    <main id="main-content" className="docs-index">
      <div className="container">
        <div className="docs-index__hero">
          <div>
            <p className="eyebrow"><span className="eyebrow__pulse" /> Kinetix UI / Components</p>
            <h1 className="display">The component<br /><span>library.</span></h1>
            <p>Six copy-paste-ready primitives with real previews, typed APIs, and motion you can tune.</p>
          </div>
          <PressButton asChild variant="outline"><Link href="/playground"><ArrowUpRight aria-hidden="true" size={16} />Open playground</Link></PressButton>
        </div>
        <div className="docs-index__toolbar"><span className="mono-label">01—06 / all components</span><span>Preview · API · Install</span></div>
        <div className="docs-index__grid">{components.map((component, index) => <ComponentCard key={component.slug} index={index} {...component} />)}</div>
      </div>
    </main>
  );
}
