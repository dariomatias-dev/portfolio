"use client";

import Image, { type ImageProps } from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

import type { Project, Shot } from "@/content";
import { cn } from "@/lib/utils";

/** Image that eases in once decoded instead of popping in line by line. */
export function FadeImage({ className, onLoad, alt, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      alt={alt}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      data-loaded={loaded}
      className={cn(
        className,
        "transition-[opacity,filter,transform] duration-700 ease-out-expo",
        loaded
          ? "blur-0 scale-100 opacity-100"
          : "scale-[1.02] opacity-0 blur-sm",
      )}
    />
  );
}

/** Web address shown in a browser frame's bar. */
export const hostOf = (url?: string) =>
  url ? new URL(url).host.replace(/^www\./, "") : "";

/**
 * Screenshot stage. Every capture sits on the same violet stage (gradient
 * light from above, faint grid) so projects read as one set. Sizes use
 * container query units, so it fits any card shape.
 */
export function Stage({
  label,
  compact = false,
  children,
}: {
  label: string;
  /** Leaves out the caption chip. */
  compact?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="[container-type:size] relative h-full w-full overflow-hidden rounded-[14px] bg-[#0d0c16]">
      <div
        aria-hidden
        className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-90"
        style={{
          background:
            "radial-gradient(90% 75% at 50% -10%, rgb(143 124 245 / 0.55), transparent 62%), radial-gradient(60% 50% at 100% 100%, rgb(217 211 255 / 0.10), transparent 70%), radial-gradient(50% 45% at 0% 100%, rgb(59 51 120 / 0.45), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-blueprint opacity-50"
        style={{
          maskImage:
            "radial-gradient(80% 70% at 50% 30%, black, transparent 75%)",
        }}
      />
      <span
        aria-hidden
        className="absolute inset-x-[10%] top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
      {children}
      {!compact && (
        <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-2.5 py-1 text-[0.6875rem] text-soft backdrop-blur-md md:top-4 md:left-4">
          <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
          {label}
        </span>
      )}
    </div>
  );
}

function BrowserShot({
  shot,
  alt,
  url,
  sizes,
  priority,
}: {
  shot: Shot;
  alt: string;
  url?: string;
  sizes: string;
  priority?: boolean;
}) {
  const host = hostOf(url);
  return (
    <div className="absolute top-[15%] left-1/2 w-[84%] -translate-x-1/2 transition-transform duration-700 ease-out-expo group-hover:-translate-y-[2.5cqh]">
      <div
        aria-hidden
        className="absolute -inset-x-[6%] top-[8%] h-[70%] rounded-full bg-accent/30 blur-[8cqh]"
      />
      <div className="relative rounded-[10px] bg-gradient-to-b from-white/40 via-white/10 to-white/5 p-px shadow-[0_50px_100px_-30px_rgb(0_0_0/0.95)]">
        <div className="overflow-hidden rounded-[9px] bg-[#16151f]">
          <div className="flex h-[5.5cqh] items-center gap-[1.2cqh] border-b border-white/5 px-[2cqh]">
            <span className="flex gap-[0.8cqh]" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-[1.3cqh] min-h-1.5 w-[1.3cqh] min-w-1.5 rounded-full bg-white/15"
                />
              ))}
            </span>
            {host && (
              <span className="mx-auto truncate rounded-md bg-white/5 px-[2cqh] py-[0.4cqh] text-[max(0.625rem,1.8cqh)] text-muted">
                {host}
              </span>
            )}
          </div>
          <div
            className="relative"
            style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
          >
            <FadeImage
              src={shot.src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Phone({
  src,
  alt,
  sizes,
  priority,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className: string;
}) {
  return (
    <div
      className={cn(
        "aspect-[640/1400] rounded-[4.6cqh] bg-gradient-to-b from-white/35 to-white/5 p-[0.25cqh] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.9)] transition-[opacity,transform,translate] duration-700 ease-out-expo",
        className,
      )}
    >
      <div className="h-full w-full rounded-[4.35cqh] bg-sunken p-[0.7cqh]">
        <div className="relative h-full w-full overflow-hidden rounded-[3.7cqh] bg-white">
          <FadeImage
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}

/** A lead screen with two behind it that fan out on hover. */
function PhonesShot({
  screens,
  alt,
  priority,
}: {
  screens: readonly string[];
  alt: string;
  priority?: boolean;
}) {
  const [lead, left, right] = screens;
  const side = "(min-width: 1024px) 12vw, 28vw";
  return (
    <>
      <div
        aria-hidden
        className="absolute top-[18%] left-1/2 h-[60cqh] w-[60cqh] -translate-x-1/2 rounded-full bg-accent/35 blur-[10cqh]"
      />
      {left && (
        <Phone
          src={left}
          alt=""
          sizes={side}
          className="absolute top-[21%] left-1/2 h-[70cqh] [transform:translateX(calc(-50%+var(--x)))_rotate(var(--r))] opacity-90 [--r:-4deg] [--x:-112%] group-hover:[--r:-8deg] group-hover:[--x:-128%]"
        />
      )}
      {right && (
        <Phone
          src={right}
          alt=""
          sizes={side}
          className="absolute top-[21%] left-1/2 h-[70cqh] [transform:translateX(calc(-50%+var(--x)))_rotate(var(--r))] opacity-90 [--r:4deg] [--x:112%] group-hover:[--r:8deg] group-hover:[--x:128%]"
        />
      )}
      {lead && (
        <Phone
          src={lead}
          alt={alt}
          sizes="(min-width: 1024px) 16vw, 36vw"
          priority={priority}
          className="absolute top-[11%] left-1/2 z-[1] h-[84cqh] -translate-x-1/2 group-hover:-translate-y-[2.5cqh]"
        />
      )}
    </>
  );
}

/** Every capture of a project, lead first. */
export function shotImages(shot: Shot): readonly string[] {
  if (shot.kind === "phones")
    return shot.screens?.length ? shot.screens : [shot.src];
  return [shot.src, ...(shot.screens ?? [])];
}

/**
 * A project's picture, shown the way it is used: web pages inside a minimal
 * browser window, apps as real phone screens. Projects without a capture
 * get their name set on the same stage.
 */
export function ProjectMedia({
  project,
  sizes = "(min-width: 1024px) 55vw, 100vw",
  priority,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
}) {
  const t = useTranslations();
  const shot = project.shot;

  if (!shot)
    return (
      <Stage label={t(`content.categories.${project.category}`)}>
        <span className="absolute inset-0 grid place-items-center px-6 text-center text-[12cqh] font-semibold tracking-[-0.05em]">
          {project.name}
        </span>
      </Stage>
    );

  const phones = shot.kind === "phones" && Boolean(shot.screens?.length);
  const alt = t(shot.kind === "phones" ? "gallery.phones" : "gallery.site", {
    name: project.name,
  });
  return (
    <Stage label={t(`content.shotSources.${shot.source}`)}>
      {phones ? (
        <PhonesShot screens={shotImages(shot)} alt={alt} priority={priority} />
      ) : (
        <BrowserShot
          shot={shot}
          alt={alt}
          url={project.live?.href}
          sizes={sizes}
          priority={priority}
        />
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#0d0c16] via-[#0d0c16]/70 to-transparent"
      />
    </Stage>
  );
}
