"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { PressButton } from "@/components/kit";

export function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <PressButton type="button" variant="ghost" size="sm" onClick={copy} className="copy-button" icon={copied ? <Check aria-hidden="true" size={14} /> : <Copy aria-hidden="true" size={14} />}>
      {copied ? "Copied" : "Copy"}
    </PressButton>
  );
}
