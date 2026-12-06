"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import { useContent } from "@/components/content-provider";
import { IconArrowUpRight, IconClose, IconSearch } from "@/components/icons";
import { Eyebrow, SplitHeading } from "@/components/motion-primitives";
import { ShowMore } from "@/components/show-more";
import type { Project, TechLayer, Technology } from "@/content";
import type { Locale } from "@/i18n/locales";
import { lenisRef } from "@/lib/lenis";
import { EASE_OUT } from "@/lib/motion";
import { openProject } from "@/lib/project-url";
import { cn } from "@/lib/utils";

/** Tiles shown before "View all": four full rows at 3 columns, three at 4. */
export const TECH_LIMIT = 12;

/** Room left above the details when the page glides to them: the fixed header. */
const DETAIL_OFFSET = 96;
const layerOrder: readonly TechLayer[] = [
  "interface",
  "mobile",
  "services",
  "data",
  "infra",
];
const filters = ["all", ...layerOrder] as const;
type Filter = (typeof filters)[number];

/** Projects whose stack names a technology or one of its aliases. */
export function projectsUsing(tech: Technology, projects: readonly Project[]) {
  const names = [tech.name, ...(tech.aliases ?? [])].map((n) =>
    n.toLowerCase(),
  );
  return projects.filter((p) =>
    p.stack.some((s) => names.includes(s.toLowerCase())),
  );
}

/** Technologies of a layer whose name contains the query. */
export function filterTechnologies(
  technologies: readonly Technology[],
  filter: Filter,
  query: string,
  locale: Locale,
) {
  const q = query.trim().toLocaleLowerCase(locale);
  return technologies.filter(
    (t) =>
      (filter === "all" || t.layer === filter) &&
      t.name.toLocaleLowerCase(locale).includes(q),
  );
}

