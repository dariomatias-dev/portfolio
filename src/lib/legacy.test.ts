import { afterEach, describe, expect, it } from "vitest";

import { sectionIds } from "@/content/navigation";

import {
  legacyAnchors,
  legacyRedirects,
  localeRedirects,
  upgradeLegacyHash,
} from "./legacy";
import { resumePath } from "./resume/path";

afterEach(() => history.replaceState(null, "", "/"));

describe("upgradeLegacyHash", () => {
  it.each(Object.entries(legacyAnchors))(
    "sends #%s to #%s without a new history entry",
    (from, to) => {
      history.replaceState(null, "", `/en#${from}`);
      const length = history.length;

      upgradeLegacyHash();

      expect(location.hash).toBe(`#${to}`);
      expect(history.length).toBe(length);
    },
  );

  it("leaves current anchors alone", () => {
    history.replaceState(null, "", "/en#projects");

    upgradeLegacyHash();

    expect(location.hash).toBe("#projects");
  });

  it("points only to sections that exist", () => {
    for (const to of Object.values(legacyAnchors))
      expect([...sectionIds, "open-source"]).toContain(to);
  });
});

describe("legacyRedirects", () => {
  it("sends the old résumé to the visitor's language, English last", () => {
    const rules = legacyRedirects();

    expect(rules.every((r) => r.source === "/cv.pdf" && !r.permanent)).toBe(
      true,
    );
    expect(rules.map((r) => [r.has?.[0]?.type, r.destination])).toEqual([
      ["cookie", resumePath("pt-BR")],
      ["cookie", resumePath("es")],
      ["header", resumePath("pt-BR")],
      ["header", resumePath("es")],
      [undefined, resumePath("en")],
    ]);
    expect(rules[2]!.missing?.[0]).toMatchObject({ type: "cookie" });
  });

  it.each([
    ["cookie", "pt", "pt-BR"],
    ["cookie", "pt-BR", "pt-BR"],
    ["cookie", "es", "es"],
    ["cookie", "en", undefined],
    ["header", "pt-BR,pt;q=0.9,en;q=0.8", "pt-BR"],
    ["header", "pt;q=0.9", "pt-BR"],
    ["header", "es-419,es;q=0.9", "es"],
    ["header", "es", "es"],
    ["header", "en-US,en;q=0.9,pt;q=0.8", undefined],
  ] as const)("matches a %s of %s with %s", (type, value, locale) => {
    const rule = legacyRedirects().find((r) => {
      const has = r.has?.[0];
      return has?.type === type && new RegExp(`^${has.value}$`).test(value);
    });

    expect(rule?.destination).toBe(locale && resumePath(locale));
  });
});

describe("localeRedirects", () => {
  it("moves the former Portuguese addresses for good", () => {
    expect(localeRedirects()).toEqual([
      { source: "/pt/:path*", destination: "/pt-BR/:path*", permanent: true },
    ]);
  });
});
