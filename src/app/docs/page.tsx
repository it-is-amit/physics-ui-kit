import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { DocsGallery } from "@/components/site/docs-gallery";

export const metadata: Metadata = {
  title: "Components",
  description: "Browse the physics-based React components in Kinetix UI.",
};

export default function DocsPage() {
  return (
    <main id="main-content" className="container py-16 sm:py-24">
      <div className="max-w-3xl">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-accent">The shelf</p>
        <h1 className="display text-[clamp(3.5rem,9vw,6.5rem)] font-black leading-[0.88] tracking-[-0.07em]">
          Pick a piece.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
          Five copy-paste friendly components for interfaces that should feel a little less flat.
        </p>
        <Link
          href="/playground"
          className="mt-7 inline-flex items-center gap-2 text-sm font-bold underline decoration-2 underline-offset-4"
        >
          Try the whole toy box <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
      <DocsGallery />
    </main>
  );
}
