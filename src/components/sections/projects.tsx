"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";

import { useContent } from "@/components/content-provider";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconGitHub,
} from "@/components/icons";
import { Eyebrow, Reveal, SplitHeading } from "@/components/motion-primitives";
import { ProjectMedia } from "@/components/project-media";
import { RepoMeta } from "@/components/repo-meta";
import { ShowMore } from "@/components/show-more";
import type { Project, ProjectCategory, ProjectSlug } from "@/content";
import { stackIcon } from "@/content/technologies";
import { languageTags } from "@/i18n/metadata";
import { EASE_OUT } from "@/lib/motion";
import { closeProject, openProject, useOpenProject } from "@/lib/project-url";
import { useMediaRef } from "@/lib/use-media-ref";
import { cn } from "@/lib/utils";

const loadSheet = () => import("@/components/project-sheet");
/**
 * The details sheet, with its gallery, loads on its own: the page renders
 * without it and fetches it once idle, or right away for a project link.
 */
const ProjectSheet = dynamic(() => loadSheet().then((m) => m.ProjectSheet));

const pad = (n: number) => String(n).padStart(2, "0");

type Filter = ProjectCategory | "all";
const filters: readonly Filter[] = ["all", "web", "mobile", "backend"];

/** Shared column template so header labels and every row line up. */
const COLS =
  "md:grid-cols-[3.5rem_minmax(0,1.25fr)_minmax(0,1fr)_7.5rem_4.5rem_2.25rem]";
/** Rows shown before "View all": enough to show range, short enough to keep the page moving. */
export const ARCHIVE_LIMIT = 6;

/**
 * Archive order: newest first; within a year the featured cases lead,
 * then by name in the reader's language.
 */
export function sortArchive(items: readonly Project[], lang: string) {
  return [...items].sort(
    (a, b) =>
      Number(b.year) - Number(a.year) ||
      Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
      a.name.localeCompare(b.name, lang),
  );
}

function Links({ project }: { project: Project }) {
  const t = useTranslations();
  return (
    <>
      {project.live && (
        <a
          href={project.live.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[2.625rem] items-center gap-2 rounded-full border border-line-strong px-4 text-sm transition-colors duration-300 hover:border-fg"
        >
          {t(`content.liveLinks.${project.live.kind}`)}
          <IconArrowUpRight className="h-3.5 w-3.5" />{" "}
          <span className="sr-only">{t("common.opensInNewTab")}</span>
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-[2.625rem] w-[2.625rem] place-items-center rounded-full border border-line-strong transition-colors duration-300 hover:border-fg"
        >
          <IconGitHub className="h-4 w-4" />
          <span className="sr-only">
            {t("projects.repoOf", { name: project.name })}{" "}
            {t("common.opensInNewTab")}
          </span>
        </a>
      )}
    </>
  );
}

/**
 * Primary action of a project. On hover the pill turns over: a dark disc
 * grows out of the arrow until it covers the light pill, the label goes
 * light, the arrow's disc goes light and the arrow tilts to point out.
 */
function DetailsButton({
  onClick,
  name,
}: {
  onClick: () => void;
  name: string;
}) {
  const t = useTranslations("projects");
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative isolate inline-flex h-[2.625rem] items-center gap-3 overflow-hidden rounded-full bg-fg pr-1 pl-5 text-sm font-medium text-bg outline-1 -outline-offset-1 outline-transparent transition-[outline-color,scale] duration-500 ease-out-expo outline-solid hover:outline-line-strong focus-visible:outline-line-strong active:scale-[0.98]"
    >
      <span
        aria-hidden
        className="absolute top-1 right-1 -z-10 h-8 w-8 scale-0 rounded-full bg-raised transition-[scale] duration-700 ease-out-expo group-hover:scale-[9] group-focus-visible:scale-[9] motion-reduce:duration-0"
      />
      <span className="transition-[color,translate] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-fg group-focus-visible:translate-x-1 group-focus-visible:text-fg">
        {t("viewDetails")} <span className="sr-only">{name}</span>
      </span>
      <span
        aria-hidden
        className="grid h-8 w-8 place-items-center rounded-full bg-bg text-fg transition-[background-color,color] duration-500 ease-out-expo group-hover:bg-fg group-hover:text-bg group-focus-visible:bg-fg group-focus-visible:text-bg"
      >
        <IconArrowRight className="h-3.5 w-3.5 transition-[rotate] duration-500 ease-out-expo group-hover:-rotate-45 group-focus-visible:-rotate-45 motion-reduce:transition-none" />
      </span>
    </button>
  );
}

