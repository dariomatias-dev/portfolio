"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { Sparkle } from "@/components/shapes";

/**
 * Two tilted bands crossing each other, like caution tape across a poster.
 * Horizontal travel is scroll-linked (opposite directions) and each band
 * straightens slightly as it passes through the viewport. Decorative.
 */
export function Tape({ words }: { words: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const xA = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const xB = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const rotA = useTransform(scrollYProgress, [0, 1], [-6, -2.5]);
  const rotB = useTransform(scrollYProgress, [0, 1], [3, 5.5]);

  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="px-6 md:px-9">{w}</span>
          <Sparkle className="h-[0.45em] w-[0.45em]" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={ref}
      aria-hidden
      data-print-hide
      className="relative h-[9rem] overflow-hidden md:h-[15rem]"
    >
      <motion.div
        style={{ rotate: rotB }}
        className="absolute top-1/2 left-[-10%] w-[120%] -translate-y-1/2 border-y border-line-strong bg-raised py-2.5 md:py-3.5"
      >
        <motion.div
          style={{ x: xB }}
          className="flex text-[0.75rem] tracking-[0.12em] whitespace-nowrap text-muted uppercase md:text-sm"
        >
          {[0, 1, 2].map((i) => row(`b${i}`))}
        </motion.div>
      </motion.div>
      <motion.div
        style={{ rotate: rotA }}
        className="absolute top-1/2 left-[-10%] w-[120%] -translate-y-1/2 bg-accent py-2 text-bg md:py-3"
      >
        <motion.div
          style={{ x: xA }}
          className="flex text-[1.5rem] font-semibold tracking-[-0.03em] whitespace-nowrap md:text-[2.75rem]"
        >
          {[0, 1, 2].map((i) => row(`a${i}`))}
        </motion.div>
      </motion.div>
    </div>
  );
}
