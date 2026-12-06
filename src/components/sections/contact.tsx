"use client";

import {
  AnimatePresence,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";

import {
  IconArrowUpRight,
  IconClock,
  IconCopy,
  IconMail,
  IconPin,
  socialIcon,
} from "@/components/icons";
import { LocalTime } from "@/components/local-time";
import { ResumeLink } from "@/components/resume-link";
import { Eyebrow } from "@/components/motion-primitives";
import { Sparkle } from "@/components/shapes";
import { getContent, mailto } from "@/content";
import { socials } from "@/content/navigation";
import { profile } from "@/content/profile";
import { EASE_OUT } from "@/lib/motion";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

/** Order of the profiles in the contact section, which lists LinkedIn first. */
const CONTACT_ORDER = ["linkedin", "github", "pubdev", "instagram"] as const;
const profiles = [...socials].sort(
  (a, b) => CONTACT_ORDER.indexOf(a.id) - CONTACT_ORDER.indexOf(b.id),
);

/** One line of the oversized headline, drifting sideways with the scroll. */
function Band({
  text,
  x,
  rotate,
  solid,
}: {
  text: string;
  x: MotionValue<string>;
  rotate: number;
  solid?: boolean;
}) {
  return (
    <div className="relative" style={{ transform: `rotate(${rotate}deg)` }}>
      <motion.div
        style={{ x }}
        className={cn(
          "flex text-[clamp(4.5rem,13vw,13rem)] leading-[0.95] font-semibold tracking-[-0.05em] whitespace-nowrap",
          solid
            ? "text-fg"
            : "text-transparent [-webkit-text-stroke:1.5px_rgb(241_239_247/0.35)]",
        )}
      >
        {[0, 1, 2].map((k) => (
          <span key={k} className="flex items-center">
            <span className="px-[0.2em]">{text}</span>
            <Sparkle className="h-[0.4em] w-[0.4em] text-accent" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Circular call to action: rotating ring text, magnetic pull, fills on hover. */
function OrbitButton({ href }: { href: string }) {
  const t = useTranslations("contact");
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });
  const ring = `${t("ring")} · `.repeat(3);
  return (
    <motion.a
      href={href}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.35);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="group relative grid h-44 w-44 place-items-center rounded-full md:h-56 md:w-56"
    >
      <span className="sr-only">{t("send", { email: profile.email })}</span>
      <span
        className="absolute inset-0 scale-[0.62] rounded-full bg-accent-gradient transition-transform duration-700 ease-out-expo group-hover:scale-100"
        aria-hidden
      />
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full motion-safe:animate-[spin_18s_linear_infinite]"
        aria-hidden
      >
        <defs>
          <path
            id="orbit"
            d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"
          />
        </defs>
        <text
          fontSize="13.5"
          fontWeight="500"
          letterSpacing="3.2"
          className="fill-fg uppercase transition-colors duration-500 group-hover:fill-bg"
        >
          <textPath href="#orbit">{ring}</textPath>
        </text>
      </svg>
      <span
        aria-hidden
        className="relative text-bg transition-transform duration-700 ease-out-expo group-hover:scale-125"
      >
        <IconMail className="h-9 w-9" />
      </span>
    </motion.a>
  );
}

/** Closing call to action: email first, then the public profiles. */
export function Contact() {
  const t = useTranslations("contact");
  const tAll = useTranslations();
  const { profile: localized } = getContent(useLocale());
  const href = mailto(localized.mailSubject);
  const ref = useRef<HTMLElement>(null);
  const { copied, copy } = useCopy(2200);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const xA = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const xB = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);

  const copyEmail = async () => {
    if (!(await copy(profile.email))) window.location.href = href;
  };

  return (
    <section
      ref={ref}
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="relative overflow-hidden pt-28 pb-28 outline-none md:pt-40 md:pb-40"
    >
      <div className="container-page">
        <Eyebrow section="contact" />
        <h2 id="contact-title" className="sr-only">
          {t("title")}
        </h2>
      </div>

      <div
        aria-hidden
        data-print-hide
        className="relative mt-14 -space-y-4 md:mt-20 md:-space-y-8"
      >
        <Band text={t("bandA")} x={xA} rotate={-3} />
        <Band text={t("bandB")} x={xB} rotate={2} solid />
      </div>

      <div className="relative container-page mt-16 grid items-center gap-14 md:mt-24 md:grid-cols-12 md:gap-6">
        <div className="flex justify-center md:col-span-4 md:justify-start">
          <OrbitButton href={href} />
        </div>

        <div className="md:col-span-8">
          <p className="max-w-lg text-lg leading-relaxed text-pretty text-soft md:text-xl">
            {t("text")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={href}
              className="group inline-flex items-center gap-3 rounded-full border border-line-strong py-2 pr-2 pl-5 text-base transition-colors hover:border-fg md:text-lg"
            >
              {profile.email}
              <span
                aria-hidden
                className="grid h-9 w-9 place-items-center rounded-full bg-fg text-bg"
              >
                <IconArrowUpRight className="h-4 w-4" />
              </span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="group inline-flex h-[3.25rem] items-center gap-2.5 rounded-full bg-raised px-5 text-sm transition-colors hover:bg-line"
            >
              <IconCopy
                done={copied}
                className={cn("h-4 w-4", copied && "text-accent")}
              />
              <span className="relative h-5 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={copied ? "ok" : "copy"}
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    exit={{ y: -20 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="block"
                  >
                    {copied ? t("copied") : t("copy")}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="sr-only" aria-live="polite">
                {copied ? t("announcement") : ""}
              </span>
            </button>
            <ResumeLink
              className="h-[3.25rem] rounded-full border border-line-strong px-5 text-sm text-fg hover:border-fg"
              label="long"
            />
          </div>

          <ul
            aria-label={t("profiles")}
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4"
          >
            {profiles.map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE_OUT, delay: i * 0.06 }}
                className="bg-bg"
              >
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-8 p-5 transition-colors duration-500 hover:bg-raised"
                >
                  <span
                    aria-hidden
                    className="flex items-center justify-between text-muted transition-colors group-hover:text-accent"
                  >
                    {socialIcon(s.id, "h-5 w-5")}
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-medium">{s.label}</span>{" "}
                    <span className="mt-0.5 block truncate text-xs text-muted">
                      {s.handle}
                    </span>
                  </span>{" "}
                  <span className="sr-only">
                    {tAll("common.opensInNewTab")}
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-2">
              <IconPin className="h-4 w-4" /> {localized.location}
            </span>
            <span className="flex items-center gap-2">
              <IconClock className="h-4 w-4" />{" "}
              <LocalTime prefix={t("now")} showPlace={false} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
