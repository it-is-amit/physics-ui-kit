import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Box, Code2, Sparkles } from "lucide-react";
import { ComponentCard } from "@/components/site/component-card";
import { HeroStage } from "@/components/site/hero-stage";

const featuredComponents = [
  {
    slug: "elastic-button",
    name: "Elastic Button",
    description: "A pressable button with a tiny bit of spring in its step.",
    color: "bg-peach",
  },
  {
    slug: "gravity-toast",
    name: "Gravity Toast",
    description: "Notifications that drop, collide and find their place.",
    color: "bg-lime",
  },
  {
    slug: "draggable-card-stack",
    name: "Draggable Stack",
    description: "Fling the top card away. The next one is already waiting.",
    color: "bg-lilac",
  },
  {
    slug: "falling-tags",
    name: "Falling Tags",
    description: "Pills with gravity, edges and an urge to tumble.",
    color: "bg-sky",
  },
  {
    slug: "bouncy-modal",
    name: "Bouncy Modal",
    description: "A dialog that arrives with a little weight, not a jump scare.",
    color: "bg-peach",
  },
];

const steps = [
  {
    number: "01",
    title: "Matter simulates",
    body: "Bodies know about gravity, edges and each other.",
  },
  {
    number: "02",
    title: "The DOM renders",
    body: "Each frame becomes a cheap transform, not a layout read.",
  },
  {
    number: "03",
    title: "You get to play",
    body: "Drag, fling, tap, or use a keyboard. Physics stays optional.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: "Kinetix UI",
    description: "Physics-based React components that fall, bounce and settle like real objects.",
    codeRepository: "https://github.com/it-is-amit/physics-ui-kit",
    programmingLanguage: "TypeScript",
    license: "https://opensource.org/licenses/MIT",
    author: { "@type": "Person", name: "Amit Verma", url: "https://github.com/it-is-amit" },
  };

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="container grid gap-12 pb-16 pt-16 sm:pb-24 sm:pt-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-surface px-3 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-muted">
            <Sparkles aria-hidden="true" size={14} className="text-accent" /> Open-source · React ·
            physics
          </p>
          <h1 className="display max-w-[12ch] text-[clamp(3.6rem,10vw,7.7rem)] font-black leading-[0.86]">
            UI that has <span className="text-accent">weight.</span>
          </h1>
          <p className="mt-7 max-w-[30rem] text-lg leading-8 text-muted sm:text-xl">
            Open-source React components that fall, bounce and settle like real objects.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/docs"
              className="hard-button inline-flex min-h-12 items-center gap-2 bg-accent px-5 font-bold text-white"
            >
              Browse components <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <a
              href="https://github.com/it-is-amit/physics-ui-kit"
              target="_blank"
              rel="noreferrer"
              className="hard-button inline-flex min-h-12 items-center gap-2 bg-surface px-5 font-bold"
            >
              GitHub <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
          <p className="mt-6 text-sm font-semibold text-muted">
            No backend. No black box. Just components with a point of view.
          </p>
        </div>
        <HeroStage />
      </section>

      <section className="container pb-20 sm:pb-28" aria-labelledby="components-heading">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.16em] text-accent">
              The kit
            </p>
            <h2
              id="components-heading"
              className="display text-4xl font-black tracking-[-0.06em] sm:text-5xl"
            >
              Components with a pulse.
            </h2>
          </div>
          <Link
            href="/docs"
            className="hidden items-center gap-1 text-sm font-bold underline decoration-2 underline-offset-4 sm:inline-flex"
          >
            See all <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredComponents.map((component, index) => (
            <ComponentCard key={component.slug} {...component} index={index} />
          ))}
        </div>
      </section>

      <section
        className="border-y border-ink/10 bg-surface/50 py-20 sm:py-28"
        aria-labelledby="how-heading"
      >
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="mb-2 text-xs font-black uppercase tracking-[0.16em] text-accent">
                Under the hood
              </p>
              <h2
                id="how-heading"
                className="display max-w-[9ch] text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-6xl"
              >
                Tiny loop. Big feel.
              </h2>
              <p className="mt-6 max-w-sm leading-7 text-muted">
                The physics engine does the thinking. The DOM does the drawing. Your layout stays
                yours.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative rounded-[20px] border-2 border-ink/15 bg-paper p-5 sm:p-6"
                >
                  {index < steps.length - 1 ? (
                    <ArrowDownRight
                      aria-hidden="true"
                      className="absolute -right-5 top-7 z-10 hidden text-accent sm:block"
                    />
                  ) : null}
                  <span className="font-mono text-sm font-bold text-accent">{step.number}</span>
                  <h3 className="display mt-8 text-xl font-black tracking-[-0.04em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16 sm:py-20" aria-labelledby="built-heading">
        <div className="flex flex-col gap-6 rounded-[28px] border-2 border-ink bg-lime p-6 shadow-[5px_5px_0_var(--ink)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 id="built-heading" className="display text-2xl font-black tracking-[-0.05em]">
              Built with good ingredients.
            </h2>
            <p className="mt-1 text-sm font-semibold text-ink/65">
              The boring parts are still important.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm font-black">
            {["Next.js", "React", "TypeScript", "Tailwind", "Motion", "Matter.js"].map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface px-3 py-2"
              >
                <Box aria-hidden="true" size={14} /> {name}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-muted">
          <Code2 aria-hidden="true" size={16} />
          <span>Copy the pieces you need. Leave the rest on the shelf.</span>
        </div>
      </section>
    </main>
  );
}