function StackIcons({ stack }: { stack: readonly string[] }) {
  const t = useTranslations("projects");
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={t("technologies")}>
      {stack.map((s) => {
        const Icon = stackIcon(s);
        return (
          <li
            key={s}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-raised/60 py-1 pr-2.5 pl-2 text-[0.75rem] text-soft"
          >
            {Icon ? (
              <Icon className="h-3 w-3 text-muted" aria-hidden />
            ) : (
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
            )}
            {s}
          </li>
        );
      })}
    </ul>
  );
}

function Featured({
  project,
  index,
  total,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  onOpen: () => void;
}) {
  const t = useTranslations();
  const ref = useRef<HTMLElement>(null);
  const flip = index % 2 === 1;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const tilt = useTransform(
    scrollYProgress,
    [0, 0.45, 0.7],
    [flip ? 6 : -6, 0, 0],
  );
  const wide = useMediaRef("(min-width: 64rem)");
  /**
   * Beside the text on wide screens, the media rises from well below. Stacked
   * above the text on phones, it moves less, so it never covers the text.
   */
  const y = useTransform(scrollYProgress, (v) => {
    const [from, to] = wide.current ? [120, -50] : [24, -12];
    return v < 0.45 ? from * (1 - v / 0.45) : (to * (v - 0.45)) / 0.55;
  });
  const numY = useTransform(scrollYProgress, [0, 1], ["40%", "-40%"]);
  const clip = useTransform(
    scrollYProgress,
    [0.05, 0.4],
    [
      flip ? "inset(0 0 0 100% round 20px)" : "inset(0 100% 0 0 round 20px)",
      "inset(0 0% 0 0% round 20px)",
    ],
  );

  return (
    <article
      ref={ref}
      aria-labelledby={`p-${project.slug}`}
      className="relative grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-6 lg:py-24"
    >
      <motion.span
        aria-hidden
        style={{ y: numY }}
        className={cn(
          "pointer-events-none absolute top-0 text-[22vw] leading-none font-semibold tracking-[-0.06em] text-transparent select-none [-webkit-text-stroke:1px_rgb(241_239_247/0.06)] lg:text-[16vw]",
          flip ? "left-0" : "right-0",
        )}
      >
        {pad(index + 1)}
      </motion.span>

      <motion.div
        style={{ rotate: tilt, y }}
        className={cn(
          "relative lg:col-span-7",
          flip && "lg:order-2 lg:col-start-6",
        )}
      >
        <motion.button
          type="button"
          onClick={onOpen}
          data-cursor={t("projects.cursor")}
          style={{ clipPath: clip }}
          className="group relative block w-full rounded-[18px] bg-gradient-to-b from-white/15 to-white/[0.03] p-px text-left shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9)]"
        >
          <span className="sr-only">
            {t("projects.viewDetailsOf", { name: project.name })}
          </span>
          <span aria-hidden className="block aspect-[4/3] md:aspect-[16/10]">
            <ProjectMedia project={project} />
          </span>
          <span
            aria-hidden
            className="absolute right-4 bottom-4 z-10 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-fg px-3.5 py-2 text-xs font-medium text-bg opacity-0 transition-[opacity,translate] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            {t("projects.openDetails")}
            <IconArrowRight className="h-3 w-3" />
          </span>
        </motion.button>
      </motion.div>

      <div
        className={cn(
          "relative lg:col-span-4",
          flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9",
        )}
      >
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="text-sm tabular-nums">
              <span className="text-accent">{pad(index + 1)}</span>
              <span className="text-muted"> / {pad(total)}</span>
            </span>
            <span className="h-px flex-1 bg-line" aria-hidden />
            <span className="text-xs text-muted">
              {t(`content.categories.${project.category}`)} · {project.year}
            </span>
          </div>
          <h3
            id={`p-${project.slug}`}
            className="mt-8 text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.9] font-semibold tracking-[-0.055em]"
          >
            {project.name}
          </h3>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
            {project.kind}
            {project.status && (
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[0.6875rem] font-medium text-lilac">
                {t(`content.statuses.${project.status}`)}
              </span>
            )}
          </p>
          <p className="mt-6 leading-relaxed text-pretty text-soft">
            {project.summary}
          </p>
          <RepoMeta repo={project.repo} className="mt-4" />
          <div className="mt-6">
            <StackIcons stack={project.stack} />
          </div>
          <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            <DetailsButton onClick={onOpen} name={project.name} />
            <Links project={project} />
          </div>
        </Reveal>
      </div>
    </article>
  );
}

