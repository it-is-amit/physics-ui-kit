import type { Metadata } from "next";
import { PlaygroundClient } from "@/components/site/playground-client";

export const metadata: Metadata = { title: "Playground", description: "Tune Kinetix spring-powered components in one accessible playground." };

export default function PlaygroundPage() {
  return <main id="main-content" className="playground-page"><div className="container"><div className="playground-page__hero"><div><p className="eyebrow"><span className="eyebrow__pulse" /> Playground</p><h1 className="display">Turn the knobs.<br /><em>Keep the feel.</em></h1><p>Use the same controls across the primitives. Try the pointer paths, then repeat them with a keyboard.</p></div></div><PlaygroundClient /></div></main>;
}
