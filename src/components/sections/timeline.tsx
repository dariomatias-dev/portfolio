"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
} from "motion/react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { IconPin } from "@/components/icons";
import { Eyebrow, SplitHeading } from "@/components/motion-primitives";
import { Sparkle, Ticket } from "@/components/shapes";
import { getContent } from "@/content";
import { emphasis } from "@/lib/emphasis";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Reading line, as a fraction of the viewport height. */
const READ_AT = 0.45;
const DAY_MS = 864e5;

/** The course runs from February 2024 to December 2026, in six semesters. */
export const COURSE = {
  start: Date.UTC(2024, 1, 1),
  end: Date.UTC(2026, 11, 15),
  semesters: 6,
} as const;

/** Share of the course already done on a given day, from 0 to 1. */
export function courseProgress(now: number) {
  return Math.min(
    1,
    Math.max(0, (now - COURSE.start) / (COURSE.end - COURSE.start)),
  );
}

/** Index of the last milestone whose dot has crossed the reading line. */
export function activeIndex(centers: readonly number[], mark: number) {
  let index = 0;
  centers.forEach((c, i) => {
    if (c <= mark) index = i;
  });
  return index;
}

const subscribeNoop = () => () => {};
/** Day number on the client, null during SSR so the bar fills after hydration. */
const useToday = () =>
  useSyncExternalStore(
    subscribeNoop,
    () => Math.floor(Date.now() / DAY_MS),
    () => null,
  );

/** Formats `YYYY-MM` as a short month and year, such as "Mar 2024", in any language. */
function useFormatMonth() {
  const format = useFormatter();
  return (ym: string) => {
    const [y, m] = ym.split("-").map(Number);
    const date = new Date(Date.UTC(y!, m! - 1));
    const month = format
      .dateTime(date, { month: "short", timeZone: "UTC" })
      .replace(/\./g, "");
    return `${month.charAt(0).toUpperCase()}${month.slice(1)} ${y}`;
  };
}

