"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { profile } from "@/content/profile";
import { KONAMI, toggleKonami, useEggs } from "@/lib/eggs";
import { EASE_OUT } from "@/lib/motion";

const ART = String.raw`
        /\
   ____/  \____
   \          /
    \_      _/
      \    /
       \  /
        \/`;

/** Console greeting for developers who open DevTools, shown once per page. */
export function greet(lines: string[]) {
  const w = window as unknown as { __greeted?: boolean };
  if (w.__greeted) return;
  w.__greeted = true;
  const [hello, ...rest] = lines;
  /* eslint-disable no-console -- the greeting is meant for the console */
  console.log(`%c${ART}`, "color:#a594ff;font-weight:700;line-height:1.1");
  console.log(
    `%c${hello}%c\n${rest.join("\n")}`,
    "font:600 16px system-ui;color:#f1eff7",
    "font:13px system-ui;color:#c9c6d6",
  );
  /* eslint-enable no-console */
}

/** The whole page turns into a blueprint sheet, wherever the visitor is. */
function Blueprint() {
  return (
    <motion.div
      aria-hidden
      data-blueprint
      className="pointer-events-none fixed inset-0 z-[55] mix-blend-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(165 148 255 / 0.20) 1px, transparent 1px), linear-gradient(to bottom, rgb(165 148 255 / 0.20) 1px, transparent 1px), linear-gradient(to right, rgb(165 148 255 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(165 148 255 / 0.07) 1px, transparent 1px)",
          backgroundSize: "96px 96px, 96px 96px, 24px 24px, 24px 24px",
          backgroundColor: "rgb(59 51 120 / 0.18)",
          maskImage:
            "radial-gradient(ellipse at 50% 50%, black 40%, transparent 95%)",
        }}
      />
      <motion.span
        className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-accent/40 to-transparent"
        initial={{ top: "-10%" }}
        animate={{ top: "110%" }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
      />
    </motion.div>
  );
}

/**
 * Two hidden details for curious visitors: a greeting in the DevTools
 * console and the Konami code, which turns on a blueprint mode.
 */
export function EasterEggs() {
  const t = useTranslations("eggs");
  const { konami } = useEggs();
  const [toast, setToast] = useState<string | null>(null);
  const [seen, setSeen] = useState(konami);

  if (seen !== konami) {
    setSeen(konami);
    setToast(`konami-${konami}`);
  }

  const lines = [
    t("hello"),
    t("curious"),
    "",
    t("hint"),
    "",
    t("talk", { email: profile.email }),
  ];
  useEffect(() => {
    greet(lines);
    let keys: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest?.("input, textarea, [contenteditable]")) return;
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(
        -KONAMI.length,
      );
      if (keys.join() === KONAMI.join()) {
        keys = [];
        toggleKonami();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- greets once per page
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <>
      <AnimatePresence>{konami && <Blueprint />}</AnimatePresence>
      <div
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="pointer-events-auto w-full max-w-sm rounded-2xl bg-gradient-to-br from-accent/60 via-line-strong to-line p-px shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]"
            >
              <div className="rounded-[15px] bg-raised/95 p-4 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-gradient text-sm font-semibold text-bg"
                  >
                    {konami ? t("on") : t("off")}
                  </span>
                  <div>
                    <p className="text-sm font-medium">
                      {konami ? t("konamiOn") : t("konamiOff")}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {konami ? t("konamiOnText") : t("konamiOffText")}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
