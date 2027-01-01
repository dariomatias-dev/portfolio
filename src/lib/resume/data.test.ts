import { describe, expect, it } from "vitest";

import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { resumeProjects } from "@/content/resume";
import { locales } from "@/i18n/locales";

import { bare, projectUrl, resumeData } from "./data";
import { resumePath } from "./path";

const live = {
  repos: {},
  packages: {
    scroll_infinity: {
      points: 150,
      maxPoints: 160,
      likes: 4,
      downloads30d: 46,
      version: "0.5.2",
    },
  },
};
const now = new Date("2026-12-06T12:00:00Z");

describe("bare", () => {
  it("drops the scheme, www and the trailing slash", () => {
    expect(bare("https://www.linkedin.com/in/dariomatias-dev/")).toBe(
      "linkedin.com/in/dariomatias-dev",
    );
  });
});

describe("paths", () => {
  it("points to the résumé and the localized project routes", () => {
    expect(resumePath("pt-BR")).toBe("/pt-BR/resume.pdf");
    expect(projectUrl("go-pkg", "pt-BR")).toBe(
      `${profile.site}/pt-BR/projetos/go-pkg`,
    );
  });
});

describe("resumeData", () => {
  it.each(locales)("covers every selected project in %s", (locale) => {
    const data = resumeData(locale, live, now);

    expect(data.projects.map((p) => p.slug)).toEqual([...resumeProjects]);
    for (const p of data.projects) {
      expect(p.desc).not.toBe("");
      expect(p.points.length).toBeGreaterThan(0);
    }
    expect(data.journey).toEqual(getContent(locale).timeline);
  });

  it("dates the experience and the course in the reader's language", () => {
    const pt = resumeData("pt-BR", live, now);
    const en = resumeData("en", live, now);

    expect(en.experience.period).toBe("Mar 2024 – present");
    expect(en.experience.roles.map((r) => r.period)).toEqual([
      "Mar 2026 – present",
      "Mar 2024 to Feb 2026",
    ]);
    expect(en.education.period).toBe("Feb 2024 to Dec 2026");
    expect(en.updated).toBe("Updated in December 2026");
    expect(pt.updated).toBe("Atualizado em dezembro de 2026");
    expect(pt.summary[1]).toContain("Na Media4ALL desde 2024");
  });

  it("shows live package numbers only when there are some", () => {
    const [withStats, withoutStats] = resumeData("en", live, now).packages;

    expect(withStats!.registry).toBe("pub.dev · v0.5.2");
    expect(withStats!.quality).toBe(
      "150/160 pub.dev quality points · 46 downloads in the last 30 days",
    );
    expect(withoutStats!.quality).toBeUndefined();
  });

  it("labels the project links by kind", () => {
    const { projects } = resumeData("en", live, now);
    const guide = projects.find((p) => p.slug === "flutter-guide")!;
    const salon = projects.find((p) => p.slug === "adilson-hair-stylist")!;

    expect(guide.live?.label).toBe("Google Play");
    expect(salon.live?.label).not.toMatch(/^https?:/);
    expect(guide.url).toBe(`${profile.site}/en/projects/flutter-guide`);
  });
});