function CourseProgress() {
  const t = useTranslations("journey");
  const today = useToday();
  const frac = today === null ? 0 : courseProgress(today * DAY_MS);
  const done = frac * COURSE.semesters;
  const current = Math.min(COURSE.semesters - 1, Math.floor(done));
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <div ref={ref} className="mt-12">
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-muted">{t("progress")}</span>
        <span className="text-2xl font-semibold tracking-[-0.03em] tabular-nums">
          {today === null ? "··" : Math.round(frac * 100)}
          <span className="text-sm text-muted">%</span>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-6 gap-1" aria-hidden>
        {Array.from({ length: COURSE.semesters }, (_, i) => {
          const fill = Math.min(1, Math.max(0, done - i));
          return (
            <span
              key={i}
              className="relative h-2 overflow-hidden rounded-full bg-line"
            >
              <motion.span
                data-fill={fill}
                className={cn(
                  "absolute inset-0 origin-left rounded-full bg-accent-gradient",
                  i === current && fill < 1 && "pulse-dot",
                )}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: inView ? fill : 0 }}
                transition={{
                  duration: 0.6,
                  ease: EASE_OUT,
                  delay: 0.2 + i * 0.08,
                }}
              />
            </span>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted">
        <span>2024</span>
        <span>
          {today === null
            ? ""
            : t("semester", { current: current + 1, total: COURSE.semesters })}
        </span>
        <span>2026</span>
      </div>
    </div>
  );
}

/** Year where each digit rolls on its own when it changes. */
function RollingYear({ year }: { year: string }) {
  return (
    <span className="inline-flex">
      <span className="sr-only">{year}</span>
      {year.split("").map((d, i) => (
        <span
          key={i}
          className="relative -mx-[0.1em] inline-block overflow-hidden px-[0.1em]"
          aria-hidden
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={d + i}
              className="inline-block"
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: i * 0.05 }}
            >
              {d}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}

function Experience() {
  const t = useTranslations("journey");
  const tContent = useTranslations("content");
  const { experience } = getContent(useLocale());
  const formatMonth = useFormatMonth();
  const period = (start: string, end: string | null) =>
    t("period", {
      start: formatMonth(start),
      end: end ? formatMonth(end) : t("present"),
    });
  const first = experience.phases[experience.phases.length - 1]!;
  return (
    <Ticket
      notchAt="auto"
      className="group h-full rounded-3xl bg-fg p-7 text-bg md:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-bg">
          <span
            className="pulse-dot h-1.5 w-1.5 rounded-full bg-bg"
            aria-hidden
          />
          {t("current")}
        </span>
        <span className="text-sm font-medium text-bg/70">
          {period(first.start, null)}
        </span>
      </div>
      <h3 className="mt-8 text-[clamp(2rem,3.6vw,3.25rem)] leading-[0.95] font-semibold tracking-[-0.05em]">
        {experience.role}
      </h3>
      <p className="mt-3 text-base font-medium text-bg/80">
        {experience.company}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-bg/70">
        <IconPin className="h-3.5 w-3.5" />
        {experience.place}
      </p>
      <ol
        className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm"
        aria-label={t("contracts")}
      >
        {experience.phases.map((ph) => (
          <li key={ph.id} className="flex items-baseline gap-2">
            <span className="font-semibold">
              {tContent(`contracts.${ph.id}`)}
            </span>{" "}
            <span className="text-bg/70">{period(ph.start, ph.end)}</span>
          </li>
        ))}
      </ol>
      <p
        data-notch
        className="mt-10 max-w-xl leading-relaxed text-pretty text-bg/80"
      >
        {experience.text}
      </p>
      <ul className="mt-6 flex flex-wrap gap-1.5">
        {experience.skills.map((sk) => (
          <li
            key={sk}
            className="rounded-full border border-bg/15 px-3 py-1 text-xs font-medium"
          >
            {sk}
          </li>
        ))}
      </ul>
    </Ticket>
  );
}

/** Current work and education, then the milestones read year by year. */
export function Timeline() {
  const t = useTranslations("journey");
  const { timeline } = getContent(useLocale());
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const line = useMotionValue(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const mark = window.innerHeight * READ_AT;
      const centers = [...list.querySelectorAll<HTMLElement>("[data-dot]")].map(
        (d) => {
          const b = d.getBoundingClientRect();
          return b.top + b.height / 2;
        },
      );
      const start = centers[0];
      const end = centers[centers.length - 1];
      if (start === undefined || end === undefined) return;
      line.set(
        Math.min(1, Math.max(0, (mark - start) / Math.max(1, end - start))),
      );
      setActive(activeIndex(centers, mark));
      list.style.setProperty(
        "--rail-end",
        `${Math.max(0, list.getBoundingClientRect().bottom - end)}px`,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [line]);

  return (
    <section
      id="journey"
      tabIndex={-1}
      aria-labelledby="journey-title"
      className="relative overflow-x-clip py-28 outline-none md:py-40"
    >
      <div className="container-page">
        <Eyebrow section="journey" />
        <SplitHeading
          id="journey-title"
          text={t("title")}
          className="mt-8 max-w-[56rem] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.045em]"
        />

        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-12">
          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 80, rotate: -5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <Experience />
          </motion.div>
          <motion.div
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-raised p-7 md:col-span-5 md:p-10"
            initial={{ opacity: 0, y: 80, rotate: 5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 15,
              delay: 0.1,
            }}
          >
            <Sparkle className="absolute -top-10 -right-10 h-40 w-40 text-accent/10" />
            <div>
              <span className="label-mono">{t("education")}</span>
              <h3 className="mt-8 text-[1.625rem] leading-tight font-semibold tracking-[-0.035em]">
                {t("degree")}
              </h3>
              <p className="mt-2 text-muted">{t("institution")}</p>
            </div>
            <CourseProgress />
          </motion.div>
        </div>

        <div className="mt-28 grid gap-10 md:mt-40 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(45vh-2.5rem)]">
              <h3 className="label-mono">{t("milestones")}</h3>
              <p
                aria-hidden
                className="mt-4 hidden text-[clamp(6rem,13vw,13rem)] leading-[0.8] font-semibold tracking-[-0.055em] text-accent lg:block"
              >
                <RollingYear year={timeline[active]!.year} />
              </p>
            </div>
          </div>
          <ol ref={listRef} className="relative lg:col-span-7">
            <span
              aria-hidden
              className="absolute top-[13px] left-[5px] w-px bg-line"
              style={{ bottom: "var(--rail-end, 0px)" }}
            />
            <motion.span
              aria-hidden
              style={{ scaleY: line, bottom: "var(--rail-end, 0px)" }}
              className="absolute top-[13px] left-[5px] w-px origin-top bg-accent-gradient"
            />
            {timeline.map((m, i) => (
              <motion.li
                key={m.year}
                data-state={
                  i === active ? "active" : i < active ? "done" : "next"
                }
                className="relative pb-20 pl-12 last:pb-0 md:pl-16"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
              >
                <span
                  aria-hidden
                  data-dot
                  className={cn(
                    "absolute top-2 left-0 grid h-[11px] w-[11px] place-items-center rounded-full border bg-bg transition-colors duration-500",
                    i <= active ? "border-accent" : "border-line-strong",
                  )}
                >
                  <span
                    className={cn(
                      "h-[5px] w-[5px] rounded-full transition-colors duration-500",
                      i <= active ? "bg-accent" : "bg-transparent",
                    )}
                  />
                </span>
                <h4
                  className={cn(
                    "text-[clamp(1.625rem,2.8vw,2.375rem)] leading-tight font-medium tracking-[-0.035em] transition-colors duration-500",
                    i === active ? "text-fg" : "text-muted",
                  )}
                >
                  <span className="mb-3 block label-mono text-accent lg:sr-only">
                    {m.year}
                  </span>{" "}
                  {m.title}
                </h4>
                <div className="mt-4 grid max-w-xl gap-3">
                  {m.text.map((para) => (
                    <p
                      key={para}
                      className="leading-relaxed text-pretty text-soft"
                    >
                      {emphasis(para).map((r, j) =>
                        r.strong ? (
                          <strong key={j} className="font-medium text-fg">
                            {r.text}
                          </strong>
                        ) : (
                          r.text
                        ),
                      )}
                    </p>
                  ))}
                </div>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {m.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
