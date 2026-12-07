import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Code2 } from "lucide-react";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/site/code-block";
import { ComponentDemo } from "@/components/site/component-demo";
import { InstallSteps } from "@/components/site/install-steps";
import { PropsTable } from "@/components/site/props-table";
import { components, getComponent } from "@/registry/components";

export const dynamicParams = false;

export function generateStaticParams() {
  return components.map((component) => ({ slug: component.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const component = getComponent(slug);
  if (!component) return { title: "Not found" };
  return {
    title: component.name,
    description: component.description,
  };
}

async function getSource(file: string) {
  return readFile(path.join(process.cwd(), "src/components/kit", file), "utf8");
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const component = getComponent(slug);
  if (!component) notFound();
  const source = await getSource(component.file);
  const related = component.related.map((relatedSlug) => getComponent(relatedSlug)).filter(Boolean);

  return (
    <main id="main-content" className="container py-12 sm:py-20">
      <Link
        href="/docs"
        className="inline-flex items-center gap-2 text-sm font-bold text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" size={16} /> All components
      </Link>
      <header className="mt-10 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-muted">
          <span className="rounded-full border-2 border-ink/15 bg-surface px-3 py-1">
            {component.category}
          </span>
          <span>·</span>
          <span>copy-paste kit</span>
        </div>
        <h1 className="display mt-5 text-[clamp(3rem,8vw,6.5rem)] font-black leading-[0.88] tracking-[-0.07em]">
          {component.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{component.description}</p>
      </header>

      <section className="mt-12" aria-labelledby="demo-heading">
        <h2 id="demo-heading" className="sr-only">
          Live demo
        </h2>
        <ComponentDemo component={component} />
      </section>

      <section
        className="mt-20 grid gap-14 lg:grid-cols-[minmax(0,1fr)_300px]"
        aria-labelledby="code-heading"
      >
        <div>
          <div className="mb-5 flex items-center gap-3">
            <Code2 aria-hidden="true" className="text-accent" size={20} />
            <h2 id="code-heading" className="display text-3xl font-black tracking-[-0.05em]">
              The source
            </h2>
          </div>
          <CodeBlock code={source} />
        </div>
        <aside className="space-y-5">
          <div className="rounded-[24px] border-2 border-ink bg-lilac p-5 shadow-[4px_4px_0_var(--ink)]">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em]">Install</p>
            <h2 className="display mt-2 text-2xl font-black tracking-[-0.05em]">
              Bring the pieces.
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">
              No registry magic. Copy the file, then install only what it imports.
            </p>
          </div>
          <InstallSteps component={component} />
        </aside>
      </section>

      <section
        className="mt-20 grid gap-14 lg:grid-cols-[minmax(0,1fr)_300px]"
        aria-labelledby="props-heading"
      >
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-accent">API</p>
          <h2 id="props-heading" className="display mb-6 text-3xl font-black tracking-[-0.05em]">
            Props that stay out of the way.
          </h2>
          <PropsTable props={component.props} />
        </div>
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-accent">
            Good manners
          </p>
          <h2 className="display mb-6 text-3xl font-black tracking-[-0.05em]">Accessibility</h2>
          <ul className="space-y-4">
            {component.accessibility.map((note) => (
              <li key={note} className="flex gap-3 text-sm leading-6 text-muted">
                <Check aria-hidden="true" className="mt-1 shrink-0 text-accent" size={16} />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20 border-t border-ink/10 pt-10" aria-labelledby="related-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.16em] text-accent">
              Keep playing
            </p>
            <h2 id="related-heading" className="display text-3xl font-black tracking-[-0.05em]">
              Related pieces.
            </h2>
          </div>
          <Link
            href="/playground"
            className="hidden items-center gap-1 text-sm font-bold underline decoration-2 underline-offset-4 sm:inline-flex"
          >
            Open playground <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) =>
            item ? (
              <Link
                key={item.slug}
                href={`/docs/${item.slug}`}
                className="group rounded-[20px] border-2 border-ink/15 bg-surface p-5 transition-transform hover:-translate-y-1"
              >
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  {item.category}
                </span>
                <h3 className="display mt-8 text-xl font-black tracking-[-0.04em]">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={18}
                />
              </Link>
            ) : null,
          )}
        </div>
      </section>
    </main>
  );
}
