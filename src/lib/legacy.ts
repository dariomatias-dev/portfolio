import type { NextConfig } from "next";

import { defaultLocale, type Locale, locales } from "../i18n/locales";
import { resumePath } from "./resume/path";

type Redirect = Awaited<
  ReturnType<NonNullable<NextConfig["redirects"]>>
>[number];

/** Section anchors of the first version that now live under another name. */
export const legacyAnchors: Record<string, string> = {
  engineering: "cycle",
  career: "journey",
  education: "journey",
  community: "open-source",
};

/**
 * Swaps an anchor of the first version in the current URL for the section
 * that took its place, without adding a history entry.
 */
export function upgradeLegacyHash() {
  const next = legacyAnchors[decodeURIComponent(location.hash.slice(1))];
  if (next) history.replaceState(history.state, "", `#${next}`);
}

/** Matches a language with or without a region, such as `pt` and `pt-BR`. */
const languagePattern = (locale: Locale) =>
  `${locale.split("-")[0]}(?:[-_][A-Za-z0-9]+)?`;

/**
 * Addresses of the first version, sent to their new place. The résumé follows
 * the language the visitor picked before, then the browser's, then English.
 * These redirects are temporary because the target depends on the request.
 */
export function legacyRedirects(): Redirect[] {
  const others = locales.filter((l) => l !== defaultLocale);
  return [
    ...others.map((locale) => ({
      source: "/cv.pdf",
      has: [
        {
          type: "cookie" as const,
          key: "NEXT_LOCALE",
          value: languagePattern(locale),
        },
      ],
      destination: resumePath(locale),
      permanent: false,
    })),
    ...others.map((locale) => ({
      source: "/cv.pdf",
      has: [
        {
          type: "header" as const,
          key: "accept-language",
          value: `${languagePattern(locale)}(?:[,;].*)?`,
        },
      ],
      missing: [{ type: "cookie" as const, key: "NEXT_LOCALE" }],
      destination: resumePath(locale),
      permanent: false,
    })),
    {
      source: "/cv.pdf",
      destination: resumePath(defaultLocale),
      permanent: false,
    },
  ];
}

/** Sends the former `/pt` addresses to `/pt-BR`, keeping the rest of the path. */
export function localeRedirects(): Redirect[] {
  return [
    { source: "/pt/:path*", destination: "/pt-BR/:path*", permanent: true },
  ];
}