/** Mini isometric stack: the selected technology's layer lifts and glows. */
function LayerStack({ layer }: { layer: TechLayer }) {
  const t = useTranslations("content.techLayers");
  const cx = 70;
  return (
    <svg viewBox="0 0 220 200" className="h-full w-full" aria-hidden>
      {[...layerOrder].reverse().map((id) => {
        const i = layerOrder.indexOf(id);
        const on = id === layer;
        const cy = 40 + i * 30;
        const top = `M${cx} ${cy - 24} L${cx + 50} ${cy} L${cx} ${cy + 24} L${cx - 50} ${cy} Z`;
        return (
          <motion.g
            key={id}
            data-on={on}
            animate={{ y: on ? -10 : 0, opacity: on ? 1 : 0.45 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
          >
            <path
              d={`M${cx - 50} ${cy} L${cx} ${cy + 24} L${cx} ${cy + 29} L${cx - 50} ${cy + 5} Z`}
              fill={on ? "var(--accent-deep)" : "#15151b"}
            />
            <path
              d={`M${cx + 50} ${cy} L${cx} ${cy + 24} L${cx} ${cy + 29} L${cx + 50} ${cy + 5} Z`}
              fill={
                on
                  ? "color-mix(in srgb, var(--accent-deep) 70%, black)"
                  : "#101015"
              }
            />
            <path
              d={top}
              fill={
                on
                  ? "color-mix(in srgb, var(--accent) 22%, transparent)"
                  : "#0e0e12"
              }
              stroke={on ? "var(--accent)" : "rgb(241 239 247 / 0.2)"}
            />
            <line
              x1={cx + 50}
              y1={cy}
              x2={cx + 72}
              y2={cy}
              stroke={on ? "var(--accent)" : "rgb(241 239 247 / 0.15)"}
            />
            <text
              x={cx + 78}
              y={cy + 4}
              fontSize="13"
              fontWeight={on ? 600 : 500}
              fill={on ? "#f1eff7" : "#8b889b"}
            >
              {t(id)}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

function Detail({
  tech,
  used,
}: {
  tech: Technology;
  used: readonly Project[];
}) {
  const t = useTranslations("stack");
  const tAll = useTranslations();
  const locale = useLocale();
  const Icon = tech.icon;
  const years = Math.max(0, new Date().getFullYear() - Number(tech.since));
  return (
    <motion.div
      key={tech.id}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className="relative"
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 text-accent/[0.07]"
        initial={{ rotate: -25, scale: 0.7 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ duration: 1, ease: EASE_OUT }}
      >
        <Icon className="h-72 w-72" />
      </motion.span>
      <div className="relative flex items-start justify-between gap-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <motion.span
              aria-hidden
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-fg text-bg shadow-[0_18px_40px_-18px_var(--accent)]"
              initial={{ scale: 0.6, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
            >
              <Icon className="h-7 w-7" />
            </motion.span>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent first-letter:uppercase">
              {t("layer", {
                layer: tAll(
                  `content.techLayers.${tech.layer}`,
                ).toLocaleLowerCase(locale),
              })}
            </span>
          </div>
          <h3 className="mt-6 text-[clamp(2.5rem,4.5vw,4rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
            {tech.name}
          </h3>
        </div>
        <div className="-mt-2 -mr-4 hidden h-36 w-44 shrink-0 sm:block">
          <LayerStack layer={tech.layer} />
        </div>
      </div>

      <p className="relative mt-8 max-w-xl text-lg leading-relaxed text-pretty text-soft">
        {tech.about}
      </p>

      <div className="relative mt-8 overflow-hidden rounded-2xl border border-line bg-bg/60">
        <dl className="grid grid-cols-2 divide-x divide-line">
          <div className="px-5 py-4">
            <dt className="label-mono">{t("since")}</dt>
            <dd className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] tabular-nums">
              {tech.since}
              <span className="block text-sm font-normal tracking-normal text-muted sm:ml-2 sm:inline">
                {t("years", { years })}
              </span>
            </dd>
          </div>
          <div className="px-5 py-4">
            <dt className="label-mono">{t("inProjects")}</dt>
            <dd className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] tabular-nums">
              {used.length > 0 ? (
                String(used.length).padStart(2, "0")
              ) : (
                <span className="text-base font-normal tracking-normal text-muted">
                  {t("studies")}
                </span>
              )}
            </dd>
          </div>
        </dl>
        {tech.usage && (
          <div className="flex gap-3 border-t border-line px-5 py-4">
            <span
              className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
              aria-hidden
            />
            <p className="leading-relaxed text-pretty">{tech.usage}</p>
          </div>
        )}
      </div>

      {used.length > 0 && (
        <div className="relative mt-8">
          <p className="label-mono">{t("appearsIn")}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {used.map((p, i) => (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05, ease: EASE_OUT }}
              >
                <button
                  type="button"
                  onClick={() => openProject(p.slug, locale)}
                  className="group inline-flex items-center gap-2 rounded-full border border-line py-1.5 pr-2.5 pl-3 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  {p.name}
                  <IconArrowUpRight className="h-3 w-3 text-muted transition-[color,transform,translate,scale] duration-300 group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-accent" />
                </button>
              </motion.li>
            ))}
          </ul>
        </div>
      )}

      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <ul className="flex flex-wrap gap-1.5">
          {tech.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-line px-2.5 py-1 text-xs text-soft"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          <a
            href={tech.site}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-2 text-xs font-medium whitespace-nowrap text-bg"
          >
            {t("site")} <IconArrowUpRight className="h-3 w-3" />{" "}
            <span className="sr-only">{tAll("common.opensInNewTab")}</span>
          </a>
          <a
            href={tech.docs}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2 text-xs whitespace-nowrap transition-colors hover:border-fg"
          >
            {t("docs")} <IconArrowUpRight className="h-3 w-3" />{" "}
            <span className="sr-only">{tAll("common.opensInNewTab")}</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/** Technology explorer: search, filter by layer, and the details of one. */
export function Stack() {
  const t = useTranslations("stack");
  const tLayers = useTranslations("content.techLayers");
  const locale = useLocale();
  const { technologies, projects } = useContent();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(technologies[0]!.id);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        e.key !== "/" ||
        target.closest?.("input, textarea, [contenteditable]")
      )
        return;
      const section = document.getElementById("stack")?.getBoundingClientRect();
      if (!section || section.bottom < 0 || section.top > window.innerHeight)
        return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const shown = useMemo(
    () => filterTechnologies(technologies, filter, query, locale),
    [technologies, filter, query, locale],
  );
  const tech = technologies.find((x) => x.id === selected) ?? technologies[0]!;
  const used = useMemo(() => projectsUsing(tech, projects), [tech, projects]);
  const [expanded, setExpanded] = useState(false);
  const browsing = filter === "all" && !query.trim();
  const visible = browsing && !expanded ? shown.slice(0, TECH_LIMIT) : shown;
  const gridTop = useRef<HTMLUListElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  /**
   * Picks a technology. Below the large breakpoint the details sit under the
   * grid, out of sight, so the page glides down to them.
   */
  const pick = (id: string) => {
    setSelected(id);
    const detail = detailRef.current;
    if (!detail || window.matchMedia("(min-width: 64rem)").matches) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    lenisRef.glide(
      detail.getBoundingClientRect().top + window.scrollY - DETAIL_OFFSET,
      reduce,
    );
  };

  return (
    <section
      id="stack"
      tabIndex={-1}
      aria-labelledby="stack-title"
      className="relative border-t border-line py-28 md:py-40"
    >
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow section="stack" />
            <SplitHeading
              id="stack-title"
              text={t("title")}
              className="mt-8 max-w-[50rem] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.045em]"
            />
          </div>
          <p className="max-w-sm leading-relaxed text-pretty text-muted md:col-span-4">
            {t("intro", { count: technologies.length })}
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="group relative rounded-2xl bg-line p-px transition-colors focus-within:bg-gradient-to-r focus-within:from-accent focus-within:via-lilac/70 focus-within:to-accent-deep">
              <div className="relative flex items-center gap-3 rounded-[15px] bg-raised px-4">
                <span
                  aria-hidden
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-bg text-muted transition-colors group-focus-within:bg-accent group-focus-within:text-bg"
                >
                  <IconSearch className="h-4 w-4" />
                </span>
                <label htmlFor="tech-search" className="sr-only">
                  {t("search")}
                </label>
                <input
                  ref={searchRef}
                  id="tech-search"
                  data-own-focus
                  type="search"
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  aria-keyshortcuts="/"
                  aria-controls="tech-grid"
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setQuery("");
                    if (e.key === "Enter" && shown[0]) pick(shown[0].id);
                  }}
                  placeholder={t("placeholder")}
                  className="h-14 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
                />
                <AnimatePresence mode="popLayout" initial={false}>
                  {query ? (
                    <motion.button
                      key="clear"
                      type="button"
                      onClick={() => {
                        setQuery("");
                        searchRef.current?.focus();
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex shrink-0 items-center gap-2 rounded-lg px-2 py-1 text-xs text-muted transition-colors hover:text-fg"
                    >
                      <span className="tabular-nums">
                        {t("matches", {
                          shown: shown.length,
                          total: technologies.length,
                        })}
                      </span>
                      <IconClose className="h-3.5 w-3.5" />
                      <span className="sr-only">{t("clear")}</span>
                    </motion.button>
                  ) : (
                    <motion.kbd
                      key="kbd"
                      aria-hidden
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hidden shrink-0 rounded-md border border-line-strong px-2 py-0.5 font-sans text-xs text-muted md:block"
                      title={t("shortcut")}
                    >
                      /
                    </motion.kbd>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <LayoutGroup id="tech-filter">
              <div
                role="group"
                aria-label={t("filter")}
                className="mt-4 flex flex-wrap gap-1.5"
              >
                {filters.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={filter === id}
                    onClick={() => setFilter(id)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                      filter === id ? "text-bg" : "text-muted hover:text-fg",
                    )}
                  >
                    {filter === id && (
                      <motion.span
                        layoutId="tech-pill"
                        className="absolute inset-0 rounded-full bg-fg"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        aria-hidden
                      />
                    )}
                    <span className="relative">{tLayers(id)}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>

            <LayoutGroup id="tech-grid">
              <motion.ul
                ref={gridTop}
                id="tech-grid"
                layout
                className="mt-6 grid scroll-mt-24 grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {visible.map((x) => {
                    const Icon = x.icon;
                    const on = x.id === selected;
                    return (
                      <motion.li
                        layout
                        key={x.id}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                      >
                        <button
                          type="button"
                          aria-pressed={on}
                          aria-controls="tech-detail"
                          onClick={() => pick(x.id)}
                          className={cn(
                            "group relative flex aspect-square w-full flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl border transition-colors duration-300",
                            on
                              ? "border-accent text-fg"
                              : "border-line text-muted hover:border-line-strong hover:text-fg",
                          )}
                        >
                          {on && (
                            <motion.span
                              layoutId="tech-active"
                              className="absolute inset-0 bg-accent/[0.12]"
                              transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 30,
                              }}
                              aria-hidden
                            />
                          )}
                          {on && (
                            <span
                              className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]"
                              aria-hidden
                            />
                          )}
                          <Icon
                            className={cn(
                              "relative h-7 w-7 transition-[color,transform,translate,scale] duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:scale-110",
                              on && "text-accent",
                            )}
                            aria-hidden
                          />
                          <span className="relative px-1 text-center text-[0.75rem] leading-tight">
                            {x.name}
                          </span>
                        </button>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </motion.ul>
            </LayoutGroup>
            {browsing && shown.length > TECH_LIMIT && (
              <ShowMore
                open={expanded}
                onToggle={() => setExpanded((v) => !v)}
                hidden={shown.length - TECH_LIMIT}
                more={t("showAll")}
                less={t("showLess")}
                controls="tech-grid"
                anchor={gridTop}
                className="mt-2 border-b border-line"
              />
            )}
            {shown.length === 0 && (
              <p role="status" className="mt-6 text-sm text-muted">
                {t("empty", { query })}
              </p>
            )}
          </div>

          <div className="lg:col-span-7">
            <div
              ref={detailRef}
              id="tech-detail"
              className="relative overflow-hidden rounded-3xl border border-line bg-raised p-7 md:p-10 lg:sticky lg:top-28"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <Detail key={tech.id} tech={tech} used={used} />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
