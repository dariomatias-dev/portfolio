"use client";

import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

import "yet-another-react-lightbox/styles.css";

import { IconArrowLeft, IconArrowRight, IconClose } from "@/components/icons";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

function ZoomIcon({ plus }: { plus?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5M8 11h6" />
      {plus && <path d="M11 8v6" />}
    </svg>
  );
}

/**
 * Full-screen view of a project's captures, dressed in the site's own
 * language: round glass buttons, the project name and counter top left and
 * a fixed strip of thumbnails below. Pinch and wheel zoom. Loaded on demand
 * from the gallery, so it costs nothing until opened.
 */
export default function ProjectLightbox({
  title,
  images,
  phones,
  index,
  alt,
  onClose,
  onIndex,
}: {
  title: string;
  images: readonly string[];
  phones: boolean;
  index: number;
  alt: (i: number) => string;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const t = useTranslations("gallery");
  const tSheet = useTranslations("projectSheet");
  const reduce = useReducedMotion();
  return (
    <Lightbox
      open
      close={onClose}
      index={index}
      className="project-lightbox"
      on={{ view: ({ index: i }) => onIndex(i) }}
      slides={images.map((src, i) => ({ src, alt: alt(i) }))}
      plugins={[Zoom]}
      zoom={{ maxZoomPixelRatio: 2.5, scrollToZoom: true }}
      carousel={{ finite: images.length < 3, padding: "6%", spacing: "8%" }}
      styles={{
        container: { paddingTop: 72, paddingBottom: phones ? 116 : 100 },
      }}
      animation={
        reduce ? { fade: 0, swipe: 0, zoom: 0 } : { fade: 300, swipe: 450 }
      }
      controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
      render={{
        iconPrev: () => <IconArrowLeft className="h-4 w-4" />,
        iconNext: () => <IconArrowRight className="h-4 w-4" />,
        iconClose: () => <IconClose className="h-4 w-4" />,
        iconZoomIn: () => <ZoomIcon plus />,
        iconZoomOut: () => <ZoomIcon />,
        controls: () => (
          <>
            <div className="pointer-events-none absolute top-5 left-5 flex items-baseline gap-3 md:top-6 md:left-7">
              <span className="text-sm font-medium text-fg">{title}</span>
              <span
                className="text-xs text-muted tabular-nums"
                aria-live="polite"
              >
                {pad(index + 1)} / {pad(images.length)}
              </span>
            </div>
            <ul
              className="no-scrollbar absolute inset-x-0 bottom-0 flex gap-2.5 overflow-x-auto px-4 pt-3 pb-5 [&>li:first-child]:ml-auto [&>li:last-child]:mr-auto"
              aria-label={t("thumbnails")}
            >
              {images.map((src, i) => (
                <li key={src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onIndex(i)}
                    aria-label={t("show", { n: i + 1 })}
                    aria-current={i === index || undefined}
                    className={cn(
                      "relative block overflow-hidden rounded-[10px] border transition-[opacity,border-color] duration-300",
                      phones
                        ? "h-[4.5rem] w-[2.1rem] md:h-24 md:w-11"
                        : "h-12 w-20 md:h-16 md:w-28",
                      i === index
                        ? "border-accent opacity-100"
                        : "border-white/15 opacity-45 hover:opacity-90",
                    )}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="7rem"
                      className="object-cover object-top"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </>
        ),
      }}
      labels={{
        Previous: t("previous"),
        Next: t("next"),
        Close: tSheet("close"),
        "Zoom in": t("zoomIn"),
        "Zoom out": t("zoomOut"),
        Lightbox: t("fullscreen"),
        "Photo gallery": t("photos"),
        Carousel: t("slides"),
        Slide: t("slide"),
        "{index} of {total}": t("position", {
          index: "{index}",
          total: "{total}",
        }),
      }}
    />
  );
}
