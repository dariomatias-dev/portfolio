"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";

import { useContent } from "@/components/content-provider";
import { CopyEmail } from "@/components/copy-email";
import {
  IconArrowUp,
  IconArrowUpRight,
  IconMail,
  socialIcon,
} from "@/components/icons";
import { useFormatDate, useLiveData } from "@/components/live-data";
import { LocalTime } from "@/components/local-time";
import { Logo } from "@/components/logo";
import { sectionIds, socials, TOP_ID } from "@/content/navigation";
import { mailto, profile } from "@/content/profile";
import { EASE_OUT } from "@/lib/motion";
import { ProjectLink } from "@/lib/project-url";
import { resumePath } from "@/lib/resume/path";

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="label-mono">{title}</p>
      <ul className="mt-5 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  external,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  icon?: React.ReactNode;
}) {
  const t = useTranslations("common");

  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group relative inline-flex items-center gap-1.5 text-[0.9375rem] text-soft transition-colors hover:text-fg"
      >
        {icon && (
          <span className="mr-1 text-muted transition-colors group-hover:text-accent">
            {icon}
          </span>
        )}
        <span className="relative">
          {children}
          <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
        </span>
        {external && (
          <>
            <IconArrowUpRight className="h-3 w-3 text-faint transition-colors group-hover:text-accent" />
            <span className="sr-only">{t("opensInNewTab")}</span>
          </>
        )}
      </a>
    </li>
  );
}

/** Back-to-top link whose ring doubles as the page's reading progress. */
function ToTop() {
  const t = useTranslations("footer");
  const { scrollYProgress } = useScroll();
  const ring = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <a href={`#${TOP_ID}`} className="group inline-flex items-center gap-3">
      <span className="label-mono transition-colors group-hover:text-fg">
        {t("backToTop")}
      </span>
      <span className="relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-500 group-hover:bg-accent group-hover:text-bg">
        <svg
          viewBox="0 0 44 44"
          className="absolute inset-0 -rotate-90"
          aria-hidden
        >
          <circle
            cx="22"
            cy="22"
            r="21"
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth="1"
          />
          <motion.circle
            cx="22"
            cy="22"
            r="21"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            style={{ pathLength: ring }}
          />
        </svg>
        <IconArrowUp className="h-4 w-4" />
      </span>
    </a>
  );
}

