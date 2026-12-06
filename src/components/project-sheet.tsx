"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconClose,
  IconCopy,
  IconGitHub,
} from "@/components/icons";
import { useFormatDate, useRepoStat } from "@/components/live-data";
import { ProjectGallery } from "@/components/project-gallery";
import type { CaseStudy, Project } from "@/content";
import { stackIcon } from "@/content/technologies";
import { lenisRef } from "@/lib/lenis";
import { EASE_OUT } from "@/lib/motion";
import { projectPath } from "@/lib/project-url";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

const EASE = [0.76, 0, 0.24, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

const PHONE = "(max-width: 767px)";
/** Phone-sized viewport. False on the server and during hydration, so the
 *  server HTML (a deep link opens the sheet) always matches. */
function usePhone() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(PHONE);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
}

/**
 * Side sheet with a project's full details (a bottom-up sheet on phones).
 * Keyboard: Esc closes, ←/→ step through projects, Tab is trapped inside.
 * Focus returns to the opener.
 */
export function ProjectSheet({
  list,
  index,
  onClose,
  onNavigate,
}: {
  list: readonly Project[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  return (
    <AnimatePresence>
      {index !== null && (
        <Sheet
          list={list}
          index={index}
          onClose={onClose}
          onNavigate={onNavigate}
        />
      )}
    </AnimatePresence>
  );
}

/** Editorial row: numbered heading with its content right below. */
function Row({
  label,
  n,
  children,
}: {
  label: string;
  n: number;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line px-5 py-8 md:px-10 md:py-10">
      <h3 className="flex items-baseline gap-2 text-sm text-muted">
        <span className="text-accent tabular-nums">{pad(n)}</span>
        {label}
      </h3>
      <div className="mt-4 max-w-[44rem] min-w-0">{children}</div>
    </section>
  );
}

function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 leading-relaxed text-pretty text-soft"
        >
          <span
            className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
            aria-hidden
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * Case study for featured work: the problem, the calls made, how it is
 * built, what was hard and what came out of it. Numbered after the rows
 * above it, from `start`.
 */
function CaseStudyRows({ study, start }: { study: CaseStudy; start: number }) {
  const t = useTranslations("projectSheet.caseStudy");
  return (
    <div className="border-t border-line bg-raised/40">
      <div className="px-5 pt-10 md:px-10 md:pt-12">
        <p className="label-mono text-accent">{t("label")}</p>
        <p className="mt-2 max-w-[36rem] text-sm leading-relaxed text-pretty text-muted">
          {t("intro")}
        </p>
      </div>
      <div className="mt-8">
        <Row n={start + 1} label={t("problem")}>
          <p className="leading-relaxed text-pretty text-soft">
            {study.problem}
          </p>
        </Row>
        <Row n={start + 2} label={t("decisions")}>
          <Points items={study.decisions} />
        </Row>
        <Row n={start + 3} label={t("architecture")}>
          <p className="leading-relaxed text-pretty text-soft">
            {study.architecture}
          </p>
        </Row>
        <Row n={start + 4} label={t("challenges")}>
          <Points items={study.challenges} />
        </Row>
        <Row n={start + 5} label={t("result")}>
          <Points items={study.result} />
        </Row>
      </div>
    </div>
  );
}

/** Copies the project's shareable URL (it has its own title and preview image). */
function CopyLink({ slug }: { slug: string }) {
  const t = useTranslations("projectSheet");
  const locale = useLocale();
  const { copied, copy } = useCopy(1800);
  return (
    <button
      type="button"
      onClick={() =>
        copy(new URL(projectPath(slug, locale), window.location.origin).href)
      }
      className="mr-1 hidden h-10 items-center gap-2 rounded-full border border-line px-3.5 text-sm transition-colors hover:border-fg sm:inline-flex"
    >
      <IconCopy className="h-4 w-4" done={copied} />
      <span aria-live="polite">{t(copied ? "linkCopied" : "copyLink")}</span>
    </button>
  );
}

function Sheet({
  list,
  index,
  onClose,
  onNavigate,
}: {
  list: readonly Project[];
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const t = useTranslations("projectSheet");
  const tAll = useTranslations();
  const formatDate = useFormatDate();
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const project = list[index]!;
  const prevIndex = (index - 1 + list.length) % list.length;
  const nextIndex = (index + 1) % list.length;
  const prev = list[prevIndex]!;
  const next = list[nextIndex]!;

  const { scrollYProgress, scrollY } = useScroll({ container: scrollRef });
  const read = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [compact, setCompact] = useState(false);
  /** Phones get a bottom sheet that rises; larger screens a side panel. */
  const phone = usePhone();
  useMotionValueEvent(scrollY, "change", (v) => setCompact(v > 380));

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    lenisRef.stop();
    const timer = setTimeout(
      () =>
        panelRef.current
          ?.querySelector<HTMLElement>("[data-autofocus]")
          ?.focus(),
      50,
    );
    return () => {
      clearTimeout(timer);
      document.documentElement.style.overflow = "";
      lenisRef.start();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as Node;
      if (
        target !== document.body &&
        panelRef.current &&
        !panelRef.current.contains(target)
      )
        return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && !e.defaultPrevented) onNavigate(nextIndex);
      if (e.key === "ArrowLeft" && !e.defaultPrevented) onNavigate(prevIndex);
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), [tabindex='0']",
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextIndex, prevIndex, onClose, onNavigate]);

  const repo = useRepoStat(project.repo);
  const facts = [
    { k: t("facts.year"), v: project.year },
    {
      k: t("facts.status"),
      v: project.status
        ? tAll(`content.statuses.${project.status}`)
        : project.live
          ? tAll("projects.live")
          : t("openSource"),
    },
    ...(repo
      ? [
          { k: t("facts.stars"), v: String(repo.stars) },
          { k: t("facts.lastCommit"), v: formatDate(repo.pushedAt) },
        ]
      : [
          {
            k: t("facts.area"),
            v: tAll(`content.categories.${project.category}`),
          },
          { k: t("facts.technology"), v: project.stack[0] ?? "" },
        ]),
  ];

  const hasFeatures = Boolean(project.features?.length);
  const rowsBeforeStudy = hasFeatures ? 3 : 2;

  return (
    <div className="fixed inset-0 z-[80]">
      <motion.button
        type="button"
        aria-label={t("closeDetails")}
        tabIndex={-1}
        className="absolute inset-0 h-full w-full cursor-default bg-sunken/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        data-lenis-prevent
        className="absolute inset-0 flex flex-col overflow-hidden bg-bg md:inset-y-3 md:right-3 md:left-auto md:w-[min(54rem,calc(100vw-1.5rem))] md:rounded-[1.75rem] md:border md:border-line-strong md:shadow-[0_0_120px_-20px_rgb(0_0_0/0.9)]"
        initial={
          phone
            ? { x: "100%" }
            : { clipPath: "inset(0 0 0 100% round 28px)", x: 60 }
        }
        animate={{
          clipPath: phone
            ? "inset(0 0 0 0% round 0px)"
            : "inset(0 0 0 0% round 28px)",
          x: 0,
        }}
        exit={
          phone
            ? { x: "100%", transition: { duration: 0.4, ease: EASE } }
            : {
                clipPath: "inset(0 0 0 100% round 28px)",
                x: 60,
                transition: { duration: 0.45, ease: EASE },
              }
        }
        transition={{ duration: phone ? 0.6 : 0.65, ease: EASE }}
      >
        <div className="relative z-10 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-bg/85 px-3 backdrop-blur-xl md:h-16 md:gap-4 md:px-6">
          <div className="relative flex min-w-0 flex-1 items-center gap-3 pl-1 md:pl-0">
            <span className="text-sm tabular-nums">
              <span className="text-fg">{pad(index + 1)}</span>
              <span className="text-muted"> / {pad(list.length)}</span>
            </span>
            <span className="h-4 w-px bg-line-strong" aria-hidden />
            <span className="relative h-5 min-w-0 flex-1 overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={compact ? `t-${project.slug}` : "label"}
                  className="block truncate text-sm leading-5"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                >
                  {compact ? (
                    <span className="font-medium">{project.name}</span>
                  ) : (
                    <span className="text-muted">
                      {tAll("sections.projects.label")}
                    </span>
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1 md:gap-1.5">
            <CopyLink slug={project.slug} />
            <button
              type="button"
              onClick={() => onNavigate(prevIndex)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-fg md:h-10 md:w-10"
              aria-label={t("previous", { name: prev.name })}
            >
              <IconArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextIndex)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-fg md:h-10 md:w-10"
              aria-label={t("next", { name: next.name })}
            >
              <IconArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              aria-label={t("close")}
              className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-fg text-bg transition-transform duration-500 ease-out-expo hover:rotate-90 md:ml-1.5 md:h-10 md:w-10"
            >
              <IconClose className="h-4 w-4" />
            </button>
          </div>
          <motion.span
            style={{ scaleX: read }}
            className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-accent-gradient"
            aria-hidden
          />
        </div>

        <div
          ref={scrollRef}
          className="relative flex-1 overflow-y-auto overscroll-contain"
          data-lenis-prevent
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <header className="px-5 pt-8 pb-8 md:px-10 md:pt-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-bg uppercase">
                    {tAll(`content.categories.${project.category}`)}
                  </span>
                  <span className="text-sm text-muted">{project.kind}</span>
                </div>
                <h2
                  id="sheet-title"
                  className="mt-5 overflow-hidden pb-[0.1em] text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.9] font-semibold tracking-[-0.06em]"
                >
                  <motion.span
                    className="block"
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
                  >
                    {project.name}
                  </motion.span>
                </h2>
              </header>

              <motion.div
                className="px-3 md:px-6"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
              >
                <ProjectGallery project={project} />
              </motion.div>

              <dl className="mt-8 grid grid-cols-2 border-t border-line sm:grid-cols-4">
                {facts.map((f, i) => (
                  <div
                    key={f.k}
                    className={cn(
                      "px-5 py-5 md:px-10",
                      i % 2 === 1 && "border-l border-line",
                      i > 1 && "border-t border-line sm:border-t-0",
                      i === 2 && "sm:border-l",
                    )}
                  >
                    <dt className="text-xs text-muted">{f.k}</dt>
                    <dd className="mt-1.5 font-medium">{f.v}</dd>
                  </div>
                ))}
              </dl>

              <Row n={1} label={t("overview")}>
                <p className="text-[1.1875rem] leading-relaxed text-pretty">
                  {project.summary}
                </p>
                {project.highlight && (
                  <p className="mt-4 leading-relaxed text-pretty text-soft">
                    {project.highlight}
                  </p>
                )}
              </Row>

              {hasFeatures && (
                <Row n={2} label={t("features")}>
                  <Points items={project.features ?? []} />
                </Row>
              )}

              <Row n={rowsBeforeStudy} label={t("technologies")}>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {project.stack.map((s) => {
                    const Icon = stackIcon(s);
                    return (
                      <li
                        key={s}
                        className="flex items-center gap-2.5 rounded-xl border border-line bg-raised px-3 py-2.5 text-sm"
                      >
                        {Icon ? (
                          <Icon
                            className="h-4 w-4 shrink-0 text-muted"
                            aria-hidden
                          />
                        ) : (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                            aria-hidden
                          />
                        )}
                        {s}
                      </li>
                    );
                  })}
                </ul>
              </Row>

              {project.caseStudy && (
                <CaseStudyRows
                  study={project.caseStudy}
                  start={rowsBeforeStudy}
                />
              )}

              <button
                type="button"
                onClick={() => onNavigate(nextIndex)}
                className="group relative block w-full overflow-hidden border-t border-line px-5 py-10 text-left md:px-10 md:py-12"
              >
                <span
                  className="absolute inset-0 origin-bottom scale-y-0 bg-raised transition-transform duration-700 ease-out-expo group-hover:scale-y-100"
                  aria-hidden
                />
                <span className="relative flex items-end justify-between gap-6">
                  <span className="min-w-0">
                    <span className="text-sm text-muted">{t("nextLabel")}</span>{" "}
                    <span className="mt-2 block truncate text-[clamp(2.25rem,5vw,3.5rem)] leading-[1] font-semibold tracking-[-0.055em] text-muted transition-colors duration-500 group-hover:text-fg">
                      {next.name}
                    </span>
                  </span>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                    <IconArrowRight className="h-5 w-5" />
                  </span>
                </span>
              </button>
            </motion.article>
          </AnimatePresence>
        </div>

        {(project.live || project.repo) && (
          <div className="flex shrink-0 items-center gap-2 border-t border-line bg-bg/90 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:px-6">
            {project.live && (
              <a
                href={project.live.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex h-11 min-w-0 flex-1 items-center justify-between gap-2 overflow-hidden rounded-full bg-fg px-5 text-sm font-medium whitespace-nowrap text-bg transition-colors duration-500 ease-out-expo hover:bg-accent focus-visible:bg-accent md:flex-none"
              >
                <span className="relative truncate">
                  {tAll(`content.liveLinks.${project.live.kind}`)}
                </span>
                <IconArrowUpRight className="relative h-4 w-4 shrink-0" />{" "}
                <span className="sr-only">{tAll("common.opensInNewTab")}</span>
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm whitespace-nowrap transition-colors hover:border-fg md:flex-none"
              >
                <IconGitHub className="h-4 w-4 shrink-0" />
                {t("repository")}{" "}
                <span className="sr-only">{tAll("common.opensInNewTab")}</span>
              </a>
            )}
            <span className="ml-auto hidden text-xs text-muted md:block">
              {t("keys")}
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
