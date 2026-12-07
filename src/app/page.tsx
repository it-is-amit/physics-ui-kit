import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, GitBranch, Layers3, MousePointer2, Sparkles } from "lucide-react";
import { PressButton } from "@/components/kit";
import { ComponentCard } from "@/components/site/component-card";
import { CopyButton } from "@/components/site/copy-button";
import { HeroProductShot } from "@/components/site/hero-product-shot";
import { SpringVisualizer } from "@/components/site/spring-visualizer";
import { components } from "@/registry/components";

const why = [
  { icon: MousePointer2, title: "Interruptible by default", text: "A second gesture picks up the current position and velocity. No teleporting. No stuck transitions." },
  { icon: Layers3, title: "Useful primitives", text: "Six focused components for controls, feedback, overlays, gestures, and forms—not a toy physics sandbox." },
  { icon: Sparkles, title: "Quietly expressive", text: "Depth appears when it communicates state. The rest of the interface stays calm, legible, and fast." },
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="home-hero hero-grid"><div className="orange-glow" style={{ top: -240, right: -120 }} /><div className="container home-hero__inner"><div className="home-hero__copy"><p className="eyebrow"><span className="eyebrow__pulse" /> Spring-powered React components</p><h1 className="display">Interfaces that<br /><em>land</em> with intent.</h1><p className="home-hero__lead">Kinetix is a small, sharp UI kit for motion that feels physical without making users work for it.</p><div className="home-hero__actions"><PressButton asChild size="lg"><Link href="/docs"><ArrowUpRight aria-hidden="true" size={17} />Explore components</Link></PressButton><Link href="/examples/inbox" className="home-hero__secondary">See the inbox example <ArrowDownRight aria-hidden="true" size={15} /></Link></div><div className="home-hero__install"><span className="mono-label">Install</span><code>npm i kinetix-ui</code><CopyButton code="npm i kinetix-ui" /></div></div><div className="home-hero__visual"><HeroProductShot /><p className="home-hero__caption"><span>01</span> An inbox built with springs, not spectacle.</p></div></div></section>
      <section className="intro-section"><div className="container intro-section__inner"><p className="mono-label">Motion is a material</p><div className="intro-section__statement"><h2 className="display">The best movement is the kind you <em>feel</em> before you notice.</h2><p>Every Kinetix component is built around a real interaction model: pressure, release, weight, friction, and the quiet moment when things settle.</p></div><div className="intro-section__stats"><div><b>06</b><span>focused primitives</span></div><div><b>00</b><span>fixed-duration physics</span></div><div><b>∞</b><span>ways to tune a spring</span></div></div></div></section>
      <section className="components-section"><div className="container"><div className="section-heading"><div><p className="mono-label">The kit / 01—06</p><h2 className="display">Small pieces.<br /><em>Real leverage.</em></h2></div><Link href="/docs" className="section-heading__link">View all components <ArrowUpRight aria-hidden="true" size={15} /></Link></div><div className="component-grid">{components.map((component, index) => <ComponentCard key={component.slug} index={index} {...component} />)}</div></div></section>
      <section className="visualizer-section"><div className="container visualizer-section__inner"><div className="visualizer-section__copy"><p className="mono-label">Tune the feeling</p><h2 className="display">Springs have<br /><em>character.</em></h2><p>Stiffness tells it how quickly to move. Damping decides how it settles. Mass gives the gesture a sense of weight. Change one value and the whole interaction speaks differently.</p><Link href="/docs/press-button" className="text-link">Open the spring lab <ArrowUpRight aria-hidden="true" size={14} /></Link></div><SpringVisualizer /></div></section>
      <section className="why-section"><div className="container"><div className="section-heading section-heading--why"><div><p className="mono-label">Why Kinetix</p><h2 className="display">Motion with<br /><em>a reason.</em></h2></div><p>Not every interface needs physics. These do.</p></div><div className="why-grid">{why.map(({ icon: Icon, title, text }, index) => <article key={title} className="why-card"><span className="why-card__number">0{index + 1}</span><Icon aria-hidden="true" size={20} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="home-cta"><div className="container home-cta__inner"><GitBranch aria-hidden="true" size={25} /><div><p className="mono-label">Open source, intentionally small</p><h2 className="display">Bring better motion<br />to your next screen.</h2></div><PressButton asChild variant="outline"><a href="https://github.com/it-is-amit/physics-ui-kit" target="_blank" rel="noreferrer"><ArrowUpRight aria-hidden="true" size={16} />View on GitHub</a></PressButton></div></section>
    </main>
  );
}
