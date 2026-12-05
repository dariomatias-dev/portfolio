import type { IconType } from "react-icons";

import type { areas, cyclePhases, stats } from "./about";
import type { experience, timelineYears } from "./career";
import type { packages, references } from "./open-source";
import type { projects } from "./projects";
import type { technologies } from "./technologies";


export type TechLayer = "interface" | "mobile" | "services" | "data" | "infra";

export type ProjectCategory = "web" | "mobile" | "backend";
export type ProjectStatus =
  "professional" | "closedBeta" | "live" | "published";
export type LiveLinkKind = "googlePlay" | "site" | "visit" | "play";
export type ShotSource =
  "googlePlay" | "app" | "landingPage" | "site" | "github";
export type ProjectVisual =
  "schema" | "phone" | "wave" | "graph" | "math" | "tiers" | "sign";

export type Shot = {
  src: string;
  width: number;
  height: number;
  /** browser: a web page. phones: strip of app screens from the store listing. */
  kind: "browser" | "phones";
  /** Where the capture comes from, shown as the plate caption. */
  source: ShotSource;
  /**
   * Every capture shown in the details gallery.
   * phones: individual store screens; the first is the lead screen.
   * browser: further pages of the site, same size as `src`, shown after it.
   */
  screens?: readonly string[];
};

export type ProjectData = {
  slug: string;
  name: string;
  category: ProjectCategory;
  year: string;
  stack: readonly string[];
  repo?: string;
  live?: { kind: LiveLinkKind; href: string };
  visual: ProjectVisual;
  status?: ProjectStatus;
  /** Real capture of the product, preferred over `visual` when present. */
  shot?: Shot;
  featured?: boolean;
};

export type PackageData = {
  name: string;
  title: string;
  registry: "pub.dev" | "pkg.go.dev";
  lang: string;
  repo: string;
  href: string;
};

export type ReferenceData = { name: string; title: string; href: string };

export type ContractKind = "contractor" | "internship";

export type ExperienceData = {
  company: string;
  short: string;
  skills: readonly string[];
  /** Newest first. Dates are `YYYY-MM`; `end: null` means current. */
  phases: readonly { id: ContractKind; start: string; end: string | null }[];
};

export type TechnologyData = {
  id: string;
  name: string;
  layer: TechLayer;
  icon: IconType;
  site: string;
  docs: string;
  since: string;
  /** Names matched against project stacks to list where it appears. */
  aliases?: readonly string[];
};


export type AreaId = (typeof areas)[number]["id"];
export type CyclePhaseId = (typeof cyclePhases)[number];
export type StatId = (typeof stats)[number]["id"];
export type ProjectSlug = (typeof projects)[number]["slug"];
export type PackageName = (typeof packages)[number]["name"];
export type ReferenceName = (typeof references)[number]["name"];
export type TimelineYear = (typeof timelineYears)[number];
export type TechnologyId = (typeof technologies)[number]["id"];
export type ExperiencePhaseId = (typeof experience)["phases"][number]["id"];


export type CaseStudy = {
  problem: string;
  decisions: readonly string[];
  architecture: string;
  challenges: readonly string[];
  result: readonly string[];
};

export type ProjectCopy = {
  kind: string;
  summary: string;
  highlight?: string;
  /** What the product does, listed in the details sheet. */
  features?: readonly string[];
  /** Long-form story for the featured projects. */
  caseStudy?: CaseStudy;
};

export type CyclePhaseCopy = {
  verb: string;
  title: string;
  text: string;
  proof: readonly { label: string; detail: string }[];
};

export type MilestoneCopy = {
  title: string;
  /** One to three short paragraphs. `**x**` marks key facts in bold (see `emphasis`). */
  text: readonly string[];
  tags: readonly string[];
};

export type TechnologyCopy = {
  /** What it is, in one or two sentences. */
  about: string;
  /** One concrete thing done with it. Left out when there is nothing specific to say. */
  usage?: string;
  tags: readonly string[];
};

export type Quote = { text: string; author: string };

/**
 * Everything translatable about the content. Keyed by the neutral ids, so a
 * locale that misses a project, phase or technology fails to compile.
 */
export type ContentCopy = {
  profile: {
    role: string;
    location: string;
    education: string;
    mailSubject: string;
  };
  areas: Record<AreaId, { title: string; text: string }>;
  cycle: Record<CyclePhaseId, CyclePhaseCopy>;
  layers: Record<TechLayer, { label: string; caption: string }>;
  stats: Record<StatId, string>;
  projects: Record<ProjectSlug, ProjectCopy>;
  packages: Record<PackageName, string>;
  references: Record<ReferenceName, { topic: string; tag: string }>;
  experience: {
    role: string;
    place: string;
    text: string;
    phases: Record<ExperiencePhaseId, string>;
  };
  timeline: Record<TimelineYear, MilestoneCopy>;
  quotes: readonly Quote[];
  technologies: Record<TechnologyId, TechnologyCopy>;
};
