import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/site/code-block";
import { CopyButton } from "@/components/site/copy-button";
import { ComponentTabs } from "@/components/site/component-tabs";
import { componentExample } from "@/components/site/component-examples";
import { components, getComponent } from "@/registry/components";

type ComponentPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return components.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ComponentPageProps) {
  const { slug } = await params;
  const component = getComponent(slug);
  return component ? { title: component.name, description: component.description } : {};
}

export default async function ComponentPage({ params }: ComponentPageProps) {
  const { slug } = await params;
  const component = getComponent(slug);
  if (!component) notFound();

  return (
    <main id="main-content" className="component-page">
      <div className="container">
        <Link href="/docs" className="back-link"><ArrowLeft aria-hidden="true" size={14} /> All components</Link>
        <div className="component-page__hero">
          <div>
            <p className="mono-label">{component.category} / {component.shortName}</p>
            <h1 className="display">{component.name}</h1>
            <p>{component.description}</p>
          </div>
          <div className="component-page__install">
            <span className="mono-label">Install</span>
            <code>npm i kinetix-ui</code>
            <CopyButton code="npm i kinetix-ui" />
          </div>
        </div>
        <ComponentTabs component={component} codePanel={<CodeBlock code={componentExample(component)} />} />
        <section className="component-docs">
          <div>
            <p className="mono-label">API reference</p>
            <h2 className="display">Props,<br /><em>clearly.</em></h2>
          </div>
          <div className="component-docs__body">
            <div className="props-table">
              <div className="props-table__head"><span>Prop</span><span>Type</span><span>Description</span></div>
              {component.props.map((prop) => <div key={prop.name} className="props-table__row"><code>{prop.name}</code><code>{prop.type}</code><span>{prop.description}<small>Default: {prop.defaultValue}</small></span></div>)}
            </div>
            <div className="component-notes">
              <div><p className="mono-label">Accessibility</p><ul>{component.accessibility.map((note) => <li key={note}>{note}</li>)}</ul></div>
              <div><p className="mono-label">Manual feel checklist</p><ul>{component.checklist.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <Link href={`/docs/${component.related[0]}`} className="text-link">Explore a related primitive <ArrowUpRight aria-hidden="true" size={14} /></Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
