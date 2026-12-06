"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { useContent } from "@/components/content-provider";
import { Eyebrow, Reveal, SplitHeading } from "@/components/motion-primitives";

import type { Content } from "@/content";
import { cyclePhases } from "@/content/about";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Phase = Content["cycle"][number];
type StepState = "done" | "current" | "next";

const N = cyclePhases.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Phase lit for a scroll position of the pinned track: each one takes an
 * equal slice, slightly compressed so the last phase lights before the end.
 */
export function activePhase(progress: number) {
  return Math.min(N - 1, Math.max(0, Math.floor(progress * N * 1.05)));
}

export function stepState(i: number, active: number): StepState {
  return i < active ? "done" : i === active ? "current" : "next";
}

function RailStep({
  label,
  i,
  progress,
  state,
}: {
  label: string;
  i: number;
  progress: MotionValue<number>;
  state: StepState;
}) {
  const scaleX = useTransform(progress, [i / N, (i + 1) / N], [0, 1], {
    clamp: true,
  });
  return (
    <div className="min-w-0">
      <span className="relative block h-[3px] overflow-hidden rounded-full bg-line">
        <motion.span
          style={{ scaleX }}
          className="absolute inset-0 origin-left rounded-full bg-accent-gradient"
        />
      </span>
      <span className="mt-3 flex items-center gap-2 text-xs">
        <span
          className={cn(
            "tabular-nums transition-colors duration-500",
            state === "next" ? "text-muted" : "text-accent",
          )}
        >
          {pad(i + 1)}
        </span>
        <span
          className={cn(
            "truncate transition-colors duration-500",
            state === "current"
              ? "text-fg"
              : state === "done"
                ? "text-soft"
                : "text-muted",
          )}
        >
          {label}
        </span>
      </span>
    </div>
  );
}

function Panel({
  phase,
  i,
  active,
}: {
  phase: Phase;
  i: number;
  active: boolean;
}) {
  const t = useTranslations("cycle");
  return (
    <article
      className="relative flex h-[min(68vh,40rem)] w-[min(34rem,40vw)] shrink-0 flex-col justify-between border-l border-line pr-10 pl-8"
      aria-label={t("step", { n: i + 1, verb: phase.verb })}
      data-active={active}
    >
      <div>
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "grid h-9 w-9 place-items-center rounded-full border text-xs font-semibold tabular-nums transition-colors duration-500",
              active
                ? "border-accent bg-accent text-bg"
                : "border-line-strong text-muted",
            )}
          >
            {pad(i + 1)}
          </span>
          <span className="label-mono">{phase.title}</span>
        </div>
        <h3 className="relative mt-10 text-[clamp(3.5rem,6.8vw,7rem)] leading-[0.9] font-semibold tracking-[-0.06em]">
          <span className="block text-transparent [-webkit-text-stroke:1px_var(--line-strong)]">
            {phase.verb}
          </span>
          <motion.span
            aria-hidden
            className="absolute inset-0 block text-fg"
            initial={false}
            animate={{
              clipPath: active
                ? "inset(-20% -5% -25% -5%)"
                : "inset(-20% 105% -25% -5%)",
            }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
          >
            {phase.verb}
          </motion.span>
        </h3>
        <p className="mt-8 max-w-sm leading-relaxed text-pretty text-soft">
          {phase.text}
        </p>
      </div>
      <ul className="space-y-3">
        {phase.proof.map((p) => (
          <li key={p.label} className="border-t border-line pt-3">
            <p className="text-sm font-medium">{p.label}</p>
            <p className="mt-0.5 text-sm text-muted">{p.detail}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Cycle() {
  const t = useTranslations("cycle");
  const { cycle } = useContent();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    mass: 0.4,
  });
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (el) setDistance(Math.max(0, el.scrollWidth - window.innerWidth + 64));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  const x = useTransform(smooth, (v) => -v * distance);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(activePhase(p));
  });

  return (
    <section
      id="cycle"
      tabIndex={-1}
      aria-labelledby="cycle-title"
      className="relative border-t border-line"
    >
      <div
        ref={ref}
        data-print-hide
        className="relative hidden h-[480vh] lg:block"
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 -left-[10vw] h-[60vmin] w-[60vmin] -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[120px]"
          />
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max items-stretch pl-[max(3.5rem,calc((100vw-88rem)/2+3.5rem))] will-change-transform"
          >
            <div className="flex w-[min(36rem,42vw)] shrink-0 flex-col justify-between pr-16">
              <div>
                <Eyebrow section="cycle" />
                <SplitHeading
                  id="cycle-title"
                  text={t("title")}
                  className="mt-8 text-[clamp(2.75rem,4.8vw,4.75rem)] leading-[0.96] font-medium tracking-[-0.05em]"
                />
              </div>
              <p className="max-w-sm leading-relaxed text-pretty text-muted">
                {t("intro")}
              </p>
            </div>
            {cycle.map((p, i) => (
              <Panel key={p.id} phase={p} i={i} active={i <= active} />
            ))}
          </motion.div>

          <div className="container-page mt-10" aria-hidden>
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}
            >
              {cycle.map((p, i) => (
                <RailStep
                  key={p.id}
                  label={p.verb}
                  i={i}
                  progress={bar}
                  state={stepState(i, active)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="py-24 lg:hidden print:block">
        <div className="container-page">
          <Eyebrow section="cycle" />
          <SplitHeading
            as="h2"
            text={t("title")}
            className="mt-8 text-[clamp(2.25rem,8vw,3.5rem)] leading-[0.98] font-medium tracking-[-0.045em]"
          />
          <p className="mt-5 max-w-sm text-pretty text-muted">
            {t("introMobile")}
          </p>
        </div>
        <ol
          tabIndex={0}
          aria-label={t("steps")}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overflow-y-hidden px-5 pb-4 md:scroll-px-10 md:px-10 print:grid print:grid-cols-2 print:overflow-visible"
        >
          {cycle.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={0.05 * i}
              className="w-[82vw] max-w-[24rem] shrink-0 snap-start rounded-2xl border border-line bg-raised p-6 print:w-auto print:max-w-none"
            >
              <span className="label-mono text-accent">{pad(i + 1)}</span>
              <h3 className="mt-6 text-[2.75rem] leading-none font-semibold tracking-[-0.05em]">
                {p.verb}
              </h3>
              <p className="mt-2 text-soft">{p.title}</p>
              <p className="mt-4 text-sm leading-relaxed text-pretty text-muted">
                {p.text}
              </p>
              <ul className="mt-6 space-y-2 border-t border-line pt-4">
                {p.proof.map((pr) => (
                  <li key={pr.label} className="text-sm">
                    <span className="font-medium">{pr.label}.</span>{" "}
                    <span className="text-muted">{pr.detail}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