function Archive({
  items,
  onOpen,
}: {
  items: readonly Project[];
  onOpen: (slug: string) => void;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const sorted = useMemo(
    () => sortArchive(items, languageTags[locale]),
    [items, locale],
  );
  const shown = useMemo(
    () =>
      filter === "all" ? sorted : sorted.filter((p) => p.category === filter),
    [filter, sorted],
  );
  const [expanded, setExpanded] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const visible = expanded ? shown : shown.slice(0, ARCHIVE_LIMIT);
  const count = (id: Filter) =>
    id === "all" ? items.length : items.filter((p) => p.category === id).length;

  return (
    <div ref={top} className="relative mt-24 scroll-mt-24 md:mt-32">
      <div className="flex flex-col gap-6 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label-mono">{t("projects.archive")}</p>
          <h3 className="mt-3 text-[clamp(2rem,3.6vw,3.25rem)] font-medium tracking-[-0.045em]">
            {t("projects.allProjects")}{" "}
            <span className="text-muted tabular-nums">
              ({pad(items.length)})
            </span>
          </h3>
        </div>
        <LayoutGroup id="filters">
          <div
            role="group"
            aria-label={t("projects.filter")}
            className="flex gap-0.5 rounded-full border border-line bg-raised/60 p-1 sm:gap-1"
          >
            {filters.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  "relative flex-auto rounded-full px-1.5 py-2 text-xs whitespace-nowrap transition-colors min-[360px]:text-[0.8125rem] sm:flex-none sm:px-4 sm:text-sm",
                  filter === id ? "text-bg" : "text-muted hover:text-fg",
                )}
              >
                {filter === id && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden
                  />
                )}
                <span className="relative">
                  {t(`content.categories.${id}`)}{" "}
                  <span className="tabular-nums opacity-70">{count(id)}</span>
                </span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      <div
        aria-hidden
        className={cn(
          "hidden gap-x-6 border-y border-line py-3 text-xs text-muted md:grid md:px-4",
          COLS,
        )}
      >
        <span>{t("projects.columns.year")}</span>
        <span>{t("projects.columns.project")}</span>
        <span>{t("projects.columns.type")}</span>
        <span>{t("projects.columns.stack")}</span>
        <span>{t("projects.columns.status")}</span>
        <span />
      </div>

      <ul
        id="archive-list"
        className="relative border-t border-line md:border-t-0"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((p, i) => (
            <motion.li
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: 0.5,
                ease: EASE_OUT,
                delay: Math.max(0, i - (expanded ? ARCHIVE_LIMIT : 0)) * 0.03,
              }}
              className="border-b border-line"
            >
              <button
                type="button"
                onClick={() => onOpen(p.slug)}
                data-cursor={t("projects.cursor")}
                className={cn(
                  "group relative grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 text-left md:px-4 md:py-6",
                  COLS,
                )}
              >
                <span className="sr-only">
                  {t("projects.archiveRow", {
                    name: p.name,
                    kind: p.kind,
                    year: p.year,
                  })}
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-xl bg-raised opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden
                  className="relative hidden text-sm text-muted tabular-nums transition-colors group-hover:text-soft md:block"
                >
                  {p.year}
                </span>
                <span
                  aria-hidden
                  className="relative truncate text-[clamp(1.375rem,2.2vw,2rem)] font-medium tracking-[-0.035em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5"
                >
                  {p.name}
                </span>
                <span
                  aria-hidden
                  className="relative col-span-2 row-start-2 truncate text-sm text-muted md:col-span-1 md:row-start-auto"
                >
                  {p.kind}
                </span>
                <span
                  className="relative hidden items-center gap-2.5 text-muted md:flex"
                  aria-hidden
                >
                  {p.stack.slice(0, 4).map((st) => {
                    const Icon = stackIcon(st);
                    return Icon ? (
                      <Icon
                        key={st}
                        className="h-4 w-4 shrink-0 transition-colors duration-500 group-hover:text-soft"
                        title={st}
                      />
                    ) : null;
                  })}
                </span>
                <span aria-hidden className="relative hidden md:block">
                  {p.live ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-lilac">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {t("projects.live")}
                    </span>
                  ) : (
                    <span className="text-xs text-muted">
                      {t("projects.code")}
                    </span>
                  )}
                </span>
                <span
                  aria-hidden
                  className="relative col-start-2 row-start-1 grid h-9 w-9 place-items-center justify-self-end rounded-full border border-line text-muted transition-[background-color,color,border-color] duration-500 ease-out-expo group-hover:border-transparent group-hover:bg-fg group-hover:text-bg md:col-start-auto md:row-start-auto"
                >
                  <IconArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {shown.length > ARCHIVE_LIMIT && (
        <ShowMore
          open={expanded}
          onToggle={() => setExpanded((v) => !v)}
          hidden={shown.length - ARCHIVE_LIMIT}
          more={t("projects.showAll")}
          less={t("projects.showLess")}
          controls="archive-list"
          anchor={top}
          className="border-b border-line md:px-4"
        />
      )}
    </div>
  );
}

