import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Home } from "@/components/home";
import { JsonLd } from "@/components/json-ld";
import { getContent, type ProjectSlug } from "@/content";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { alternates, openGraphLocales } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";
import { getLiveData } from "@/lib/live-data";
import {
  graph,
  personNode,
  projectNodes,
  websiteNode,
} from "@/lib/structured-data";

import { shareImage } from "@/lib/share-image";
import { clip } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug })),
  );
}

function find(locale: string, slug: string) {
  if (!hasLocale(routing.locales, locale)) return undefined;
  return getContent(locale).projects.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = find(locale, slug);
  if (!project || !hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "og" });
  const href = {
    pathname: "/projects/[slug]" as const,
    params: { slug: project.slug },
  };
  const links = alternates(href, locale);
  const title = `${project.name} | ${profile.name}`;
  const description = clip(`${project.kind}. ${project.summary}`);
  return {
    title: project.name,
    description,
    alternates: links,
    openGraph: {
      type: "article",
      locale: openGraphLocales[locale],
      url: links.canonical,
      siteName: profile.name,
      title,
      description,
      images: shareImage(
        `/${locale}/projects/${project.slug}`,
        t("projectAlt", { project: project.name, name: profile.name }),
      ),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Same one-page site, with this project's details sheet open. */
export default async function ProjectPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  const project = find(locale, slug);
  if (!project || !hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <JsonLd
        data={graph(
          websiteNode(locale),
          personNode(locale),
          ...projectNodes(project, locale),
        )}
      />
      <Home
        live={await getLiveData()}
        initialProject={project.slug as ProjectSlug}
      />
    </>
  );
}
