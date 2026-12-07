import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionToggle } from "@/components/site/motion-toggle";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <Link href="/" className="site-footer__wordmark">Kinetix<span>.</span></Link>
          <p className="site-footer__tagline">Motion that earns its place.</p>
        </div>
        <div className="site-footer__links">
          <Link href="/docs">Components</Link>
          <Link href="/examples/inbox">Examples</Link>
          <a href="https://github.com/it-is-amit/physics-ui-kit" target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" size={13} /></a>
          <MotionToggle />
        </div>
        <div className="site-footer__meta"><span>MIT License</span><span>Made by Amit Verma · Kota, India</span></div>
      </div>
    </footer>
  );
}
