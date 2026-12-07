import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="container flex min-h-[65vh] items-center py-20">
      <div className="max-w-xl">
        <p className="font-mono text-sm font-bold text-accent">404 · lost momentum</p>
        <h1 className="display mt-4 text-[clamp(4rem,12vw,8rem)] font-black leading-[0.82] tracking-[-0.08em]">
          That piece fell off.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted">
          The page you wanted is not in the box. It may still be rolling around somewhere.
        </p>
        <Link
          href="/"
          className="hard-button mt-8 inline-flex min-h-12 items-center gap-2 bg-accent px-5 font-bold text-white"
        >
          <ArrowLeft aria-hidden="true" size={18} /> Back home
        </Link>
      </div>
    </main>
  );
}
