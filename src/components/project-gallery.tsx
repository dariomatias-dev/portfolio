"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { IconArrowLeft, IconArrowRight } from "@/components/icons";
import {
  FadeImage,
  hostOf,
  Phone,
  ProjectMedia,
  shotImages,
  Stage,
} from "@/components/project-media";
import type { Project } from "@/content";
import { cn } from "@/lib/utils";

const ProjectLightbox = dynamic(() => import("./project-lightbox"), {
  ssr: false,
});

const SIZES = "(min-width: 768px) 48rem, 92vw";
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Every capture of a project in the details sheet. One capture keeps the
 * plain cover; more become a carousel (Embla: drag with mouse or touch,
 * arrows, keyboard, looping) with a counter and thumbnails. Sites show one
 * page at a time with the neighbours peeking in; apps show the current screen
 * centered between dimmed ones. Clicking the current capture opens it full
 * screen with zoom.
 */
export function ProjectGallery({ project }: { project: Project }) {
  const t = useTranslations();
  const shot = project.shot;
  const images = shot ? shotImages(shot) : [];
  const reduce = useReducedMotion();
  const [viewport, api] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: false,
    duration: reduce ? 1 : 28,
  });
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState<number | null>(null);

  useEffect(() => {
    if (!api) return;
    const sync = () => setActive(api.selectedScrollSnap());
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api]);

  if (!shot || images.length < 2) {
    return (
      <div className="aspect-[16/10] w-full">
        <ProjectMedia
          project={project}
          sizes="(min-width: 768px) 52rem, 100vw"
          priority
        />
      </div>
    );
  }

  const phones = shot.kind === "phones";
  const host = hostOf(project.live?.href);
  const alt = (i: number) =>
    phones
      ? t("gallery.phoneScreen", { n: i + 1, name: project.name })
      : t("gallery.page", {
          name: project.name,
          n: i + 1,
          total: images.length,
        });

  /** The current capture opens full screen; a neighbour is brought to the
   *  centre. Embla swallows the click that ends a drag. */
  const onSlide = (i: number) =>
    i === active ? setZoomed(i) : api?.scrollTo(i);

  const arrow = (dir: -1 | 1) => {
    const Icon = dir < 0 ? IconArrowLeft : IconArrowRight;
    return (
      <button
        type="button"
        onClick={() => (dir < 0 ? api?.scrollPrev() : api?.scrollNext())}
        aria-label={t(dir < 0 ? "gallery.previous" : "gallery.next")}
        className={cn(
          "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/45 text-fg backdrop-blur-md transition-colors hover:bg-black/70 sm:grid",
          dir < 0 ? "left-3" : "right-3",
        )}
      >
        <Icon className="h-4 w-4" />
      </button>
    );
  };

  return (
    <div>
      <div className="relative aspect-[16/10] w-full">
        <Stage
          label={t(`content.shotSources.${shot.source}`)}
          compact={!phones}
        >
          <div
            ref={viewport}
            tabIndex={0}
            role="group"
            aria-roledescription={t("gallery.carousel")}
            aria-label={t("gallery.label", { name: project.name })}
            onKeyDown={(e) => {
              if (e.key === "Enter") return setZoomed(active);
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              if (e.key === "ArrowRight") api?.scrollNext();
              else api?.scrollPrev();
            }}
            className="absolute inset-0 cursor-grab overflow-hidden outline-none active:cursor-grabbing"
          >
            <div className="flex h-full touch-pan-y touch-pinch-zoom items-center">
              {images.map((src, i) => (
                <div
                  key={src}
                  onClick={() => onSlide(i)}
                  className={cn(
                    "min-w-0",
                    phones
                      ? "h-full flex-[0_0_auto] px-[2cqh] py-[8cqh]"
                      : "flex-[0_0_90cqw] px-[1.25cqw] sm:flex-[0_0_84cqw]",
                  )}
                >
                  <div
                    data-active={i === active}
                    className={cn(
                      "h-full transition-[opacity,scale] duration-500 ease-out-expo",
                      i !== active &&
                        (phones
                          ? "scale-[0.9] opacity-45"
                          : "scale-[0.94] opacity-45"),
                    )}
                  >
                    {phones ? (
                      <Phone
                        src={src}
                        alt={alt(i)}
                        sizes="(min-width: 768px) 16rem, 40vw"
                        priority={i === 0}
                        className="relative h-full"
                      />
                    ) : (
                      <div className="overflow-hidden rounded-[10px] border border-white/15 bg-[#16151f] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.95)]">
                        <div
                          aria-hidden
                          className="flex h-[5cqh] items-center gap-[0.8cqh] border-b border-white/5 px-[2cqh]"
                        >
                          {[0, 1, 2].map((d) => (
                            <span
                              key={d}
                              className="h-1.5 w-1.5 rounded-full bg-white/15"
                            />
                          ))}
                          {host && (
                            <span className="mx-auto truncate text-[0.6875rem] text-muted">
                              {host}
                            </span>
                          )}
                        </div>
                        <div
                          className="relative"
                          style={{
                            aspectRatio: `${shot.width} / ${shot.height}`,
                          }}
                        >
                          <FadeImage
                            src={src}
                            alt={alt(i)}
                            fill
                            sizes={SIZES}
                            priority={i === 0}
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Stage>
        {arrow(-1)}
        {arrow(1)}
        <button
          type="button"
          onClick={() => setZoomed(active)}
          className="absolute bottom-3 left-3 z-10 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-xs text-soft backdrop-blur-md transition-colors hover:text-fg"
        >
          {t("gallery.zoom")}
        </button>
        <span
          className="absolute right-3 bottom-3 z-10 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-xs text-soft tabular-nums backdrop-blur-md"
          aria-live="polite"
        >
          {pad(active + 1)} / {pad(images.length)}
        </span>
      </div>

      <ul
        className="no-scrollbar mt-3 flex gap-2 overflow-x-auto p-px"
        aria-label={t("gallery.thumbnails")}
      >
        {images.map((src, i) => (
          <li key={src} className="shrink-0">
            <button
              type="button"
              onClick={() => api?.scrollTo(i)}
              aria-label={t("gallery.show", { n: i + 1 })}
              aria-current={i === active || undefined}
              className={cn(
                "relative block overflow-hidden rounded-lg border transition-[border-color,opacity] duration-300",
                phones ? "h-20 w-[2.3rem]" : "h-14 w-[5.6rem]",
                i === active
                  ? "border-accent"
                  : "border-line opacity-55 hover:opacity-90",
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="6rem"
                className="object-cover object-top"
              />
            </button>
          </li>
        ))}
      </ul>

      {zoomed !== null && (
        <ProjectLightbox
          title={project.name}
          images={images}
          phones={phones}
          index={zoomed}
          alt={alt}
          onClose={() => setZoomed(null)}
          onIndex={(i) => {
            setZoomed(i);
            api?.scrollTo(i, true);
          }}
        />
      )}
    </div>
  );
}
