import type { ComponentMeta } from "@/registry/components";

export function InstallSteps({ component }: { component: ComponentMeta }) {
  return (
    <div className="install-steps">
      <div><p className="mono-label">01 · copy</p><p>Copy <code>src/components/kit/{component.file}</code> and the shared motion helpers it imports.</p></div>
      <div><p className="mono-label">02 · install</p><code>npm install {component.dependencies.join(" ")}</code></div>
      <div><p className="mono-label">03 · import</p><code>{`import { ${component.shortName} } from "@/components/kit";`}</code></div>
    </div>
  );
}
