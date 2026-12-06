import { afterEach, describe, expect, it } from "vitest";

import { sectionIds } from "@/content/navigation";

import { legacyAnchors, legacyRedirects, upgradeLegacyHash } from "./legacy";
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
    expect(rules.map((r) => r.destination)).toEqual([
      "/:locale/resume.pdf",
      "/:locale/resume.pdf",
      resumePath("en"),
    ]);
    expect(resumePath("pt")).toBe(
      "/:locale/resume.pdf".replace(":locale", "pt"),
    );
    expect(rules[0]!.has?.[0]).toMatchObject({ type: "cookie" });
    expect(rules[1]!.missing?.[0]).toMatchObject({ type: "cookie" });
  });

  it("matches only the languages other than English", () => {
    const header = legacyRedirects()[1]!.has![0]!;
    const re = new RegExp(`^${header.value!}$`);

    expect(re.exec("pt-BR,pt;q=0.9,en;q=0.8")?.groups?.locale).toBe("pt");
    expect(re.exec("es")?.groups?.locale).toBe("es");
    expect(re.test("en-US,en;q=0.9,pt;q=0.8")).toBe(false);
  });
});
