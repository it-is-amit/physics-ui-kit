import type { Metadata } from "next";
import { PlaygroundClient } from "@/components/site/playground-client";

export const metadata: Metadata = {
  title: "Playground",
  description: "Tweak every Kinetix UI component in one physics sandbox.",
};

export default function PlaygroundPage() {
  return (
    <main id="main-content" className="container py-16 sm:py-24">
      <header className="max-w-3xl">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-accent">
          One big sandbox
        </p>
        <h1 className="display text-[clamp(3.5rem,9vw,6.5rem)] font-black leading-[0.88] tracking-[-0.07em]">
          Turn the knobs.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
          Same components, one scrollable toy box. Try the keyboard paths too — physics should never
          be the only way in.
        </p>
      </header>
      <section className="mt-12" aria-label="Kinetix UI playground">
        <PlaygroundClient />
      </section>
    </main>
  );
}
