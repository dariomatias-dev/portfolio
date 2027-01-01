"use client";

import { useLocale } from "next-intl";
import { useSyncExternalStore } from "react";

import type { ProjectSlug } from "@/content";
import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/locales";
import { getPathname } from "@/i18n/navigation";

/**
 * The open project lives in the URL as its localized route
 * (`/en/projects/<slug>`, `/pt-BR/projetos/<slug>`, `/es/proyectos/<slug>`): a
 * real page with its own title and share image, so the details sheet can be
 * linked, shared and reopened on reload. Opening pushes a history entry, so
 * the browser's Back button closes the sheet.
 */
const EVENT = "project-url";

export const projectPath = (slug: string, locale: Locale) =>
  getPathname({
    href: { pathname: "/projects/[slug]", params: { slug } },
    locale,
  });

const slugs = new Set<string>(projects.map((p) => p.slug));

/** The slug in the current URL, when it is a project route of this locale. */
export function readProject(locale: Locale): ProjectSlug | null {
  const base = `${projectPath("", locale).replace(/\/$/, "")}/`;
  const path = window.location.pathname;
  if (!path.startsWith(base)) return null;
  const slug = decodeURIComponent(path.slice(base.length).split("/")[0]!);
  return slugs.has(slug) ? (slug as ProjectSlug) : null;
}

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENT, cb);
  };
}

const notify = () => window.dispatchEvent(new Event(EVENT));

/** Slug of the open project. `initial` comes from the route on the server. */
export function useOpenProject(initial?: ProjectSlug) {
  const locale = useLocale();
  return useSyncExternalStore(
    subscribe,
    () => readProject(locale),
    () => initial ?? null,
  );
}

export function openProject(slug: string, locale: Locale) {
  const path = projectPath(slug, locale);
  if (readProject(locale)) history.replaceState(history.state, "", path);
  else history.pushState({ ...history.state, project: true }, "", path);
  notify();
}

export function closeProject(locale: Locale) {
  if (history.state?.project) history.back();
  else {
    history.replaceState(
      null,
      "",
      `${getPathname({ href: "/", locale })}#projects`,
    );
    notify();
  }
}

/** Anchor that opens a project's sheet in place (and still works without JS). */
export function ProjectLink({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children: React.ReactNode;
}) {
  const locale = useLocale();
  return (
    <a
      href={projectPath(slug, locale)}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
          return;
        e.preventDefault();
        openProject(slug, locale);
      }}
    >
      {children}
    </a>
  );
}
