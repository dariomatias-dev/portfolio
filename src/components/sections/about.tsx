"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";

import { useContent } from "@/components/content-provider";
import { Counter } from "@/components/counter";
import { useLiveData } from "@/components/live-data";
import { Eyebrow, Reveal } from "@/components/motion-primitives";
import { Sparkle } from "@/components/shapes";
import type { AreaId } from "@/content";
import { packages } from "@/content/open-source";
import { detachSpaces } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

type LineStyle = { indent?: string; accent?: boolean; spark?: boolean };

/** Layout of the four manifesto lines; the words live in `about.manifesto`. */
const lineStyles: readonly LineStyle[] = [
  {},
  { indent: "md:pl-[12%]" },
  { spark: true },
  { indent: "md:pl-[24%]", accent: true },
];

const registries = [...new Set(packages.map((p) => p.registry))];

function FillLine({
  text,
  style,
  progress,
  range,
}: {
  text: string;
  style: LineStyle;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const fill = useTransform(progress, range, [100, 0]);
  const clipPath = useTransform(fill, (v) => `inset(-20% ${v}% -25% -2%)`);
  const x = useTransform(progress, [range[0] - 0.2, range[1]], [40, 0]);
  const spin = useTransform(progress, [0, 1], [0, 180]);
  return (
    <motion.span
      style={{ x }}
      className={cn(
        "relative flex items-center gap-[0.18em] whitespace-nowrap",
        style.indent,
      )}
    >
      <span className="relative inline-block">
        <span className="text-transparent [-webkit-text-stroke:1px_var(--line-strong)]">
          {text}
        </span>
        <motion.span
          style={{ clipPath }}
          className={cn(
            "absolute inset-0",
            style.accent ? "text-accent" : "text-fg",
          )}
        >
          {text}
        </motion.span>
      </span>
      {style.spark && (
        <motion.span
          style={{ rotate: spin }}
          className="inline-block w-[0.42em] text-accent"
        >
          <Sparkle className="h-full w-full" />
        </motion.span>
      )}
    </motion.span>
  );
}

/** Short, typographic manifesto. Each line is outlined and fills as you scroll. */
export function About() {
  const t = useTranslations("about");
  const locale = useLocale();
  const { areas, experience, profile, stats } = useContent();
  const live = useLiveData();
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const lines = t.raw("manifesto") as string[];

  const facts = [
    [t("facts.focus"), t("focus")],
    [t("facts.now"), `${experience.role} · ${experience.company}`],
    [t("facts.education"), profile.education],
    [t("facts.location"), profile.location],
    [
      t("facts.openSource"),
      t("openSource", {
        count: packages.length,
        registries: new Intl.ListFormat(locale, {
          style: "long",
          type: "conjunction",
        }).format(registries),
      }),
    ],
  ] as const;

  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="relative overflow-x-clip py-28 md:py-44"
    >
      <div className="container-page">
        <Eyebrow section="about" />
        <h2 id="about-title" className="sr-only">
          {t("title")}
        </h2>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:items-end">
          <p
            ref={textRef}
            className="text-[clamp(2.6rem,9.5vw,9.5rem)] leading-[0.9] font-semibold tracking-[-0.06em] lg:col-span-9"
          >
            <span className="sr-only">{lines.join(" ")}</span>
            <span aria-hidden className="flex flex-col">
              {lines.map((line, i) => (
                <FillLine
                  key={line}
                  text={line}
                  style={lineStyles[i] ?? {}}
                  progress={scrollYProgress}
                  range={[i / lines.length, (i + 1) / lines.length]}
                />
              ))}
            </span>
          </p>
          <Reveal className="max-w-xs lg:col-span-3 lg:pb-4">
            <p className="leading-relaxed text-pretty text-soft">
              {detachSpaces(
                t.rich("bio", {
                  em: (chunks) => <span className="text-fg">{chunks}</span>,
                }),
              )}
            </p>
          </Reveal>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-y border-line md:mt-28 md:grid-cols-4">
          {stats.map((st, i) => (
            <Reveal
              key={st.id}
              delay={i * 0.08}
              className={cn(
                "flex flex-col gap-3 py-8 pr-4 md:py-10",
                i % 2 === 1 && "border-l border-line pl-5 md:pl-8",
                i > 1 && "border-t border-line md:border-t-0",
                i === 2 && "md:border-l md:pl-8",
              )}
            >
              <dt className="order-2 max-w-[12rem] text-sm text-muted">
                {st.label}
              </dt>
              <dd className="order-1 text-[clamp(3rem,6vw,5.5rem)] leading-none font-semibold tracking-[-0.06em]">
                <Counter
                  to={
                    "live" in st && st.live === "repos"
                      ? (live.publicRepos ?? st.value)
                      : st.value
                  }
                />
                <span className="text-accent">{st.suffix}</span>
              </dd>
            </Reveal>
          ))}
        </dl>

        <div className="mt-24 grid gap-14 md:mt-32 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-4">
            <dl className="divide-y divide-line border-y border-line">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
                  <dt className="pt-0.5 label-mono">{k}</dt>
                  <dd className="text-[0.9375rem] leading-snug text-soft">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {areas.map((a, i) => (
              <Reveal
                as="li"
                key={a.id}
                delay={i * 0.08}
                className="group relative bg-bg p-6 transition-colors duration-500 hover:bg-raised md:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="label-mono">{a.index}</span>
                  <AreaGlyph id={a.id} />
                </div>
                <h3 className="mt-10 text-2xl font-medium tracking-[-0.03em]">
                  {a.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-pretty text-muted transition-colors duration-500 group-hover:text-soft">
                  {a.text}
                </p>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Isometric slab: top face plus two visible sides. */
function Plate({
  cx,
  cy,
  w,
  t = 4,
  tone = "base",
  lift = "",
}: {
  cx: number;
  cy: number;
  w: number;
  t?: number;
  tone?: "base" | "accent" | "ghost";
  lift?: string;
}) {
  const h = w / 2;
  const top = `M${cx} ${cy - h / 2} L${cx + w / 2} ${cy} L${cx} ${cy + h / 2} L${cx - w / 2} ${cy} Z`;
  const left = `M${cx - w / 2} ${cy} L${cx} ${cy + h / 2} L${cx} ${cy + h / 2 + t} L${cx - w / 2} ${cy + t} Z`;
  const right = `M${cx + w / 2} ${cy} L${cx} ${cy + h / 2} L${cx} ${cy + h / 2 + t} L${cx + w / 2} ${cy + t} Z`;
  const accent = tone === "accent";
  return (
    <g className={cn("transition-transform duration-700 ease-out-expo", lift)}>
      <path
        d={left}
        className={accent ? "fill-accent-deep" : "fill-[#16161c]"}
      />
      <path
        d={right}
        className={accent ? "fill-[#2a245a]" : "fill-[#101015]"}
      />
      <path
        d={top}
        strokeWidth="1"
        className={
          accent
            ? "fill-accent/25 stroke-accent"
            : tone === "ghost"
              ? "fill-transparent stroke-line-strong [stroke-dasharray:2_2]"
              : "fill-raised stroke-line-strong transition-colors duration-500 group-hover:stroke-[rgb(241_239_247/0.32)]"
        }
      />
    </g>
  );
}

/** Area illustrations in the same isometric language as the stack explorer. */
function AreaGlyph({ id }: { id: AreaId }) {
  const svg = "h-16 w-[4.5rem] overflow-visible";
  switch (id) {
    case "mobile":
      return (
        <svg viewBox="0 0 72 64" className={svg} aria-hidden>
          <Plate cx={36} cy={44} w={44} />
          <Plate
            cx={36}
            cy={30}
            w={22}
            t={3}
            tone="accent"
            lift="group-hover:-translate-y-2"
          />
          <circle
            cx="36"
            cy="30"
            r="1.6"
            className="fill-fg transition-transform duration-700 ease-out-expo group-hover:-translate-y-2"
          />
        </svg>
      );
    case "backend":
      return (
        <svg viewBox="0 0 72 64" className={svg} aria-hidden>
          <Plate cx={36} cy={46} w={40} />
          <Plate cx={36} cy={34} w={40} lift="group-hover:-translate-y-1" />
          <Plate
            cx={36}
            cy={22}
            w={40}
            tone="accent"
            lift="group-hover:-translate-y-2.5"
          />
        </svg>
      );
    case "web":
      return (
        <svg viewBox="0 0 72 64" className={svg} aria-hidden>
          <Plate cx={36} cy={42} w={52} />
          <Plate
            cx={28}
            cy={30}
            w={20}
            t={3}
            tone="accent"
            lift="group-hover:-translate-y-2"
          />
          <Plate
            cx={46}
            cy={27}
            w={16}
            t={3}
            tone="ghost"
            lift="group-hover:-translate-y-3"
          />
        </svg>
      );
    case "oss":
      return (
        <svg viewBox="0 0 72 64" className={svg} aria-hidden>
          <Plate cx={22} cy={44} w={24} />
          <Plate cx={50} cy={44} w={24} />
          <Plate
            cx={36}
            cy={36}
            w={24}
            tone="accent"
            lift="group-hover:-translate-y-2"
          />
          <path
            d="M36 6 C36.6 12 39 14.4 45 15 C39 15.6 36.6 18 36 24 C35.4 18 33 15.6 27 15 C33 14.4 35.4 12 36 6 Z"
            className="origin-[36px_15px] fill-accent transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-90"
            style={{ transformBox: "view-box" }}
          />
        </svg>
      );
  }
}
