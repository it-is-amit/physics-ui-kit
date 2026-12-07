"use client";

import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { useInView } from "@/lib/use-in-view";

type ComponentCardProps = { slug: string; name: string; description: string; color: string; index?: number };
const colors: Record<string, string> = { accent: "component-card__visual--orange", orange: "component-card__visual--orange", violet: "component-card__visual--violet", blue: "component-card__visual--blue", green: "component-card__visual--green", yellow: "component-card__visual--yellow" };

export function ComponentCard({ slug, name, description, color, index = 0 }: ComponentCardProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <article className="component-card">
      <div ref={ref} className={`component-card__visual ${colors[color] ?? colors.accent}`}>
        {inView ? <span className={`component-card__object component-card__object--${index % 3}`}><span>{slug === "tag-input" ? "#tag" : slug === "swipe-row" ? "← swipe" : slug === "snap-sheet" ? "sheet" : slug === "drop-toast" ? "notice" : slug === "bouncy-modal" ? "dialog" : "press"}</span></span> : <span className="component-card__loading">loading motion</span>}
        <span className="component-card__type">{slug === "press-button" ? "control" : slug === "tag-input" ? "form" : "surface"}</span>
      </div>
      <div className="component-card__body">
        <div><p className="mono-label">{String(index + 1).padStart(2, "0")} / {slug.replaceAll("-", " ")}</p><h3>{name}</h3><p>{description}</p></div>
        <Link href={`/docs/${slug}`} aria-label={`View ${name}`} className="component-card__link"><ArrowUpRight aria-hidden="true" size={17} /></Link>
      </div>
    </article>
  );
}
