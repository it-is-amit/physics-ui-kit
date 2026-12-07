import Link from "next/link";
import { ArrowUpRight, BookOpen, GitBranch, SlidersHorizontal } from "lucide-react";
import { PressButton } from "@/components/kit";
import { ComponentCard } from "@/components/site/component-card";
import { components } from "@/registry/components";

const principles = [
  { icon: BookOpen, title: "Copy the piece", text: "Focused files, typed props, and an install path that does not make you adopt a whole product." },
  { icon: SlidersHorizontal, title: "Tune the motion", text: "Every interaction shares named spring presets, with controls when you need to go deeper." },
  { icon: GitBranch, title: "Ship the accessible path", text: "Keyboard actions, reduced motion, focus management, and native fallbacks come with the component." },
];

export default function HomePage() {
  return (
    <main id="main-content" className="library-home">
      <section className="library-hero">
        <div className="container">
          <div className="library-hero__top"><span className="mono-label">Kinetix UI / v0.1</span><span className="library-hero__stack">React · TypeScript · Motion</span></div>
          <div className="library-hero__content">
            <div className="library-hero__copy">
              <p className="eyebrow"><span className="eyebrow__pulse" /> Component library</p>
              <h1 className="display">Components that<br /><span>move well.</span></h1>
              <p>Six practical primitives for interfaces that need a little more response: buttons, toasts, overlays, rows, and form inputs.</p>
              <div className="library-hero__actions"><PressButton asChild size="lg"><Link href="/docs"><ArrowUpRight aria-hidden="true" size={17} />Browse components</Link></PressButton><Link href="/playground" className="text-link">Tune the springs <ArrowUpRight aria-hidden="true" size={14} /></Link></div>
              <div className="library-hero__install"><span className="mono-label">Install</span><code>npm i kinetix-ui</code></div>
            </div>
            <div className="library-hero__sample" aria-label="PressButton preview">
              <div className="library-hero__sample-top"><span className="mono-label">Live preview</span><span>01 / 06</span></div>
              <div className="library-hero__sample-body"><span className="library-hero__sample-kicker">PressButton</span><PressButton>Save changes</PressButton><p>Physical depth for a clear action. Press it, interrupt it, and keep the feedback connected.</p></div>
              <div className="library-hero__sample-footer"><span>Keyboard ready</span><span>Reduced motion ready</span></div>
            </div>
          </div>
          <div className="library-hero__facts"><span><b>06</b> primitives</span><span><b>100%</b> typed</span><span><b>01</b> shared spring language</span></div>
        </div>
      </section>
      <section className="library-components">
        <div className="container">
          <div className="library-section-heading"><div><p className="mono-label">The registry / 01—06</p><h2 className="display">Browse the pieces.</h2></div><Link href="/docs" className="text-link">View documentation <ArrowUpRight aria-hidden="true" size={14} /></Link></div>
          <div className="component-grid">{components.map((component, index) => <ComponentCard key={component.slug} index={index} {...component} />)}</div>
        </div>
      </section>
      <section className="library-principles">
        <div className="container"><div className="library-section-heading"><div><p className="mono-label">What comes with it</p><h2 className="display">Small surface area.<br /><span>Serious details.</span></h2></div><p>Not a marketing shell. A component library you can open, inspect, and use.</p></div><div className="library-principles__grid">{principles.map(({ icon: Icon, title, text }) => <article key={title}><Icon aria-hidden="true" size={20} /><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>
      <section className="library-cta"><div className="container library-cta__inner"><div><p className="mono-label">Start with the docs</p><h2 className="display">Pick a primitive.<br /><span>Make it yours.</span></h2></div><div className="library-cta__actions"><PressButton asChild><Link href="/docs"><ArrowUpRight aria-hidden="true" size={16} />Browse components</Link></PressButton><PressButton asChild variant="outline"><a href="https://github.com/it-is-amit/physics-ui-kit" target="_blank" rel="noreferrer"><GitBranch aria-hidden="true" size={16} />View source</a></PressButton></div></div></section>
    </main>
  );
}
