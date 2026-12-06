"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { useContent } from "@/components/content-provider";
import { FieldCanvas } from "@/components/field-canvas";

import { TOP_ID, type SectionId } from "@/content/navigation";
import { useIntroDone } from "@/lib/intro";
import { useEggs } from "@/lib/eggs";
import { EASE_OUT } from "@/lib/motion";
import { detachSpaces } from "@/lib/rich-text";

/** How long each word of the tagline stays before the next one rolls in. */
export const WORD_MS = 2200;

/** Where the scroll cue leads: the first section after the hero. */
const NEXT: SectionId = "about";

const CUT_A = "polygon(0 0, 64% 0, 41% 100%, 0 100%)";
const CUT_B = "polygon(64% 0, 100% 0, 100% 100%, 41% 100%)";

function Letters({
  word,
  delay,
  show,
}: {
  word: string;
  delay: number;
  show: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <span className="-mx-[0.12em] -mb-[0.12em] inline-flex overflow-hidden px-[0.12em] pb-[0.12em]">
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block will-change-transform"
          initial={reduce ? false : { y: "135%", opacity: 0 }}
          animate={show ? { y: "0%", opacity: 1 } : undefined}
          transition={{
            y: { duration: 1.1, ease: EASE_OUT, delay: delay + i * 0.04 },
            opacity: { duration: 0.25, delay: delay + i * 0.04 },
          }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function NameBlock({
  first,
  last,
  show,
}: {
  first: string;
  last: string;
  show: boolean;
}) {
  return (
    <>
      <span className="block">
        <Letters word={first} delay={0.1} show={show} />
      </span>
      <span className="flex items-end pl-[0.62em] md:pl-[1.3em]">
        <Letters word={last} delay={0.3} show={show} />
        <motion.span
          className="mb-[0.1em] ml-[0.04em] inline-block h-[0.16em] w-[0.16em] rounded-[0.02em] bg-accent-gradient"
          initial={{ scale: 0, opacity: 0 }}
          animate={show ? { scale: 1, opacity: 1 } : undefined}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 14,
            delay: 0.85,
          }}
        />
      </span>
    </>
  );
}

function RotatingWord({ words }: { words: readonly string[] }) {
  const t = useTranslations("eggs");
  const { konami } = useEggs();
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), WORD_MS);
    return () => clearInterval(id);
  }, [reduce, words.length]);
  const word = konami ? t("word") : words[i];
  return (
    <span className="relative inline-block h-[1.3em] overflow-hidden align-top">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="block text-accent-gradient leading-[1.3]"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Live match for the medium breakpoint, where the role moves beside the name. */
function useWide() {
  const wide = useRef(true);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 48rem)");
    const sync = () => {
      wide.current = query.matches;
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return wide;
}

export function Hero() {
  const t = useTranslations("hero");
  const tSections = useTranslations("sections");
  const { profile } = useContent();
  const [first = "", last = ""] = profile.name.split(" ");
  const words = t.raw("words") as string[];
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const wide = useWide();
  /**
   * On wide screens the role sits beside the name and drifts against the
   * cut. Stacked on phones, it stays with the name as one block, so neither
   * moves on its own and both fade out together.
   */
  const nameY = useTransform(scrollYProgress, (v) =>
    wide.current ? `${-30 * v}%` : "0%",
  );
  const nameOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const fieldScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const metaY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const sliceX = useTransform(scrollYProgress, [0, 0.6], [0, 70]);
  const sliceY = useTransform(scrollYProgress, [0, 0.6], [0, -36]);
  const roleY = useTransform(scrollYProgress, (v) =>
    wide.current ? `${-120 * v}%` : "0%",
  );
  const roleRotate = useTransform(scrollYProgress, (v) =>
    wide.current ? -6 * v : 0,
  );
  const roleOpacity = useTransform(scrollYProgress, (v) =>
    wide.current ? 1 : Math.max(0, 1 - v / 0.8),
  );

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, ease: EASE_OUT, delay },
  });

  return (
    <section
      ref={ref}
      id={TOP_ID}
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[min(100svh,44rem)] flex-col overflow-hidden pt-16 md:min-h-[100svh] lg:pt-28 print:min-h-0"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ scale: fieldScale, opacity: fieldOpacity }}
      >
        <FieldCanvas className="h-full w-full" paused={!ready} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </motion.div>

      <div className="container-page flex flex-1 flex-col">
        <div className="relative flex flex-1 flex-col justify-end pt-10 pb-12 md:justify-center md:py-10">
          <motion.div
            style={{ y: nameY, opacity: nameOpacity }}
            className="relative"
          >
            <h1
              id="hero-title"
              aria-label={`${profile.name}, ${profile.role}`}
              className="relative text-[22vw] leading-[0.84] font-semibold tracking-[-0.05em] select-none md:text-[clamp(4.25rem,17.5vw,17.5rem)]"
            >
              <span
                aria-hidden
                className="block"
                style={{ clipPath: reduce ? undefined : CUT_A }}
              >
                <NameBlock first={first} last={last} show={ready} />
              </span>
              {!reduce && (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 block"
                  style={{ clipPath: CUT_B, x: sliceX, y: sliceY }}
                >
                  <NameBlock first={first} last={last} show={ready} />
                </motion.span>
              )}
              {!reduce && (
                <svg
                  aria-hidden
                  data-nojs="hide"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient
                      id="cut-stroke"
                      x1="72"
                      y1="-30"
                      x2="33"
                      y2="130"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#a594ff" stopOpacity="0" />
                      <stop offset="0.18" stopColor="#d9d3ff" />
                      <stop offset="0.5" stopColor="#a594ff" />
                      <stop offset="0.82" stopColor="#8f7cf5" />
                      <stop offset="1" stopColor="#7c68f0" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="cut-core"
                      x1="72"
                      y1="-30"
                      x2="33"
                      y2="130"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0.12" stopColor="#ffffff" stopOpacity="0" />
                      <stop
                        offset="0.35"
                        stopColor="#ffffff"
                        stopOpacity="0.95"
                      />
                      <stop
                        offset="0.65"
                        stopColor="#ffffff"
                        stopOpacity="0.7"
                      />
                      <stop offset="0.88" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <motion.line
                    x1="72"
                    y1="-30"
                    x2="33"
                    y2="130"
                    stroke="#8f7cf5"
                    strokeOpacity="0.55"
                    strokeWidth="18"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    style={{ filter: "blur(14px)" }}
                    pathLength={1}
                    initial={{ strokeDasharray: "0 1" }}
                    animate={ready ? { strokeDasharray: "1 1" } : undefined}
                    transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.9 }}
                  />
                  <motion.line
                    x1="72"
                    y1="-30"
                    x2="33"
                    y2="130"
                    stroke="url(#cut-stroke)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    style={{
                      filter: "drop-shadow(0 0 6px rgb(165 148 255 / 0.9))",
                    }}
                    pathLength={1}
                    initial={{ strokeDasharray: "0 1" }}
                    animate={ready ? { strokeDasharray: "1 1" } : undefined}
                    transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.9 }}
                  />
                  <motion.line
                    x1="72"
                    y1="-30"
                    x2="33"
                    y2="130"
                    stroke="url(#cut-core)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    pathLength={1}
                    initial={{ strokeDasharray: "0 1" }}
                    animate={ready ? { strokeDasharray: "1 1" } : undefined}
                    transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.95 }}
                  />
                  <motion.line
                    x1="72"
                    y1="-30"
                    x2="33"
                    y2="130"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    style={{ filter: "drop-shadow(0 0 8px #d9d3ff)" }}
                    pathLength={1}
                    strokeDasharray="0.08 1"
                    initial={{ strokeDashoffset: 0, opacity: 0 }}
                    animate={
                      ready
                        ? {
                            strokeDashoffset: [-0.1, -0.85],
                            opacity: [0, 1, 1, 0],
                          }
                        : undefined
                    }
                    transition={{
                      duration: 1.6,
                      ease: "easeInOut",
                      delay: 2.4,
                      repeat: Infinity,
                      repeatDelay: 5,
                    }}
                  />
                </svg>
              )}
            </h1>
          </motion.div>

          <motion.div
            style={{ y: roleY, rotate: roleRotate, opacity: roleOpacity }}
            className="mt-14 md:absolute md:top-[12%] md:right-0 md:mt-0 md:text-right"
          >
            <motion.p {...fade(0.9)} className="label-mono">
              {t("roleLabel")}
            </motion.p>
            <p className="relative mt-2 text-[clamp(2.75rem,7vw,7rem)] leading-[0.85] font-semibold tracking-[-0.055em]">
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "130%", opacity: 0 }}
                  animate={ready ? { y: "0%", opacity: 1 } : undefined}
                  transition={{
                    y: { duration: 1, ease: EASE_OUT, delay: 0.75 },
                    opacity: { duration: 0.25, delay: 0.75 },
                  }}
                >
                  {t("roleTitle")}
                </motion.span>
              </span>
            </p>
            <motion.p
              {...fade(1.05)}
              className="mt-3 text-[clamp(1.125rem,1.8vw,1.625rem)] leading-[1.3] font-medium tracking-[-0.02em] text-soft"
            >
              {t("tagline")} <RotatingWord words={words} />
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          style={{ y: metaY }}
          className="flex items-end justify-between gap-6 border-t border-line pt-6 pb-8 md:grid md:grid-cols-12 md:pb-12"
        >
          <motion.p
            {...fade(0.7)}
            className="max-w-[26rem] text-[1.0625rem] leading-relaxed text-pretty text-soft md:col-span-5"
          >
            {detachSpaces(
              t.rich("lead", {
                em: (chunks) => <span className="text-fg">{chunks}</span>,
              }),
            )}
          </motion.p>
          <motion.div
            {...fade(0.85)}
            className="hidden shrink-0 justify-end sm:flex md:col-span-5 md:col-start-8"
          >
            <a href={`#${NEXT}`} className="group flex items-center gap-3">
              <span className="hidden text-sm leading-snug text-muted transition-colors group-hover:text-fg sm:block">
                {t.rich("scrollCue", { br: () => <br /> })}
                <span className="sr-only">
                  {" "}
                  {t("scrollTarget", {
                    section: tSections(`${NEXT}.label`),
                  })}
                </span>
              </span>
              <span className="relative grid h-12 w-7 shrink-0 justify-items-center rounded-full border border-line-strong pt-2 transition-colors duration-500 group-hover:border-accent">
                <span
                  className="scroll-cue block h-3 w-[3px] rounded-full bg-accent"
                  aria-hidden
                />
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
