import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ComponentCardProps = { slug: string; name: string; description: string; color: string; index?: number };
const colors: Record<string, string> = { accent: "component-card__visual--orange", orange: "component-card__visual--orange", violet: "component-card__visual--violet", blue: "component-card__visual--blue", green: "component-card__visual--green", yellow: "component-card__visual--yellow" };

function ComponentPreview({ slug }: { slug: string }) {
  if (slug === "press-button") return <div className="library-preview library-preview--button"><span className="library-preview__button">Save changes <ArrowUpRight aria-hidden="true" size={14} /></span><small>PressButton</small></div>;
  if (slug === "drop-toast") return <div className="library-preview library-preview--toast"><div className="library-preview__toast"><span className="library-preview__status" /><span><b>Message archived</b><small>Undo</small></span><span className="library-preview__close">×</span></div><small>DropToast</small></div>;
  if (slug === "bouncy-modal") return <div className="library-preview library-preview--modal"><div className="library-preview__modal"><span className="library-preview__modal-line" /><b>New message</b><small>Compose with focus.</small><span className="library-preview__modal-button">Send</span></div><small>BouncyModal</small></div>;
  if (slug === "snap-sheet") return <div className="library-preview library-preview--sheet"><div className="library-preview__sheet"><span className="library-preview__handle" /><b>Message details</b><span /><span /><span /></div><small>SnapSheet</small></div>;
  if (slug === "swipe-row") return <div className="library-preview library-preview--row"><div className="library-preview__row-actions"><span>Archive</span><span>Delete</span></div><div className="library-preview__row"><span className="library-preview__avatar">MC</span><span><b>Motion review</b><small>Swipe to reveal actions</small></span><ArrowUpRight aria-hidden="true" size={14} /></div><small>SwipeRow</small></div>;
  return <div className="library-preview library-preview--tags"><div className="library-preview__tag-input"><span>React</span><span>Motion</span><i>+</i></div><small>TagInput</small></div>;
}

export function ComponentCard({ slug, name, description, color, index = 0 }: ComponentCardProps) {
  return (
    <article className="component-card">
      <div className={`component-card__visual ${colors[color] ?? colors.accent}`} aria-hidden="true">
        <ComponentPreview slug={slug} />
        <span className="component-card__type">{slug === "press-button" ? "control" : slug === "tag-input" ? "form" : slug === "drop-toast" ? "feedback" : slug === "swipe-row" ? "gesture" : "overlay"}</span>
      </div>
      <div className="component-card__body">
        <div><p className="mono-label">{String(index + 1).padStart(2, "0")} / {slug.replaceAll("-", " ")}</p><h3>{name}</h3><p>{description}</p></div>
        <Link href={`/docs/${slug}`} aria-label={`View ${name}`} className="component-card__link"><ArrowUpRight aria-hidden="true" size={17} /></Link>
      </div>
    </article>
  );
}
