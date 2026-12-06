import type { MetadataRoute } from "next";

import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { alternates } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";
import { resumePath } from "@/lib/resume/path";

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

/** The home page, every project route and the résumé, in every locale. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry("/", 1),
    ...projects.flatMap((p) =>
      entry({ pathname: "/projects/[slug]", params: { slug: p.slug } }, 0.7),
    ),
    ...routing.locales.map((locale) => ({
      url: `${profile.site}${resumePath(locale)}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
