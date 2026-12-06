"use client";

import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { introStore } from "@/lib/intro";
import { lenisRef } from "@/lib/lenis";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Long enough for the name to land, short enough not to wait on. */
const MIN_MS = 2100;
/** When the inward wave reaches the center and the square is born. */
const BORN = 0.62;
/** Tile size: denser on phones so the field still reads as a field. */
const tile = () => (window.innerWidth < 640 ? 56 : 88);
/** Once per session: a reload or a second visit goes straight to the page. */
export const INTRO_SEEN_KEY = "intro-seen";

/**
 * Entry sequence built from the brand's full stop. Tiny squares light up
 * across the screen in a wave that runs inward and gathers at the center,
 * where the square is born with a hairline pulse. The name rises up to it,
 * and then the screen itself, made of the same squares, dissolves in a wave
 * from the center outward onto the hero: in, then out.
 * It also covers the wait for webfonts, so the hero's type never reflows:
 * it only leaves once fonts are ready (never later than 3s). Once per
 * session; skipped for reduced motion.
 */
export function Intro({ name, role }: { name: string; role: string }) {
  const words = name.split(" ");
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [grid, setGrid] = useState<{ cols: number; rows: number } | null>(null);
  /** Where the exit wave starts, in tile units from the center: the square. */
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const dotRef = useRef<HTMLSpanElement>(null);
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const seen = (() => {
      try {
        return sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
      } catch {
        return false;
      }
    })();
    if (reduce || seen) {
      const t = window.setTimeout(() => {
        setVisible(false);
        lenisRef.start();
        introStore.finish();
      }, 0);
      return () => clearTimeout(t);
    }

    const timers: number[] = [];
    const r0 = dotRef.current?.getBoundingClientRect();
    if (r0) {
      dotX.set(window.innerWidth / 2 - (r0.left + r0.width / 2));
      dotY.set(window.innerHeight / 2 - (r0.top + r0.height / 2));
    }
    const travel = {
      duration: 0.75,
      ease: [0.65, 0, 0.35, 1] as const,
      delay: BORN + 0.5,
    };
    const moves = [animate(dotX, 0, travel), animate(dotY, 0, travel)];
    timers.push(
      window.setTimeout(
        () =>
          setGrid({
            cols: Math.ceil(window.innerWidth / tile()),
            rows: Math.ceil(window.innerHeight / tile()),
          }),
        0,
      ),
    );
    let fonts = false;
    let walked = false;
    const tryLeave = () => {
      if (!fonts || !walked) return;
      const r = dotRef.current?.getBoundingClientRect();
      if (r) {
        const cols = Math.ceil(window.innerWidth / tile());
        const rows = Math.ceil(window.innerHeight / tile());
        setOrigin({
          x: ((r.left + r.width / 2) / window.innerWidth) * cols - cols / 2,
          y: ((r.top + r.height / 2) / window.innerHeight) * rows - rows / 2,
        });
      }
      setLeaving(true);
      timers.push(window.setTimeout(() => introStore.finish(), 450));
      timers.push(
        window.setTimeout(() => {
          setVisible(false);
          lenisRef.start();
          try {
            sessionStorage.setItem(INTRO_SEEN_KEY, "1");
          } catch {
          }
        }, 1400),
      );
    };
    timers.push(window.setTimeout(() => ((walked = true), tryLeave()), MIN_MS));
    Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((r) => setTimeout(r, 3000)),
    ]).then(() => {
      fonts = true;
      tryLeave();
    });
    return () => {
      timers.forEach(clearTimeout);
      moves.forEach((m) => m.stop());
    };
  }, [dotX, dotY]);

  const far = grid ? Math.hypot(grid.cols / 2, (grid.rows / 2) * 1.2) : 0;

  return (
    <AnimatePresence>
      {visible && (
        <div
          data-intro
          aria-hidden
          className="fixed inset-0 z-[70] overflow-hidden"
        >
          {grid ? (
            <div
              className="absolute inset-0 grid"
              style={{
                gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
                gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
              }}
            >
              {Array.from({ length: grid.cols * grid.rows }, (_, i) => {
                const x = (i % grid.cols) + 0.5 - grid.cols / 2;
                const y = Math.floor(i / grid.cols) + 0.5 - grid.rows / 2;
                const d = Math.hypot(x, y * 1.2);
                const gather = (far - d) * (380 / far);
                const ripple = BORN * 1000 + 60 + d * 42;
                const out = Math.hypot(x - origin.x, (y - origin.y) * 1.2);
                return (
                  <span
                    key={i}
                    className="relative -m-px grid place-items-center bg-sunken transition-[scale,border-radius,background-color] duration-[650ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
                    style={
                      leaving
                        ? {
                            scale: "0",
                            borderRadius: "22%",
                            backgroundColor: "var(--accent-deep)",
                            transitionDelay: `${120 + out * 34}ms`,
                          }
                        : undefined
                    }
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-[1px] bg-accent opacity-0"
                      style={{
                        animation: `intro-gather 520ms cubic-bezier(0.22,1,0.36,1) ${gather}ms both, intro-ripple 750ms cubic-bezier(0.22,1,0.36,1) ${ripple}ms forwards`,
                        filter: `brightness(${0.5 + 0.5 * (1 - d / far)})`,
                      }}
                    />
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="absolute inset-0 bg-sunken" />
          )}

          <div className="absolute inset-0 grid place-items-center px-4">
            <motion.div
              className="flex flex-col items-center"
              animate={{ x: [0, -5, 4, -2, 0], y: [0, 2, -2, 1, 0] }}
              transition={{
                duration: 0.35,
                ease: "easeOut",
                delay: BORN + 0.08,
              }}
            >
              <p className="intro-name flex flex-col items-start leading-[0.9] font-semibold tracking-[-0.065em]">
                {words.map((word, w) => (
                  <span
                    key={word}
                    className={cn("flex items-end", w > 0 && "ml-[0.62em]")}
                  >
                    <span className="-mx-[0.12em] -mb-[0.1em] flex overflow-hidden px-[0.12em] pb-[0.1em]">
                      {word.split("").map((ch, j) => {
                        const i = w * (words[0]?.length ?? 0) + j;
                        return (
                          <motion.span
                            key={j}
                            className="inline-block"
                            initial={{
                              y: "105%",
                              filter: "blur(10px)",
                              opacity: 0,
                            }}
                            animate={
                              leaving
                                ? {
                                    y: "-105%",
                                    filter: "blur(6px)",
                                    opacity: 0,
                                  }
                                : {
                                    y: "0%",
                                    filter: "blur(0px)",
                                    opacity: 1,
                                    transitionEnd: { filter: "none" },
                                  }
                            }
                            transition={
                              leaving
                                ? {
                                    duration: 0.4,
                                    ease: [0.7, 0, 0.84, 0],
                                    delay: i * 0.012,
                                  }
                                : {
                                    duration: 0.8,
                                    ease: EASE_OUT,
                                    delay: BORN + 0.55 + i * 0.03,
                                  }
                            }
                          >
                            {ch}
                          </motion.span>
                        );
                      })}
                    </span>
                    {w === words.length - 1 && (
                      <>
                        <motion.span
                          ref={dotRef}
                          className="relative mb-[0.1em] ml-[0.04em] inline-block h-[0.16em] w-[0.16em] shrink-0"
                          style={{ x: dotX, y: dotY }}
                        >
                          <motion.span
                            className="absolute inset-0 rounded-[0.03em] bg-accent-gradient"
                            initial={{ scale: 0, rotate: 135 }}
                            animate={
                              leaving
                                ? { scale: [1, 1.6, 0], rotate: -45 }
                                : { scale: [0, 1.5, 1], rotate: 0 }
                            }
                            transition={
                              leaving
                                ? {
                                    duration: 0.5,
                                    times: [0, 0.35, 1],
                                    ease: EASE_OUT,
                                  }
                                : {
                                    scale: {
                                      duration: 0.6,
                                      times: [0, 0.55, 1],
                                      ease: EASE_OUT,
                                      delay: BORN,
                                    },
                                    rotate: {
                                      duration: 0.6,
                                      ease: EASE_OUT,
                                      delay: BORN,
                                    },
                                  }
                            }
                          />
                          {[0, 0.12].map((d) => (
                            <motion.span
                              key={d}
                              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[0.06em] border border-accent/70"
                              initial={{
                                width: "0.16em",
                                height: "0.16em",
                                opacity: 0,
                              }}
                              animate={{
                                width: "6em",
                                height: "6em",
                                opacity: [0, 1, 0],
                              }}
                              transition={{
                                duration: 0.9,
                                ease: EASE_OUT,
                                delay: BORN + 0.05 + d,
                              }}
                            />
                          ))}
                          <motion.span
                            className="absolute -inset-[1.2em] rounded-full bg-accent/30 blur-2xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{
                              duration: 0.9,
                              ease: EASE_OUT,
                              delay: BORN,
                            }}
                          />
                        </motion.span>
                      </>
                    )}
                  </span>
                ))}
              </p>
              <motion.p
                className="mt-6 label-mono whitespace-nowrap"
                initial={{ opacity: 0, letterSpacing: "0.6em" }}
                animate={
                  leaving
                    ? { opacity: 0, letterSpacing: "0.14em" }
                    : { opacity: 1, letterSpacing: "0.14em" }
                }
                transition={
                  leaving
                    ? { duration: 0.25 }
                    : { duration: 1, ease: EASE_OUT, delay: BORN + 1 }
                }
              >
                {role}
              </motion.p>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
