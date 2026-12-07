"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ComponentCard } from "@/components/site/component-card";
import { components } from "@/registry/components";

export function DocsGallery() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return components;
    return components.filter((component) =>
      `${component.name} ${component.description} ${component.category}`
        .toLowerCase()
        .includes(needle),
    );
  }, [query]);

  return (
    <>
      <label className="relative block max-w-md">
        <span className="sr-only">Filter components</span>
        <Search
          aria-hidden="true"
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “motion” or “tags”"
          className="min-h-12 w-full rounded-full border-2 border-ink bg-surface pl-11 pr-4 text-sm outline-none placeholder:text-muted/70 focus-visible:ring-2 focus-visible:ring-accent"
        />
      </label>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((component, index) => (
          <ComponentCard key={component.slug} {...component} index={index} />
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[24px] border-2 border-dashed border-ink/25 p-10 text-center text-muted">
          Nothing here yet. Try a different wobble.
        </div>
      ) : null}
    </>
  );
}
