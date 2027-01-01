import { getContent, type Project } from "@/content";
import { profile } from "@/content/profile";
import {
  getResumeCopy,
  resumeProjects,
  type ResumeProject,
} from "@/content/resume";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";
import { languageTags } from "@/i18n/metadata";
import type { LiveData } from "@/lib/live-data";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import pt from "@/messages/pt-BR.json";

const messages = { en, "pt-BR": pt, es } as const;

/** Address without the scheme, `www.` or a trailing slash. */
export const bare = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));

/** Absolute address of a project on the site, in the résumé's language. */
export function projectUrl(slug: string, locale: Locale) {
  return `${profile.site}${getPathname({
    href: { pathname: "/projects/[slug]", params: { slug } },
    locale,
  })}`;
}

/**
 * Everything the résumé shows, worked out from the site content in one
 * language: dates formatted, links made absolute and live numbers optional.
 */
export function resumeData(locale: Locale, live: LiveData, now = new Date()) {
  const content = getContent(locale);
  const copy = getResumeCopy(locale);
  const labels = messages[locale].content;
  const tag = languageTags[locale];
  const month = (ym: string, style: "short" | "long" = "short") => {
    const [y, m] = ym.split("-").map(Number);
    return new Intl.DateTimeFormat(tag, {
      month: style,
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(y!, m! - 1)));
  };
  const period = (start: string, end: string | null) =>
    end
      ? fill(copy.period, { start: month(start), end: month(end) })
      : `${month(start)} – ${copy.present}`;
  const { experience } = content;
  const first = experience.phases[experience.phases.length - 1]!;

  const projects = resumeProjects.flatMap((slug) => {
    const p = content.projects.find((x) => x.slug === slug);
    const entry = copy.projects[slug];
    if (!p || !entry) return [];
    return [{ ...projectEntry(p, entry, locale), year: p.year }];
  });

  function projectEntry(p: Project, entry: ResumeProject, l: Locale) {
    const liveLink = p.live && {
      href: p.live.href,
      label:
        p.live.kind === "site" || p.live.kind === "visit"
          ? bare(p.live.href)
          : labels.liveLinks[p.live.kind],
    };
    return {
      slug: p.slug,
      name: p.name,
      url: projectUrl(p.slug, l),
      meta: [p.kind, p.status && labels.statuses[p.status]]
        .filter(Boolean)
        .join(" · "),
      desc: entry.desc,
      points: entry.points,
      stack: p.stack,
      live: liveLink || undefined,
      repo: p.repo && { href: p.repo, label: bare(p.repo) },
    };
  }

  return {
    locale,
    lang: tag,
    copy,
    name: profile.fullName,
    role: content.profile.role,
    subtitle: `${copy.areas} · ${content.profile.location}`,
    filename: copy.filename,
    updated: fill(copy.updated, {
      date: new Intl.DateTimeFormat(tag, {
        month: "long",
        year: "numeric",
        timeZone: profile.timezone,
      }).format(now),
    }),
    contacts: [
      { href: `mailto:${profile.email}`, label: profile.email },
      { href: profile.site, label: bare(profile.site) },
      { href: profile.linkedin, label: bare(profile.linkedin) },
      { href: profile.github, label: bare(profile.github) },
    ],
    summary: [
      copy.summary[0],
      fill(copy.summary[1], { company: experience.short }),
    ],
    experience: {
      company: experience.company,
      place: experience.place,
      product: copy.experience.product,
      period: period(first.start, null),
      skills: experience.skills,
      roles: experience.phases.map((ph) => ({
        id: ph.id,
        role: ph.role,
        period: period(ph.start, ph.end),
        points: copy.experience.roles[ph.id],
      })),
    },
    education: {
      ...copy.education,
      period: fill(copy.period, {
        start: month("2024-02"),
        end: month("2026-12"),
      }),
    },
    skills: [
      ...content.layers.map((l) => ({
        key: copy.skills[l.id],
        value: l.items.join(", "),
      })),
      { key: copy.skills.practices, value: copy.skills.practicesList },
    ],
    journey: content.timeline,
    projects,
    packages: content.packages.map((p) => {
      const stat = live.packages[p.name];
      return {
        name: p.name,
        href: p.href,
        topic: p.topic,
        registry: stat?.version
          ? `${p.registry} · v${stat.version}`
          : p.registry,
        quality:
          stat &&
          fill(copy.quality, {
            points: stat.points,
            max: stat.maxPoints,
            downloads: stat.downloads30d,
          }),
      };
    }),
  };
}

export type ResumeData = ReturnType<typeof resumeData>;