/** Featured cases, the filterable archive and the details sheet they open. */
export function Projects({ initialProject }: { initialProject?: ProjectSlug }) {
  const t = useTranslations("projects");
  const locale = useLocale();
  const { projects } = useContent();
  const featured = projects.filter((p) => p.featured);
  const openSlug = useOpenProject(initialProject);
  const found = openSlug ? projects.findIndex((p) => p.slug === openSlug) : -1;
  const [sheetUsed, setSheetUsed] = useState(found >= 0);
  if (found >= 0 && !sheetUsed) setSheetUsed(true);
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500));
    idle(() => void loadSheet());
  }, []);
  const open = (slug: string) => openProject(slug, locale);

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
      className="relative overflow-hidden py-28 md:py-40"
    >
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow section="projects" />
            <SplitHeading
              id="projects-title"
              text={t("title")}
              className="mt-8 max-w-[52rem] text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.98] font-medium tracking-[-0.045em]"
            />
          </div>
          <p className="max-w-sm leading-relaxed text-pretty text-muted md:col-span-4">
            {t("intro", { count: featured.length })}
          </p>
        </div>

        <div className="mt-10">
          {featured.map((p, i) => (
            <Featured
              key={p.slug}
              project={p}
              index={i}
              total={featured.length}
              onOpen={() => open(p.slug)}
            />
          ))}
        </div>

        <Archive items={projects} onOpen={open} />
      </div>
      {sheetUsed && (
        <ProjectSheet
          list={projects}
          index={found >= 0 ? found : null}
          onClose={() => closeProject(locale)}
          onNavigate={(i) => open(projects[i]!.slug)}
        />
      )}
    </section>
  );
}
