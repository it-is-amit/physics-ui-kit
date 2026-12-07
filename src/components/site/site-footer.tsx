import Link from "next/link";
import { MotionToggle } from "@/components/site/motion-toggle";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 py-10 sm:py-14">
      <div className="container flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/" className="display text-2xl font-black tracking-[-0.06em]">
            Kinetix<span className="text-accent">.</span>
          </Link>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
            Small React pieces with a little more gravity.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 sm:items-end">
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-muted">
            <a href="https://github.com/it-is-amit/physics-ui-kit" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <Link href="/docs">Components</Link>
            <span>MIT License</span>
            <MotionToggle />
          </div>
          <p className="text-xs text-muted">Made by Amit Verma · Kota, India</p>
        </div>
      </div>
    </footer>
  );
}