/** Giant signature, cut by the bottom edge; a spotlight follows the pointer. */
function Signature() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });
  const reduce = useReducedMotion();

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      aria-hidden
      data-print-hide
      onPointerMove={onMove}
      className="relative h-[12vw] overflow-hidden select-none [--mx:-999px] [--my:-999px]"
    >
      {[false, true].map((lit) => (
        <div
          key={String(lit)}
          className={`absolute inset-x-0 top-0 flex justify-center text-[16.5vw] leading-[0.78] font-semibold tracking-[-0.055em] whitespace-nowrap ${
            lit ? "text-accent" : "text-raised"
          }`}
          style={
            lit
              ? {
                  WebkitMaskImage:
                    "radial-gradient(circle 16vw at var(--mx) var(--my), #000 0%, transparent 70%)",
                  maskImage:
                    "radial-gradient(circle 16vw at var(--mx) var(--my), #000 0%, transparent 70%)",
                }
              : undefined
          }
        >
          {profile.name.split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={reduce ? false : { y: "100%" }}
              animate={inView ? { y: "0%" } : undefined}
              transition={{ duration: 1.1, ease: EASE_OUT, delay: i * 0.035 }}
            >
              {ch === " " ? "\u00a0" : ch}
            </motion.span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Latest public push on GitHub: a small sign the work is ongoing. */
function LastCommit() {
  const t = useTranslations("footer");
  const tAll = useTranslations();
  const formatDate = useFormatDate();
  const { lastPush, fetchedAt } = useLiveData();
  return (
    <span
      className="flex items-center gap-2 text-xs text-muted"
      title={
        fetchedAt ? t("synced", { date: formatDate(fetchedAt) }) : undefined
      }
    >
      <span
        className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent"
        aria-hidden
      />
      {lastPush ? (
        <span>
          {t.rich("lastCommit", {
            date: formatDate(lastPush.at),
            repo: () => (
              <a
                href={`${profile.github}/${lastPush.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg"
              >
                {lastPush.repo}{" "}
                <span className="sr-only">{tAll("common.opensInNewTab")}</span>
              </a>
            ),
          })}
        </span>
      ) : (
        t("madeIn")
      )}
    </span>
  );
}

export function Footer() {
  const t = useTranslations("footer");
  const tSections = useTranslations("sections");
  const tAll = useTranslations();
  const locale = useLocale();
  const { profile: localized, projects } = useContent();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-sunken">
      <div className="relative container-page grid grid-cols-2 gap-x-6 gap-y-12 pt-16 sm:grid-cols-3 md:pt-20 lg:grid-cols-12">
        <div className="col-span-2 sm:col-span-3 lg:col-span-4">
          <div className="flex items-center gap-3">
            <Logo id="logo-footer" className="h-10 w-10" />
            <div className="leading-tight">
              <p className="font-medium">{profile.fullName}</p>
              <p className="text-sm text-muted">{localized.role}</p>
            </div>
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-pretty text-muted">
            {t("tagline")}
          </p>
          <div className="mt-8 flex w-fit flex-wrap items-center gap-3 border-b border-line pb-2 transition-colors has-[a:hover]:border-accent">
            <a
              href={mailto(localized.mailSubject)}
              className="group inline-flex items-center gap-3 text-[0.9375rem]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-bg">
                <IconMail className="h-3.5 w-3.5" />
              </span>
              {profile.email}
            </a>
            <CopyEmail />
          </div>
        </div>

        <div className="lg:col-span-2 lg:col-start-5">
          <Column title={t("navigation")}>
            {sectionIds.map((id) => (
              <FooterLink key={id} href={`#${id}`}>
                {tSections(`${id}.label`)}
              </FooterLink>
            ))}
            <FooterLink href={resumePath(locale)} external>
              {tAll("common.resume")}
            </FooterLink>
          </Column>
        </div>
        <div className="hidden sm:block lg:col-span-2">
          <Column title={t("projects")}>
            {projects
              .filter((p) => p.featured || p.live)
              .slice(0, 6)
              .map((p) => (
                <li key={p.slug}>
                  <ProjectLink
                    slug={p.slug}
                    className="group relative inline-flex items-center gap-1.5 text-[0.9375rem] text-soft transition-colors hover:text-fg"
                  >
                    <span className="relative">
                      {p.name}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
                    </span>
                  </ProjectLink>
                </li>
              ))}
          </Column>
        </div>
        <div className="lg:col-span-2">
          <Column title={t("profiles")}>
            {socials.map((s) => (
              <FooterLink
                key={s.id}
                href={s.href}
                external
                icon={socialIcon(s.id, "h-4 w-4")}
              >
                {s.label}
              </FooterLink>
            ))}
          </Column>
        </div>
        <div className="lg:col-span-2">
          <Column title={t("location")}>
            <li className="text-[0.9375rem] text-soft">{t("city")}</li>
            <li className="text-[0.9375rem] text-soft">{t("country")}</li>
            <li className="text-[0.9375rem] text-muted tabular-nums">
              <LocalTime showPlace={false} />
            </li>
            <li className="text-[0.9375rem] text-muted">{t("remote")}</li>
          </Column>
        </div>
      </div>

      <div className="relative container-page mt-16 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-5 border-t border-line py-6 sm:flex sm:justify-between">
        <span className="text-xs text-muted">
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <span className="col-span-2 row-start-2 sm:contents">
          <LastCommit />
        </span>
        <ToTop />
      </div>

      <Signature />
    </footer>
  );
}
