import { describe, expect, it } from "vitest";

import {
  alternates,
  languageTags,
  localizedUrl,
  openGraphLocales,
} from "./metadata";
import { locales } from "./locales";

const site = "https://dariomatias-dev.com";

describe("localizedUrl", () => {
  it("prefixes the home page with the locale", () => {
    expect(localizedUrl("/", "pt")).toBe(`${site}/pt`);
  });

  it.each([
    ["en", "/en/projects/sql-studio"],
    ["pt", "/pt/projetos/sql-studio"],
    ["es", "/es/proyectos/sql-studio"],
  ] as const)("translates project paths for %s", (locale, path) => {
    const href = {
      pathname: "/projects/[slug]",
      params: { slug: "sql-studio" },
    } as const;

    expect(localizedUrl(href, locale)).toBe(`${site}${path}`);
  });
});

describe("alternates", () => {
  it("points the canonical URL at the current locale", () => {
    expect(alternates("/", "es").canonical).toBe(`${site}/es`);
  });

  it("lists every locale and defaults to English", () => {
    expect(alternates("/", "pt").languages).toEqual({
      en: `${site}/en`,
      "pt-BR": `${site}/pt`,
      es: `${site}/es`,
      "x-default": `${site}/en`,
    });
  });
});

describe("locale tags", () => {
  it.each(locales)("defines language and Open Graph tags for %s", (locale) => {
    expect(languageTags[locale]).toMatch(/^[a-z]{2}(-[A-Z]{2})?$/);
    expect(openGraphLocales[locale]).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
  });
});
