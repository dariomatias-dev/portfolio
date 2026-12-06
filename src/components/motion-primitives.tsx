"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";

import { sectionIds, type SectionId } from "@/content/navigation";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Fades and lifts its child into view once. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
    >
      {children}
    </Comp>
  );
}

/**
 * Splits a heading into words that rise from a mask. Screen readers get the
 * text once, as a single string.
 */
export function SplitHeading({
  text,
  className,
  as = "h2",
  delay = 0,
  stagger = 0.045,
  immediate = false,
  id,
}: {
  id?: string;
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const Tag = as;
  const show = immediate || inView;
  const words = text.split(" ");

  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="-mx-[0.1em] -mb-[0.16em] inline-block overflow-hidden px-[0.1em] pb-[0.16em] align-bottom"
        >
          <motion.span
            data-nojs="settle"
            className="inline-block will-change-transform"
            initial={reduce ? false : { y: "110%", rotate: 4 }}
            animate={show ? { y: "0%", rotate: 0 } : undefined}
            transition={{
              duration: 1,
              ease: EASE_OUT,
              delay: delay + i * stagger,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Section marker built from the brand's own pieces: the index, the diagonal
 * cut of the logo and the hero name, the label, a hairline that draws out,
 * and one small square per section (the full stop of the name) marking where
 * this one sits in the page: lit, filled before it, outlined after it.
 */
export function Eyebrow({ section }: { section: SectionId }) {
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const n = sectionIds.indexOf(section) + 1;
  const total = sectionIds.length;
  const label = t(`sections.${section}.label`);
  const show = (delay: number, from: Record<string, number>) => ({
    initial: reduce ? false : from,
    animate: inView
      ? { opacity: 1, scaleX: 1, scaleY: 1, scale: 1, x: 0 }
      : undefined,
    transition: { duration: 0.8, ease: EASE_OUT, delay },
  });

  return (
    <div ref={ref} className="flex w-full max-w-[34rem] items-center gap-3">
      <span className="sr-only">
        {t("eyebrow.position", { n, total, label })}
      </span>
      <motion.span
        aria-hidden
        className="text-sm font-medium text-accent tabular-nums"
        {...show(0, { opacity: 0, x: -6 })}
      >
        {String(n).padStart(2, "0")}
      </motion.span>
      <motion.span
        aria-hidden
        className="block h-4 w-px origin-bottom rotate-[13deg] bg-accent"
        {...show(0.1, { scaleY: 0 })}
      />
      <motion.span
        aria-hidden
        className="text-[0.9375rem] font-medium tracking-[-0.01em]"
        {...show(0.15, { opacity: 0, x: -6 })}
      >
        {label}
      </motion.span>
      <motion.span
        aria-hidden
        className="h-px min-w-6 flex-1 origin-left bg-line-strong"
        {...show(0.25, { scaleX: 0 })}
      />
      <span aria-hidden className="flex items-center gap-1">
        {sectionIds.map((id, i) => (
          <motion.span
            key={id}
            data-state={i === n - 1 ? "current" : i < n - 1 ? "done" : "next"}
            className={cn(
              "block h-[5px] w-[5px] rounded-[1px]",
              i === n - 1
                ? "bg-accent"
                : i < n - 1
                  ? "bg-soft/50"
                  : "border border-line-strong",
            )}
            {...show(0.35 + i * 0.05, { scale: 0 })}
          />
        ))}
      </span>
    </div>
  );
}
