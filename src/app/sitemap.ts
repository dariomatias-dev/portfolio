import type { MetadataRoute } from "next";

import { alternates } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => {
    const { canonical, languages } = alternates("/", locale);
    return {
      url: canonical,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    };
  });
}
