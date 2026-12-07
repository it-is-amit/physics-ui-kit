import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PressButton } from "@/components/kit";
import { components } from "@/registry/components";

export const metadata = { title: "Components" };

export default function DocsIndexPage() {
  return (
    <main id="main-content" className="docs-index"><div className="container"><div className="docs-index__hero"><div><p className="eyebrow"><span className="eyebrow__pulse" /> Components</p><h1 className="display">A small kit with<br /><em>real weight.</em></h1><p>Six accessible primitives for interfaces where the response should feel connected to the action.</p></div><PressButton asChild variant="outline"><Link href="/examples/inbox"><ArrowUpRight aria-hidden="true" size={16} />See them in an inbox</Link></PressButton></div><div className="docs-index__grid">{components.map((component, index) => <Link key={component.slug} href={`/docs/${component.slug}`} className="docs-index__card"><span className="docs-index__number">0{index + 1}</span><div><p className="mono-label">{component.category}</p><h2>{component.name}</h2><p>{component.description}</p></div><ArrowUpRight aria-hidden="true" size={17} /></Link>)}</div></div></main>
  );
}
