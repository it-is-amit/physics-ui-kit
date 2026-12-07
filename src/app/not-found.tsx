import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PressButton } from "@/components/kit";

export default function NotFound() {
  return <main id="main-content" className="not-found"><div className="container"><p className="eyebrow"><span className="eyebrow__pulse" /> 404 · lost momentum</p><h1 className="display">That piece<br /><em>fell off.</em></h1><p>The page you wanted is not in the box. It may still be rolling around somewhere.</p><PressButton asChild variant="outline"><Link href="/"><ArrowLeft aria-hidden="true" size={16} />Back home</Link></PressButton><Link className="text-link" href="/docs">Browse components <ArrowUpRight aria-hidden="true" size={14} /></Link></div></main>;
}
