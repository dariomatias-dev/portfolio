"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useTranslations } from "next-intl";

const TICKS = 41;

/** Ruler in the right margin; the readout is written by motion, no re-renders. */
function ScrollRuler() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const pct = useTransform(scrollYProgress, (v) =>
    String(Math.round(v * 100)).padStart(3, "0"),
  );

  return (
    <div className="absolute top-1/2 right-[14px] hidden h-[44vh] -translate-y-1/2 lg:block">
      <div className="relative flex h-full flex-col justify-between">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={i}
            className={`block h-px bg-line-strong ${i % 10 === 0 ? "w-3" : i % 5 === 0 ? "w-2" : "w-1"}`}
          />
        ))}
        <motion.span
          style={{ top: y }}
          className="absolute right-0 flex -translate-y-1/2 items-center gap-1.5"
        >
          <motion.span className="text-[0.5625rem] tracking-[0.08em] text-muted tabular-nums">
            {pct}
          </motion.span>
          <span className="block h-px w-4 bg-accent" />
        </motion.span>
      </div>
    </div>
  );
}

/**
 * Page-wide backdrop, fixed behind every section. Drafting-table details
 * that frame the content without competing with it: corner brackets, a
 * vertical caption, a scroll ruler and the coordinates of Areial, PB.
 * Pure decoration: aria-hidden, no pointer events, hidden in print.
 */
export function Backdrop() {
  const t = useTranslations("backdrop");

  return (
    <div
      aria-hidden
      data-print-hide
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      <div className="absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(70%_60%_at_50%_-10%,rgb(165_148_255/0.06),transparent_70%)]" />
      {[
        "left-4 top-4 border-l border-t",
        "right-4 top-4 border-r border-t",
        "bottom-4 left-4 border-b border-l",
        "bottom-4 right-4 border-b border-r",
      ].map((c) => (
        <span
          key={c}
          className={`absolute hidden h-3.5 w-3.5 border-line-strong lg:block ${c}`}
        />
      ))}
      <div className="absolute top-1/2 left-[14px] hidden -translate-y-1/2 lg:block">
        <p className="rotate-180 text-[0.5625rem] tracking-[0.32em] text-faint uppercase [writing-mode:vertical-rl]">
          {t("caption")}
        </p>
      </div>
      <ScrollRuler />
      <p className="absolute bottom-12 left-[14px] hidden rotate-180 text-[0.5625rem] tracking-[0.28em] text-faint uppercase [writing-mode:vertical-rl] lg:block">
        {t("coordinates")}
      </p>
    </div>
  );
}
