import { codeToHtml } from "shiki";
import { CopyButton } from "@/components/site/copy-button";

export async function CodeBlock({ code, lang = "tsx" }: { code: string; lang?: string }) {
  const html = await codeToHtml(code, { lang, theme: "github-dark" });
  return (
    <div className="overflow-hidden rounded-[20px] border-2 border-ink bg-[#17171b] shadow-[4px_4px_0_var(--ink)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs font-mono text-white/55">
        <span>{lang}</span>
        <CopyButton code={code} />
      </div>
      <div
        className="overflow-x-auto p-4 text-[12px] leading-6"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
