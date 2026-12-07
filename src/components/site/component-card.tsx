"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";

type ComponentCardProps = {
  slug: string;
  name: string;
  description: string;
  color: string;
  index?: number;
};

export function ComponentCard({ slug, name, description, color, index = 0 }: ComponentCardProps) {
  const [demoRef, inView] = useInView<HTMLDivElement>();

  return (
    <article className="group ink-card flex min-h-[250px] flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div
        ref={demoRef}
        className={cn(
          "relative flex min-h-[138px] items-center justify-center overflow-hidden",
          color,
        )}
      >
        {inView ? (
          <>
            <span
              className="absolute h-20 w-20 rounded-[24px] border-2 border-ink bg-surface shadow-[5px_5px_0_var(--ink)] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
              style={{ transform: `rotate(${index % 2 ? 8 : -7}deg)` }}
            >
              <span className="absolute inset-3 rounded-full border-2 border-dashed border-ink/30" />
            </span>
            <span className="relative z-10 rounded-full border-2 border-ink bg-surface px-3 py-1 text-xs font-black shadow-[2px_2px_0_var(--ink)]">
              live-ish demo
            </span>
          </>
        ) : (
          <span className="rounded-full border-2 border-dashed border-ink/30 px-3 py-1 text-xs font-bold text-ink/60">
            loading a little weight…
          </span>
        )}
      </div>
      <div className="flex flex-1 items-end justify-between gap-4 p-5">
        <div>
          <h3 className="display text-xl font-black tracking-[-0.04em]">{name}</h3>
          <p className="mt-1 max-w-[21rem] text-sm leading-5 text-muted">{description}</p>
        </div>
        <Link
          href={`/docs/${slug}`}
          aria-label={`View ${name}`}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper transition-transform group-hover:rotate-12"
        >
          <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </article>
  );
}
