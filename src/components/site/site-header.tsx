"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { cn } from "@/lib/cn";

const links = [
  { href: "/docs", label: "Components" },
  { href: "/playground", label: "Playground" },
  { href: "https://github.com/it-is-amit/physics-ui-kit", label: "GitHub", external: true },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-sm">
      <div className="container flex h-[72px] items-center justify-between gap-5">
        <Link
          href="/"
          className="group inline-flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 rotate-3 items-center justify-center rounded-[12px] border-2 border-ink bg-accent font-display text-lg font-black text-white shadow-[3px_3px_0_var(--ink)] transition-transform group-hover:-rotate-3">
            K
          </span>
          <span className="display text-[1.45rem] font-black tracking-[-0.07em]">Kinetix</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className="rounded-full px-4 py-2 text-sm font-semibold text-muted transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle className="ml-2" />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-surface"
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "container overflow-hidden transition-[max-height,opacity] duration-300 md:hidden",
          open ? "max-h-72 pb-5 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav aria-label="Mobile navigation" className="ink-card flex flex-col gap-1 p-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="rounded-[12px] px-4 py-3 font-semibold text-muted hover:bg-ink/5 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
