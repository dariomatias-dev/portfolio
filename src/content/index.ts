import type { Locale } from "@/i18n/locales";

import { areas, cyclePhases, layers, stats } from "./about";
import { experience, timelineYears } from "./career";
import { en } from "./copy/en";
import { es } from "./copy/es";
import { pt } from "./copy/pt-BR";
import { packages, references } from "./open-source";
import { profile } from "./profile";
import { projects } from "./projects";
import { technologies } from "./technologies";
import type {
  ContentCopy,
  ProjectCopy,
  ProjectData,
  TechnologyCopy,
  TechnologyData,
} from "./types";

const copies: Record<Locale, ContentCopy> = { en, "pt-BR": pt, es };

/** All content for a locale: neutral data merged with its translated copy. */
export function getContent(locale: Locale) {
  const copy = copies[locale];

  return {
    profile: { ...profile, ...copy.profile },
    areas: areas.map((a) => ({ ...a, ...copy.areas[a.id] })),
    cycle: cyclePhases.map((id) => ({ id, ...copy.cycle[id] })),
    layers: layers.map((l) => ({ ...l, ...copy.layers[l.id] })),
    stats: stats.map((s) => ({ ...s, label: copy.stats[s.id] })),
    projects: projects.map((p): ProjectData & ProjectCopy => ({
      ...p,
      ...copy.projects[p.slug],
    })),
    packages: packages.map((p) => ({ ...p, topic: copy.packages[p.name] })),
    references: references.map((r) => ({ ...r, ...copy.references[r.name] })),
    experience: {
      ...experience,
      role: copy.experience.role,
      place: copy.experience.place,
      text: copy.experience.text,
      phases: experience.phases.map((p) => ({
        ...p,
        role: copy.experience.phases[p.id],
      })),
    },
    timeline: timelineYears.map((year) => ({ year, ...copy.timeline[year] })),
    quotes: copy.quotes,
    technologies: technologies.map((t): TechnologyData & TechnologyCopy => ({
      ...t,
      ...copy.technologies[t.id],
    })),
  };
}

export type Content = ReturnType<typeof getContent>;
export type Project = Content["projects"][number];
export type Technology = Content["technologies"][number];
export type Package = Content["packages"][number];

/** Content without component references, so it can travel from server to client. */
export type SerializedContent = Omit<Content, "technologies"> & {
  technologies: Omit<Technology, "icon">[];
};

/** Drops the technology icons, which are components and cannot be serialized. */
export function serializeContent(content: Content): SerializedContent {
  return {
    ...content,
    technologies: content.technologies.map(({ icon: _icon, ...t }) => t),
  };
}

export { mailto } from "./profile";
export { stackIcon } from "./technologies";
export type * from "./types";
