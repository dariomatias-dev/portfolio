"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { Fragment, useRef, useState } from "react";

import { IconArrowLeft, IconArrowRight } from "@/components/icons";
import { Sparkle } from "@/components/shapes";
import { getContent } from "@/content";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Reading time grows with length: about 260 ms a word, between 6 and 11 s. */
export const durationFor = (text: string) =>
  Math.min(11000, Math.max(6000, text.split(" ").length * 260 + 2500));
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Principles, one at a time. A single clock drives the loop: it only runs
 * while the section is on screen, pauses on hover or focus (and resumes
 * where it stopped), and each quote stays up long enough to be read.
 */
export function Quotes() {
  const t = useTranslations("quotes");
  const { quotes } = getContent(useLocale());
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-25% 0px -25% 0px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const progress = useMotionValue(0);
  const q = quotes[i]!;
  const total = durationFor(q.text);

  const go = (next: number, d = 1) => {
    setDir(d);
    setI((next + quotes.length) % quotes.length);
    progress.set(0);
  };

  useAnimationFrame((_, delta) => {
    if (!inView || held || stopped || reduce) return;
    const v = progress.get() + Math.min(delta, 64) / total;
    if (v >= 1) go(i + 1);
    else progress.set(v);
  });

  const words = q.text.split(" ");

  return (
    <section
      ref={ref}
      aria-roledescription={t("carousel")}
      aria-label={t("label")}
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1, -1);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(165_148_255/0.14),transparent_62%)]"
      />
      <div className="relative container-page">
        <div className="flex items-center justify-between gap-6">
          <h2 className="flex items-center gap-3 text-sm font-normal text-muted">
            <Sparkle className="h-3.5 w-3.5 text-accent" />
            {t("title")}
          </h2>
          <p
            aria-hidden
            className="flex shrink-0 items-baseline gap-1 text-sm whitespace-nowrap text-muted tabular-nums"
          >
            <span className="relative inline-flex h-5 overflow-hidden text-fg">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.span
                  key={i}
                  custom={dir}
                  initial={{ y: dir * 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: dir * -16, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                >
                  {pad(i + 1)}
                </motion.span>
              </AnimatePresence>
            </span>
            / {pad(quotes.length)}
          </p>
        </div>

        <figure className="relative mt-10 min-h-[17rem] md:mt-14 md:min-h-[15rem]">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              initial="enter"
              animate="center"
              exit="exit"
              variants={{
                enter: { opacity: 1 },
                center: { opacity: 1 },
                exit: (d: number) => ({
                  opacity: 0,
                  x: d * -24,
                  filter: "blur(6px)",
                  transition: { duration: 0.35, ease: EASE_OUT },
                }),
              }}
            >
              <blockquote aria-live={stopped ? "polite" : "off"}>
                <p className="relative max-w-[58rem] text-[clamp(1.875rem,4.2vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.04em] text-balance">
                  <span className="sr-only">{q.text}</span>
                  <span
                    aria-hidden
                    className="-mr-[0.12em] text-accent-gradient md:absolute md:top-0 md:left-0 md:mr-0 md:-translate-x-[0.5em]"
                  >
                    “
                  </span>
                  {words.map((w, k) => (
                    <motion.span
                      key={k}
                      aria-hidden
                      className="inline-block whitespace-pre"
                      initial={
                        reduce
                          ? false
                          : { opacity: 0, y: "0.35em", filter: "blur(6px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.55,
                        ease: EASE_OUT,
                        delay: Math.min(k * 0.03, 0.6),
                      }}
                    >
                      {w}
                      {k < words.length - 1 ? (
                        " "
                      ) : (
                        <span className="-ml-[0.1em] text-accent-gradient">
                          ”
                        </span>
                      )}
                    </motion.span>
                  ))}
                </p>
              </blockquote>
              <motion.figcaption
                className="mt-8 flex items-center gap-3"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.35 }}
              >
                <span
                  className="h-px w-10 bg-gradient-to-r from-accent to-transparent"
                  aria-hidden
                />
                <cite className="font-medium not-italic">{q.author}</cite>
              </motion.figcaption>
            </motion.div>
          </AnimatePresence>
        </figure>

        <div data-print-hide className="mt-10 flex items-center gap-4 md:gap-6">
          <div className="flex flex-1 gap-1">
            {quotes.map((qq, k) => {
              const bar = (
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-line-strong transition-[height] duration-300 group-hover/seg:h-1"
                >
                  {k < i && (
                    <span className="absolute inset-0 rounded-full bg-accent/45" />
                  )}
                  {k === i && (
                    <motion.span
                      style={{ scaleX: progress }}
                      className="absolute inset-0 origin-left rounded-full bg-accent-gradient"
                    />
                  )}
                </span>
              );
              return (
                <Fragment key={qq.author}>
                  <span aria-hidden className="relative h-6 flex-1 sm:hidden">
                    {bar}
                  </span>
                  <button
                    type="button"
                    onClick={() => go(k, k < i ? -1 : 1)}
                    aria-current={k === i ? "true" : undefined}
                    className="group/seg relative hidden h-6 flex-1 sm:block"
                  >
                    <span className="sr-only">
                      {t("slide", { n: k + 1, author: qq.author })}
                    </span>
                    {bar}
                  </button>
                </Fragment>
              );
            })}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStopped((v) => !v)}
              aria-pressed={stopped}
              className={cn(
                "grid h-11 w-11 place-items-center rounded-full border transition-colors",
                stopped
                  ? "border-accent text-accent"
                  : "border-line-strong hover:border-fg",
              )}
            >
              <span className="sr-only">
                {stopped ? t("resume") : t("pause")}
              </span>
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                <path
                  d={
                    stopped
                      ? "M4.5 2.8v10.4L13 8z"
                      : "M4.5 3h2.2v10H4.5zM9.3 3h2.2v10H9.3z"
                  }
                  fill="currentColor"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(i - 1, -1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-fg"
            >
              <span className="sr-only">{t("previous")}</span>
              <IconArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(i + 1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-fg"
            >
              <span className="sr-only">{t("next")}</span>
              <IconArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
