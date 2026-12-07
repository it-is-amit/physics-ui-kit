"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PressButton } from "@/components/kit";
import { useTheme } from "@/components/site/theme-provider";
import { cn } from "@/lib/cn";

const links = [
  { href: "/docs", label: "Components" },
  { href: "/examples/inbox", label: "Examples" },
  { href: "/playground", label: "Playground" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="site-header__mark">K</span>
          <span>Kinetix</span>
          <span aria-hidden="true" className="site-header__dot">.</span>
        </Link>
        <nav className="site-header__nav" aria-label="Primary navigation">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return <Link key={link.href} href={link.href} className={cn("site-header__link", active && "site-header__link--active")}>{link.label}</Link>;
          })}
          <a href="https://github.com/it-is-amit/physics-ui-kit" target="_blank" rel="noreferrer" className="site-header__link">GitHub</a>
        </nav>
        <div className="site-header__actions">
          <PressButton type="button" variant="ghost" size="sm" className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"} icon={theme === "dark" ? <Sun aria-hidden="true" size={16} /> : <Moon aria-hidden="true" size={16} />} />
          <PressButton type="button" variant="ghost" size="sm" className="site-header__menu-button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)} icon={open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />} />
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav id="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="site-header__mobile" aria-label="Mobile navigation">
            {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
            <a href="https://github.com/it-is-amit/physics-ui-kit" target="_blank" rel="noreferrer">GitHub</a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
