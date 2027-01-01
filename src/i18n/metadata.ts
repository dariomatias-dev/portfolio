import { profile } from "@/content/profile";

import { getPathname } from "./navigation";
import { type Locale, locales } from "./locales";
import { routing, type Pathname } from "./routing";

type Href = Parameters<typeof getPathname>[0]["href"];

/** BCP 47 tags for `<html lang>`, hreflang and Open Graph. */
export const languageTags = {
  en: "en",
  "pt-BR": "pt-BR",
  es: "es",
} as const satisfies Record<Locale, string>;

export const openGraphLocales = {
  en: "en_US",
  "pt-BR": "pt_BR",
  es: "es_ES",
} as const satisfies Record<Locale, string>;

/** Absolute URL of a route in a locale. */
export function localizedUrl(href: Href, locale: Locale) {
  return new URL(getPathname({ href, locale }), profile.site).href;
}

/** Canonical URL plus one alternate per locale and `x-default`, for metadata and sitemaps. */
export function alternates(href: Href, locale: Locale) {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [languageTags[l], localizedUrl(href, l)]),
  );
  languages["x-default"] = localizedUrl(href, routing.defaultLocale);

  return { canonical: localizedUrl(href, locale), languages };
}

export type { Pathname };
