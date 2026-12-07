"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { AnimatedLogo } from "@/components/animated-logo";
import { useContent } from "@/components/content-provider";
import { CopyEmail } from "@/components/copy-email";
import {
  IconArrowRight,
  IconArrowUpRight,
  socialIcon,
} from "@/components/icons";
import { LanguageSwitch } from "@/components/language-switch";
import { LocalTime } from "@/components/local-time";
import { ResumeLink } from "@/components/resume-link";
import { Logo } from "@/components/logo";
import {
  sectionIds,
  socials,
  TOP_ID,
  type SectionId,
} from "@/content/navigation";
import { mailto, profile } from "@/content/profile";
import { useIntroDone } from "@/lib/intro";
import { lenisRef } from "@/lib/lenis";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const MENU_EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Header visibility for a scroll position: compact once the page leaves the
 * top, hidden while scrolling down far enough, back as soon as it scrolls up.
 * Small movements (4px) are ignored so trackpad jitter does not flicker it.
 */
export function headerScrollState(y: number, prev: number, hidden: boolean) {
  return {
    scrolled: y > 40,
    hidden: y > 700 && y > prev + 4 ? true : y < prev - 4 ? false : hidden,
  };
}

/**
 * Header mark: waits for the intro to lift, builds itself, then hands over
 * to the static logo (same final frame) so the hover details keep working.
 */
function HeaderMark({ className }: { className: string }) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const [built, setBuilt] = useState(false);

  useEffect(() => {
    if (!introDone) return;
    const t = window.setTimeout(() => setBuilt(true), reduce ? 0 : 2100);
    return () => clearTimeout(t);
  }, [introDone, reduce]);

  if (built || reduce) return <Logo id="logo-header" className={className} />;
  if (!introDone)
    return (
      <span className={cn("invisible block", className)} data-nojs="reveal">
        <Logo id="logo-header" className="h-full w-full" />
      </span>
    );
  return (
    <AnimatedLogo id="logo-header-anim" className={className} delay={0.1} />
  );
}

/**
 * Active section: the last one whose top has passed the middle of the
 * screen. Derived from positions, not intersection events, so a jump (menu
 * link, "back to top") never leaves a stale label behind.
 */
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.scrollY < 300) return setActive(null);
      const line = window.innerHeight * 0.5;
      let current: SectionId | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}

/**
 * Floating chip look on phones once the header leaves the top: the menu
 * button floats on its own beside the logo, with the page visible between
 * them, instead of a full-width bar.
 */
const FLOAT_CHIP =
  "max-md:bg-[#0d0c14]/90 max-md:shadow-[0_10px_30px_-14px_rgb(0_0_0/0.9)] max-md:backdrop-blur-xl";

