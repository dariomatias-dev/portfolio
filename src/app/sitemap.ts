import type { MetadataRoute } from "next";

import { projects } from "@/content/projects";
import { alternates } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";

type Href = Parameters<typeof alternates>[0];

const entry = (href: Href, priority: number) =>
  routing.locales.map((locale) => {
    const { canonical, languages } = alternates(href, locale);
    return {
      url: canonical,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    };
  });

/** The home page and every project route, in every locale. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry("/", 1),
    ...projects.flatMap((p) =>
      entry({ pathname: "/projects/[slug]", params: { slug: p.slug } }, 0.7),
    ),
  ];
}
