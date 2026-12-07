import type { ComponentMeta } from "@/registry/components";

const exportNames: Record<string, string> = {
  "elastic-button": "ElasticButton",
  "gravity-toast": "ToastProvider, toast",
  "draggable-card-stack": "DraggableCardStack",
  "falling-tags": "FallingTags",
  "bouncy-modal": "BouncyModal",
};

export function InstallSteps({ component }: { component: ComponentMeta }) {
  const exportName = exportNames[component.slug] ?? component.shortName;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-[20px] border-2 border-ink/15 bg-surface p-5">
        <p className="font-mono text-xs font-bold text-accent">01 · copy</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          Copy{" "}
          <code className="rounded bg-ink/10 px-1.5 py-0.5 font-mono text-xs">
            src/components/kit/{component.file}
          </code>{" "}
          and the shared physics files it imports.
        </p>
      </div>
      <div className="rounded-[20px] border-2 border-ink/15 bg-surface p-5">
        <p className="font-mono text-xs font-bold text-accent">02 · install</p>
        <code className="mt-3 block whitespace-pre-wrap font-mono text-xs leading-6 text-muted">
          npm install {component.dependencies.join(" ")}
        </code>
      </div>
      <div className="rounded-[20px] border-2 border-ink/15 bg-surface p-5 sm:col-span-2">
        <p className="font-mono text-xs font-bold text-accent">03 · use</p>
        <code className="mt-3 block whitespace-pre-wrap font-mono text-xs leading-6 text-muted">
          {component.slug === "gravity-toast"
            ? "<ToastProvider>\n  <App />\n</ToastProvider>"
            : `import { ${exportName} } from "@/components/kit/${component.slug}";`}
        </code>
      </div>
    </div>
  );
}
