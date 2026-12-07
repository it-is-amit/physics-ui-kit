import type { MetadataRoute } from "next";
import { components } from "@/registry/components";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://github.com/it-is-amit/physics-ui-kit";
  return [
    { url: base, lastModified: new Date("2026-12-07"), changeFrequency: "monthly", priority: 1 },
    {
      url: `${base}/docs`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/playground`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...components.map((component) => ({
      url: `${base}/docs/${component.slug}`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
