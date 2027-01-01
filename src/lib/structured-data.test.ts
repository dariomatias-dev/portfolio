import { describe, expect, it } from "vitest";

import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { locales } from "@/i18n/locales";

import {
  graph,
  personNode,
  profilePageNode,
  projectNodes,
  serialize,
  websiteNode,
} from "./structured-data";

const project = (slug: string) =>
  getContent("pt-BR").projects.find((p) => p.slug === slug)!;

describe("serialize", () => {
  it("keeps the content from closing the script tag", () => {
    const text = serialize({ name: "</script><script>alert(1)</script>" });

    expect(text).not.toContain("<");
    expect(JSON.parse(text)).toEqual({
      name: "</script><script>alert(1)</script>",
    });
  });
});

describe("graph", () => {
  it("links the page, the site and the person by id", () => {
    const data = graph(
      websiteNode("es"),
      personNode("es"),
      profilePageNode("es", "Desc"),
    );
    const [site, person, page] = data["@graph"];

    expect(data["@context"]).toBe("https://schema.org");
    expect(site).toMatchObject({
      "@type": "WebSite",
      url: `${profile.site}/es`,
      inLanguage: "es",
      author: { "@id": person!["@id"] },
    });
    expect(page).toMatchObject({
      "@type": "ProfilePage",
      description: "Desc",
      isPartOf: { "@id": site!["@id"] },
      mainEntity: { "@id": person!["@id"] },
    });
  });

  it.each(locales)("describes the person in %s", (locale) => {
    const person = personNode(locale);

    expect(person).toMatchObject({
      "@type": "Person",
      name: profile.fullName,
      jobTitle: getContent(locale).profile.role,
      worksFor: { name: "Media4ALL Soluções em Tecnologia" },
    });
    expect(person.sameAs).toContain(profile.github);
    expect(person.sameAs).toContain(profile.pubdev);
    expect(person.knowsAbout).toContain("Flutter");
  });
});

describe("projectNodes", () => {
  it("describes the project with its links and a breadcrumb", () => {
    const [work, crumbs] = projectNodes(project("sql-studio"), "pt-BR");
    const url = `${profile.site}/pt-BR/projetos/sql-studio`;

    expect(work).toMatchObject({
      "@type": "CreativeWork",
      url,
      name: "SQL Studio",
      inLanguage: "pt-BR",
    });
    expect(work!.sameAs).toEqual(
      expect.arrayContaining([project("sql-studio").repo]),
    );
    expect(crumbs).toMatchObject({
      "@type": "BreadcrumbList",
      itemListElement: [
        { position: 1, item: `${profile.site}/pt-BR` },
        { position: 2, name: "SQL Studio", item: url },
      ],
    });
  });

  it("leaves out the links of a project that has none", () => {
    const bare = { ...project("sql-studio"), live: undefined, repo: undefined };

    expect(projectNodes(bare, "pt-BR")[0]).not.toHaveProperty("sameAs");
  });
});