export function Header() {
  const t = useTranslations("header");
  const tSections = useTranslations("sections");
  const tCommon = useTranslations("common");
  const { profile: localized } = useContent();
  const sections = sectionIds.map((id) => ({
    id,
    label: tSections(`${id}.label`),
    hint: tSections(`${id}.hint`),
  }));

  const active = useActiveSection();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = headerScrollState(y, scrollY.getPrevious() ?? 0, hidden);
    setScrolled(next.scrolled);
    setHidden(next.hidden);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenisRef.stop();
    else lenisRef.start();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const activeIndex = sections.findIndex((s) => s.id === active);
  const previewed = sections[preview] ?? sections[0]!;
  const close = () => setOpen(false);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <motion.div
          initial={false}
          animate={
            scrolled || open
              ? { height: 0, opacity: 0 }
              : { height: "auto", opacity: 1 }
          }
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="hidden overflow-hidden lg:block"
        >
          <div className="container-page flex h-9 items-center justify-between border-b border-line">
            <span className="flex items-center gap-2 label-mono">
              <span
                className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden
              />
              {t("available")}
            </span>
            <span className="flex items-center gap-4">
              <LanguageSwitch />
              <span className="h-3 w-px bg-line-strong" aria-hidden />
              <span className="label-mono">
                <LocalTime />
              </span>
              <ResumeLink className="label-mono" label="short" />
            </span>
          </div>
        </motion.div>

        <div
          className={cn(
            "transition-[padding] duration-500 ease-out-expo",
            scrolled ? "md:pt-2.5" : "md:pt-0",
          )}
        >
          <div className="container-page">
            <div
              className={cn(
                "relative mx-auto rounded-full border transition-[max-width,background-color,border-color,box-shadow,padding] duration-500 ease-out-expo",
                scrolled
                  ? "max-w-[64rem] border-white/[0.08] bg-[#0d0c14]/75 pr-1.5 pl-2 shadow-[0_24px_60px_-28px_rgb(0_0_0/0.95),inset_0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-2xl backdrop-saturate-150 max-md:border-transparent max-md:bg-transparent max-md:px-0 max-md:shadow-none max-md:backdrop-filter-none"
                  : "max-w-full border-transparent px-0",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-x-[18%] -top-px hidden h-px bg-gradient-to-r from-transparent via-lilac/50 to-transparent transition-opacity duration-700 md:block",
                  scrolled ? "opacity-100" : "opacity-0",
                )}
              />
              <nav
                aria-label={t("mainNav")}
                className={cn(
                  "flex items-center justify-between gap-6 transition-[height] duration-500 ease-out-expo",
                  scrolled ? "h-16 md:h-[3.25rem]" : "h-16 md:h-[4.5rem]",
                )}
              >
                <a
                  href={`#${TOP_ID}`}
                  onClick={close}
                  className="group flex items-center gap-3"
                >
                  <span className="sr-only sm:hidden">{profile.name}</span>
                  <HeaderMark
                    className={cn(
                      "drop-shadow-[0_6px_18px_rgb(165_148_255/0.35)] transition-[width,height] duration-500 ease-out-expo",
                      scrolled ? "h-10 w-10 md:h-8 md:w-8" : "h-10 w-10",
                    )}
                  />
                  <span className="hidden flex-col leading-none sm:flex">
                    <span className="text-[0.9375rem] leading-5 font-medium tracking-[-0.01em]">
                      {profile.name}
                    </span>
                    <span
                      className={cn(
                        "grid text-[0.6875rem] leading-4 text-muted ease-out-expo",
                        scrolled
                          ? "grid-rows-[0fr] opacity-0 [transition:opacity_150ms,grid-template-rows_450ms_120ms]"
                          : "grid-rows-[1fr] opacity-100 [transition:grid-template-rows_450ms,opacity_300ms_250ms]",
                      )}
                    >
                      <span className="overflow-hidden pt-0.5">
                        {localized.role}
                      </span>
                    </span>
                  </span>
                </a>

                <ul
                  className={cn(
                    "hidden shrink-0 items-center gap-0.5 rounded-full border p-1 transition-[background-color,border-color,opacity] duration-500 xl:flex",
                    scrolled
                      ? "border-transparent bg-transparent"
                      : "border-line bg-raised/50",
                    open && "pointer-events-none opacity-0",
                  )}
                >
                  {sections.map((s) => (
                    <li key={s.id} className="relative">
                      {active === s.id && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-fg"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          aria-hidden
                        />
                      )}
                      <a
                        href={`#${s.id}`}
                        aria-current={active === s.id ? "location" : undefined}
                        className={cn(
                          "relative block rounded-full px-3.5 py-1.5 text-[0.8125rem] whitespace-nowrap transition-colors duration-300",
                          active === s.id
                            ? "text-bg"
                            : "text-muted hover:text-fg",
                        )}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2">
                  <a
                    href="#contact"
                    className={cn(
                      "group relative hidden shrink-0 items-center gap-2 overflow-hidden rounded-full bg-fg px-4 text-[0.8125rem] font-medium whitespace-nowrap text-bg transition-[height] duration-500 ease-out-expo md:inline-flex",
                      scrolled ? "h-9" : "h-10",
                    )}
                  >
                    <span aria-hidden className="btn-cut rounded-full" />
                    <span className="relative">{t("letsTalk")}</span>
                    <IconArrowRight className="relative h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setPreview(activeIndex >= 0 ? activeIndex : 0);
                      setOpen((v) => !v);
                    }}
                    aria-expanded={open}
                    aria-controls="site-menu"
                    className={cn(
                      "group flex items-center gap-3 rounded-full border pr-1.5 pl-4 transition-[height,border-color] duration-500 ease-out-expo hover:border-fg",
                      scrolled
                        ? `h-10 border-white/10 md:h-9 ${FLOAT_CHIP}`
                        : "h-10 border-line-strong",
                    )}
                  >
                    <span className="relative h-5 min-w-[2.9rem] overflow-hidden text-left text-[0.8125rem] leading-5">
                      <motion.span
                        className="block"
                        animate={{ y: open ? "-100%" : "0%" }}
                        transition={{ duration: 0.5, ease: EASE_OUT }}
                      >
                        {t("menu")}
                      </motion.span>
                      <motion.span
                        className="absolute top-full left-0 block"
                        animate={{ y: open ? "-100%" : "0%" }}
                        transition={{ duration: 0.5, ease: EASE_OUT }}
                      >
                        {t("close")}
                      </motion.span>
                    </span>
                    <span className="relative h-7 w-7 shrink-0 rounded-full bg-raised">
                      <span
                        className="absolute top-1/2 left-1/2 -ml-[7px] h-px w-3.5 bg-fg transition-transform duration-500 ease-out-expo"
                        style={{
                          transform: open
                            ? "translateY(0) rotate(45deg)"
                            : "translateY(-3px) rotate(0deg)",
                        }}
                      />
                      <span
                        className="absolute top-1/2 left-1/2 -ml-[7px] h-px w-3.5 bg-fg transition-transform duration-500 ease-out-expo"
                        style={{
                          transform: open
                            ? "translateY(0) rotate(-45deg)"
                            : "translateY(3px) rotate(0deg)",
                        }}
                      />
                    </span>
                  </button>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("menuLabel")}
            data-lenis-prevent
            className="fixed inset-0 z-40 overflow-x-hidden overflow-y-auto overscroll-contain bg-sunken"
            initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{
              clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
              transition: { duration: 0.45, ease: MENU_EASE },
            }}
            transition={{ duration: 0.65, ease: MENU_EASE }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_20%,rgb(165_148_255/0.08),transparent_70%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none sticky top-0 z-10 -mb-24 h-24 bg-gradient-to-b from-sunken via-sunken/90 to-transparent lg:hidden"
            />
            <div className="relative container-page grid min-h-full gap-12 pt-28 pb-10 md:pt-32 lg:grid-cols-12">
              <ul
                className="flex flex-col justify-center lg:col-span-7"
                onMouseLeave={() =>
                  setPreview(activeIndex >= 0 ? activeIndex : 0)
                }
              >
                {sections.map((s, i) => {
                  const here = active === s.id;
                  return (
                    <li
                      key={s.id}
                      className="overflow-hidden border-b border-line first:border-t"
                    >
                      <motion.a
                        href={`#${s.id}`}
                        onClick={close}
                        onMouseEnter={() => setPreview(i)}
                        onFocus={() => setPreview(i)}
                        aria-current={here ? "location" : undefined}
                        className="group flex items-center gap-5 py-3 md:py-4"
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          duration: 0.7,
                          ease: EASE_OUT,
                          delay: 0.15 + i * 0.04,
                        }}
                      >
                        <span
                          className={cn(
                            "w-7 text-sm tabular-nums transition-colors",
                            here
                              ? "text-accent"
                              : "text-faint group-hover:text-accent",
                          )}
                        >
                          0{i + 1}
                        </span>
                        <span className="relative text-[clamp(1.75rem,8vw,5rem)] leading-[1] font-medium tracking-[-0.05em] whitespace-nowrap md:text-[clamp(2.25rem,6.4vw,5rem)]">
                          <span
                            className={cn(
                              "block transition-transform duration-500 ease-out-expo group-hover:translate-x-3",
                              here ? "text-fg" : "text-soft",
                            )}
                          >
                            {s.label}
                          </span>
                        </span>
                        {here && (
                          <span className="hidden items-center gap-1.5 rounded-full border border-accent/40 px-2.5 py-1 text-xs text-lilac sm:inline-flex">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-accent"
                              aria-hidden
                            />
                            {t("youAreHere")}
                          </span>
                        )}
                        <span className="ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-muted opacity-0 transition-[opacity,background-color,color,border-color] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg group-hover:opacity-100 group-focus-visible:opacity-100">
                          <IconArrowRight className="h-4 w-4" />
                        </span>
                      </motion.a>
                    </li>
                  );
                })}
              </ul>

              <motion.aside
                className="flex flex-col justify-between gap-10 lg:col-span-4 lg:col-start-9"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
              >
                <div className="relative hidden h-[15.5rem] overflow-hidden rounded-2xl border border-line bg-raised/70 backdrop-blur lg:block">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_100%_0%,rgb(165_148_255/0.16),transparent_70%)]"
                  />
                  <div className="relative flex h-full flex-col p-6">
                    <div className="flex items-center justify-between text-sm">
                      <span
                        className={cn(
                          "inline-flex items-center gap-2",
                          preview === activeIndex ? "text-lilac" : "text-muted",
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            preview === activeIndex
                              ? "bg-accent"
                              : "bg-line-strong",
                          )}
                          aria-hidden
                        />
                        {preview === activeIndex ? t("youAreHere") : t("goTo")}
                      </span>
                      <span className="text-faint tabular-nums">
                        0{preview + 1} / 0{sections.length}
                      </span>
                    </div>
                    <div className="relative mt-auto grid">
                      <AnimatePresence initial={false}>
                        <motion.div
                          key={preview}
                          className="col-start-1 row-start-1"
                          initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={{
                            opacity: 0,
                            y: -10,
                            filter: "blur(4px)",
                            transition: { duration: 0.2 },
                          }}
                          transition={{ duration: 0.35, ease: EASE_OUT }}
                        >
                          <p className="text-3xl font-semibold tracking-[-0.04em]">
                            {previewed.label}
                          </p>
                          <p className="mt-1.5 text-sm text-soft">
                            {previewed.hint}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <div className="mt-6 flex gap-1" aria-hidden>
                      {sections.map((s, i) => (
                        <span
                          key={s.id}
                          className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-line-strong"
                        >
                          <motion.span
                            className="absolute inset-0 origin-left rounded-full bg-accent-gradient"
                            initial={false}
                            animate={{
                              scaleX: i <= preview ? 1 : 0,
                              opacity: i === preview ? 1 : 0.4,
                            }}
                            transition={{ duration: 0.4, ease: EASE_OUT }}
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href="#contact"
                  onClick={close}
                  className="group relative flex items-center justify-between overflow-hidden rounded-2xl bg-fg px-5 py-4 font-medium text-bg md:hidden"
                >
                  <span aria-hidden className="btn-cut" />
                  <span className="relative">{t("letsTalk")}</span>
                  <IconArrowRight className="relative h-4 w-4" />
                </a>

                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <p className="label-mono">{t("contact")}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <a
                        href={mailto(localized.mailSubject)}
                        className="text-sm break-all text-soft transition-colors hover:text-fg"
                      >
                        {profile.email}
                      </a>
                      <CopyEmail />
                    </div>
                    <p className="mt-2 text-sm text-muted">
                      {localized.location}
                    </p>
                    <ResumeLink
                      className="mt-4 text-sm hover:text-accent"
                      label="long"
                    />
                  </div>
                  <div>
                    <p className="label-mono">{t("profiles")}</p>
                    <ul className="mt-3 grid grid-cols-2 gap-y-2 sm:block sm:space-y-1.5">
                      {socials.map((s) => (
                        <li key={s.id}>
                          <a
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 text-sm text-soft transition-colors hover:text-accent"
                          >
                            {socialIcon(s.id, "h-4 w-4")}
                            {s.label}
                            <IconArrowUpRight className="h-3 w-3" />
                            <span className="sr-only">
                              {" "}
                              {tCommon("opensInNewTab")}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <span className="label-mono">
                    <LocalTime showPlace={false} />
                  </span>
                  <LanguageSwitch size="md" />
                </div>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
