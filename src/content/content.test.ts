import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { locales } from "@/i18n/locales";
import messages from "@/messages/pt-BR.json";

import { layers } from "./about";
import { getContent, stackIcon } from "./index";
import { packages, references } from "./open-source";
import { profile } from "./profile";
import { projects as projectList } from "./projects";
import { technologies } from "./technologies";
import type { ProjectData } from "./types";

const projects: readonly ProjectData[] = projectList;

const publicFile = (src: string) =>
  existsSync(join(process.cwd(), "public", src));
const unique = (values: readonly string[]) =>
  new Set(values).size === values.length;

const urls = [
  ...Object.entries(profile)
    .filter(
      ([key]) =>
        key !== "email" &&
        key !== "timezone" &&
        key !== "name" &&
        key !== "fullName",
    )
    .map(([, value]) => value),
  ...projects.flatMap((p) => [p.repo, p.live?.href]),
  ...packages.flatMap((p) => [p.repo, p.href]),
  ...references.map((r) => r.href),
  ...technologies.flatMap((t) => [t.site, t.docs]),
].filter((url): url is string => Boolean(url));

describe("content", () => {
  it("uses unique ids", () => {
    expect(unique(projects.map((p) => p.slug))).toBe(true);
    expect(unique(technologies.map((t) => t.id))).toBe(true);
    expect(unique(packages.map((p) => p.name))).toBe(true);
    expect(unique(references.map((r) => r.name))).toBe(true);
  });

  it("uses URL-safe project slugs", () => {
    for (const { slug } of projects)
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(urls)("links to a secure absolute URL: %s", (url) => {
    expect(new URL(url).protocol).toBe("https:");
  });

  it("references screenshots that exist in public/", () => {
    const missing = projects
      .flatMap((p) => (p.shot ? [p.shot.src, ...(p.shot.screens ?? [])] : []))
      .filter((src) => !publicFile(src));

    expect(missing).toEqual([]);
  });

  it("has an icon for every project stack item", () => {
    const missing = [...new Set(projects.flatMap((p) => p.stack))].filter(
      (item) => !stackIcon(item),
    );

    expect(missing).toEqual([]);
  });

  it("returns undefined for unknown stack items", () => {
    expect(stackIcon("COBOL")).toBeUndefined();
  });

  it("matches stack items case-insensitively, including aliases", () => {
    expect(stackIcon("flutter")).toBeDefined();
    expect(stackIcon("Drift")).toBe(stackIcon("SQLite"));
  });
});

describe.each(locales)("getContent(%s)", (locale) => {
  const content = getContent(locale);

  it("merges translated copy into every project", () => {
    for (const project of content.projects) {
      expect(project.summary.length).toBeGreaterThan(0);
      expect(project.kind.length).toBeGreaterThan(0);
    }
  });

  it("keeps the neutral order of projects and technologies", () => {
    expect(content.projects.map((p) => p.slug)).toEqual(
      projects.map((p) => p.slug),
    );
    expect(content.technologies.map((t) => t.id)).toEqual(
      technologies.map((t) => t.id),
    );
  });

  it("gives every case study all of its parts", () => {
    for (const { caseStudy } of content.projects) {
      if (!caseStudy) continue;
      expect(caseStudy.problem).not.toBe("");
      expect(caseStudy.decisions.length).toBeGreaterThan(0);
      expect(caseStudy.result.length).toBeGreaterThan(0);
    }
  });

  it("closes every bold marker in the timeline", () => {
    for (const paragraph of content.timeline.flatMap((m) => m.text)) {
      expect(paragraph.split("**").length % 2).toBe(1);
    }
  });

  it("labels every experience phase", () => {
    for (const phase of content.experience.phases)
      expect(phase.role).not.toBe("");
  });

  it("has quotes with an author", () => {
    expect(content.quotes.length).toBeGreaterThan(0);
    for (const quote of content.quotes) expect(quote.author).not.toBe("");
  });
});

describe("content labels in messages", () => {
  const { content: labels } = messages;

  it("labels every project category, status, link and screenshot source", () => {
    for (const p of projects) {
      expect(labels.categories).toHaveProperty(p.category);
      if (p.status) expect(labels.statuses).toHaveProperty(p.status);
      if (p.live) expect(labels.liveLinks).toHaveProperty(p.live.kind);
      if (p.shot) expect(labels.shotSources).toHaveProperty(p.shot.source);
    }
  });

  it("labels every technology layer", () => {
    for (const t of technologies)
      expect(labels.techLayers).toHaveProperty(t.layer);
    for (const l of layers) expect(labels.techLayers).toHaveProperty(l.id);
  });
});

describe("translated copy", () => {
  const pt = getContent("pt-BR");

  it.each(locales.filter((l) => l !== "pt-BR"))(
    "%s translates the profile role",
    (locale) => {
      expect(getContent(locale).profile.role).not.toBe(pt.profile.role);
    },
  );

  it.each(locales)("%s keeps the same list lengths as pt-BR", (locale) => {
    const content = getContent(locale);
    const shape = (c: typeof pt) => ({
      cycleProof: c.cycle.map((p) => p.proof.length),
      projects: c.projects.map((p) => [
        p.features?.length ?? 0,
        p.caseStudy?.decisions.length ?? 0,
        p.caseStudy?.challenges.length ?? 0,
        p.caseStudy?.result.length ?? 0,
      ]),
      timeline: c.timeline.map((m) => [m.text.length, m.tags.length]),
      technologies: c.technologies.map((t) => [
        t.tags.length,
        Boolean(t.usage),
      ]),
      quotes: c.quotes.length,
    });

    expect(shape(content)).toEqual(shape(pt));
  });

  it.each(locales)(
    "%s keeps the bold markers of pt-BR in the timeline",
    (locale) => {
      const bold = (c: typeof pt) =>
        c.timeline.map((m) => m.text.map((p) => p.split("**").length));

      expect(bold(getContent(locale))).toEqual(bold(pt));
    },
  );
});
