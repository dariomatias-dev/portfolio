import type { NextConfig } from "next";

import { defaultLocale, locales } from "../i18n/locales";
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

/**
 * Addresses of the first version, sent to their new place. The résumé follows
 * the language the visitor picked before, then the browser's, then English.
 * These redirects are temporary because the target depends on the request.
 */
export function legacyRedirects(): Redirect[] {
  const others = locales.filter((l) => l !== defaultLocale).join("|");
  return [
    {
      source: "/cv.pdf",
      has: [
        { type: "cookie", key: "NEXT_LOCALE", value: `(?<locale>${others})` },
      ],
      destination: "/:locale/resume.pdf",
      permanent: false,
    },
    {
      source: "/cv.pdf",
      has: [
        {
          type: "header",
          key: "accept-language",
          value: `(?<locale>${others})(?:[-_;,].*)?`,
        },
      ],
      missing: [{ type: "cookie", key: "NEXT_LOCALE" }],
      destination: "/:locale/resume.pdf",
      permanent: false,
    },
    {
      source: "/cv.pdf",
      destination: resumePath(defaultLocale),
      permanent: false,
    },
  ];
}
