"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useFormatter, useTranslations } from "next-intl";
import { useRef } from "react";
import type { IconType } from "react-icons";

import { useContent } from "@/components/content-provider";
import { IconArrowUpRight } from "@/components/icons";
import { useLiveData, useRepoStat } from "@/components/live-data";
import { Star } from "@/components/repo-meta";
import { Sparkle } from "@/components/shapes";
import type { Package } from "@/content";
import { stackIcon } from "@/content/technologies";
import { profile } from "@/content/profile";
import { EASE_OUT } from "@/lib/motion";

/**
 * Open source numbers added up: packages, monthly downloads and likes on
 * pub.dev, and GitHub stars across packages and reference repositories.
 * Items without data are left out, never shown as zero.
 */
export function OssSummary() {
  const t = useTranslations("openSource");
  const format = useFormatter();
  const { packages, references } = useContent();
  const { packages: stats, repos } = useLiveData();
  const pub = packages.flatMap((p) => stats[p.name] ?? []);
  const stars = [
    ...packages.map((p) => p.repo),
    ...references.map((r) => r.href),
  ].flatMap((u) => repos[u.toLowerCase()]?.stars ?? []);
  const sum = (values: number[]) => values.reduce((n, v) => n + v, 0);
  const items = [
    { k: t("packages"), v: String(packages.length).padStart(2, "0") },
    ...(pub.length > 0
      ? [
          {
            k: t("downloads"),
            v: format.number(sum(pub.map((s) => s.downloads30d)), {
              notation: "compact",
            }),
          },
          { k: t("likes"), v: String(sum(pub.map((s) => s.likes))) },
        ]
      : []),
    ...(stars.length > 0 ? [{ k: t("stars"), v: String(sum(stars)) }] : []),
  ];
  return (
    <dl
      aria-label={t("summary")}
      className="mt-14 grid grid-cols-2 gap-px border-y border-bg/15 bg-bg/15 md:grid-cols-4"
    >
      {items.map((it) => (
        <div
          key={it.k}
          className="bg-fg py-6 pr-4 even:pl-5 md:[&:not(:first-child)]:pl-6"
        >
          <dt className="text-sm text-bg/70">{it.k}</dt>
          <dd className="mt-2 text-[clamp(2rem,3.4vw,3rem)] leading-none font-semibold tracking-[-0.04em] tabular-nums">
            {it.v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Version from pub.dev, or stars for modules outside it. */
export function PackageBadge({ pkg }: { pkg: Package }) {
  const t = useTranslations("openSource");
  const stat = useLiveData().packages[pkg.name];
  const repo = useRepoStat(pkg.repo);
  const chip =
    "inline-flex items-center gap-1 rounded-full border border-line-strong px-2.5 py-1 text-xs text-soft tabular-nums";
  if (stat?.version) return <span className={chip}>v{stat.version}</span>;
  if (repo)
    return (
      <span className={chip}>
        <Star /> {repo.stars} <span className="sr-only">{t("starsLabel")}</span>
      </span>
    );
  return null;
}

function PackageCard({
  pkg,
  index,
  icon: Icon,
}: {
  pkg: Package;
  index: number;
  icon?: IconType;
}) {
  const t = useTranslations("openSource");
  const tAll = useTranslations();
  return (
    <motion.article
      initial={{ opacity: 0, y: 80, rotate: [-3, 2, -2][index % 3] }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        type: "spring",
        stiffness: 90,
        damping: 16,
        delay: index * 0.08,
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-bg p-7 text-fg"
    >
      <Sparkle className="absolute -right-16 -bottom-16 h-56 w-56 text-accent/10 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110 group-hover:rotate-90" />
      <div className="relative flex items-center justify-between gap-3">
        <span
          aria-hidden
          className="grid h-12 w-12 place-items-center rounded-xl bg-accent/12 text-accent"
        >
          {Icon && <Icon className="h-6 w-6" />}
        </span>
        <PackageBadge pkg={pkg} />
      </div>
      <h3 className="relative mt-8 text-[2rem] leading-none font-semibold tracking-[-0.045em]">
        {pkg.title}
      </h3>
      <p className="relative mt-2 text-sm text-muted">
        {pkg.name} · {pkg.registry}
      </p>
      <p className="relative mt-5 text-sm leading-relaxed text-pretty text-soft">
        {pkg.topic}
      </p>
      <div className="relative mt-auto flex flex-wrap gap-2 pt-8">
        <a
          href={pkg.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-fg px-3.5 py-2 text-xs font-medium whitespace-nowrap text-bg transition-colors hover:bg-accent"
        >
          {t("viewOn", { registry: pkg.registry })}{" "}
          <span className="sr-only">
            {pkg.title} {tAll("common.opensInNewTab")}
          </span>
        </a>
        <a
          href={pkg.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line-strong px-3.5 py-2 text-xs whitespace-nowrap transition-colors hover:border-fg"
        >
          {t("repository")}{" "}
          <span className="sr-only">
            {pkg.title} {tAll("common.opensInNewTab")}
          </span>
        </a>
      </div>
    </motion.article>
  );
}

/**
 * Light "paper" section: a deliberate inversion of the dark page that marks
 * the shift from products to community work.
 */
export function OpenSource() {
  const t = useTranslations("openSource");
  const tAll = useTranslations();
  const { packages, references } = useContent();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const titleX = useTransform(scrollYProgress, [0, 1], ["6%", "-14%"]);
  const starRotate = useTransform(scrollYProgress, [0, 1], [-30, 200]);
  /**
   * The panel opens to the full width as it scrolls in. A clip-path keeps the
   * content at a fixed width, so the text does not reflow while it opens.
   */
  const shape = useTransform(scrollYProgress, [0, 0.18], [0, 1], {
    clamp: true,
  });
  const clipPath = useTransform(
    shape,
    (v) => `inset(0 ${2.5 * (1 - v)}% round ${4 - 2.25 * v}rem)`,
  );

  return (
    <section
      ref={ref}
      id="open-source"
      tabIndex={-1}
      aria-labelledby="oss-title"
      className="relative py-6 outline-none"
    >
      <motion.div
        style={{ clipPath }}
        className="relative overflow-hidden bg-fg text-bg print:[--bg:#09090c] print:[--fg:#f1eff7]"
      >
        <div className="overflow-hidden pt-20 md:pt-28">
          <motion.h2
            id="oss-title"
            style={{ x: titleX }}
            className="flex items-center gap-[0.15em] pb-[0.16em] text-[clamp(2.75rem,15vw,15rem)] leading-[0.85] font-semibold tracking-[-0.065em] whitespace-nowrap"
          >
            {t("title")}
            <motion.span
              style={{ rotate: starRotate }}
              className="inline-block w-[0.55em] text-accent"
              aria-hidden
            >
              <Sparkle className="h-full w-full" />
            </motion.span>
            <span
              aria-hidden
              data-echo={t("title")}
              className="text-bg/15 before:content-[attr(data-echo)]"
            />
          </motion.h2>
        </div>

        <div className="container-page pb-20 md:pb-28">
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-12">
            <p className="text-lg leading-relaxed text-pretty text-bg/75 md:col-span-5">
              {t("intro")}
            </p>
            <a
              href={profile.pubdev}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 self-end text-sm font-medium md:col-span-3 md:col-start-10 md:justify-self-end"
            >
              <span className="border-b border-bg/30 pb-0.5 transition-colors group-hover:border-bg">
                {t("publisher")}
              </span>
              <IconArrowUpRight className="h-3.5 w-3.5" />{" "}
              <span className="sr-only">{tAll("common.opensInNewTab")}</span>
            </a>
          </div>

          <OssSummary />

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p, i) => (
              <PackageCard
                key={p.name}
                pkg={p}
                index={i}
                icon={stackIcon(p.lang)}
              />
            ))}
          </div>

          <div className="mt-24 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-bg/15 pb-5">
            <h3 className="text-[clamp(1.75rem,3vw,2.75rem)] font-semibold tracking-[-0.045em]">
              {t("references")}
            </h3>
            <span className="text-sm text-bg/70 tabular-nums">
              {t("repositories", {
                count: references.length,
                padded: String(references.length).padStart(2, "0"),
              })}
            </span>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
            {references.map((r, i) => (
              <motion.li
                key={r.name}
                initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{
                  duration: 0.9,
                  ease: EASE_OUT,
                  delay: (i % 3) * 0.08,
                }}
                className="group relative border-b border-bg/15 sm:odd:border-r lg:odd:border-r-0 lg:[&:not(:nth-child(3n))]:border-r"
              >
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex h-full flex-col gap-10 p-6 md:p-8"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-bg transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
                  />
                  <span className="relative flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.12em] text-bg/70 uppercase transition-colors group-hover:text-accent">
                      {r.tag}
                    </span>
                    <span
                      aria-hidden
                      className="text-bg/60 transition-colors duration-500 group-hover:text-fg"
                    >
                      <IconArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                  <span className="relative">
                    <span className="block text-2xl font-semibold tracking-[-0.035em] transition-colors group-hover:text-fg">
                      {r.title}
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-pretty text-bg/70 transition-colors group-hover:text-muted">
                      {r.topic}
                    </span>
                  </span>{" "}
                  <span className="sr-only">
                    {tAll("common.opensInNewTab")}
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
