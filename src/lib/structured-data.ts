import { getContent, type Project } from "@/content";
import { socials } from "@/content/navigation";
import { profile } from "@/content/profile";
import { type Locale } from "@/i18n/locales";
import { languageTags, localizedUrl } from "@/i18n/metadata";

const PERSON_ID = `${profile.site}/#person`;
const WEBSITE_ID = `${profile.site}/#website`;

type Node = Record<string, unknown>;

/** Schema.org graph wrapped with its context, ready for a JSON-LD script. */
export const graph = (...nodes: Node[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

/** JSON for a `<script>`: `<` escaped so the content cannot close the tag. */
export const serialize = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/** The site itself, in every language it is published in. */
export function websiteNode(locale: Locale): Node {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: localizedUrl("/", locale),
    name: profile.name,
    inLanguage: languageTags[locale],
    author: { "@id": PERSON_ID },
  };
}

/** Who the site is about, with role, place, work, study and profiles. */
export function personNode(locale: Locale): Node {
  const { profile: localized, experience, layers } = getContent(locale);
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.fullName,
    alternateName: profile.name,
    url: profile.site,
    email: `mailto:${profile.email}`,
    jobTitle: localized.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Areial",
      addressRegion: "PB",
      addressCountry: "BR",
    },
    worksFor: { "@type": "Organization", name: experience.company },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Instituto Federal da Paraíba",
      alternateName: "IFPB",
    },
    knowsAbout: [...new Set(layers.flatMap((l) => l.items))],
    sameAs: [...socials.map((s) => s.href), profile.pubdev],
  };
}

/** The home page as the person's profile. */
export function profilePageNode(locale: Locale, description: string): Node {
  const url = localizedUrl("/", locale);
  return {
    "@type": "ProfilePage",
    "@id": `${url}#page`,
    url,
    description,
    inLanguage: languageTags[locale],
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

/** A project as creative work by the person, plus its breadcrumb. */
export function projectNodes(project: Project, locale: Locale): Node[] {
  const url = localizedUrl(
    { pathname: "/projects/[slug]", params: { slug: project.slug } },
    locale,
  );
  const links = [project.live?.href, project.repo].filter(Boolean);
  return [
    {
      "@type": "CreativeWork",
      "@id": `${url}#work`,
      url,
      name: project.name,
      description: project.summary,
      genre: project.kind,
      dateCreated: project.year,
      keywords: project.stack.join(", "),
      inLanguage: languageTags[locale],
      author: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      ...(links.length ? { sameAs: links } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: profile.name,
          item: localizedUrl("/", locale),
        },
        { "@type": "ListItem", position: 2, name: project.name, item: url },
      ],
    },
  ];
}
