"use client";

import {
  useEffect,
  useRef,
  type ComponentType,
  type RefAttributes,
} from "react";
import { ArrowDownIcon } from "./animated-icons/arrow-down";
import { ArrowLeftIcon } from "./animated-icons/arrow-left";
import { ArrowRightIcon } from "./animated-icons/arrow-right";
import { ArrowUpIcon } from "./animated-icons/arrow-up";
import { ArrowUpRightIcon } from "./animated-icons/arrow-up-right";
import { BoxIcon } from "./animated-icons/box";
import { CheckIcon } from "./animated-icons/check";
import { ClockIcon } from "./animated-icons/clock";
import { CopyIcon } from "./animated-icons/copy";
import { GithubIcon } from "./animated-icons/github";
import { InstagramIcon } from "./animated-icons/instagram";
import { LinkedinIcon } from "./animated-icons/linkedin";
import { MapPinIcon } from "./animated-icons/map-pin";
import { SearchIcon } from "./animated-icons/search";
import { SendIcon } from "./animated-icons/send";
import { XIcon } from "./animated-icons/x";

import type { SocialId } from "@/content/navigation";

type Handle = { startAnimation: () => void; stopAnimation: () => void };
type LibIcon = ComponentType<
  { size?: number; className?: string } & RefAttributes<Handle>
>;
type P = { className?: string };

/**
 * Wraps a lucide-animated icon so it plays when its interactive ancestor
 * (link, button, or an element marked `data-icon-host`) is hovered or focused.
 */
function useHostTrigger(
  wrap: React.RefObject<HTMLSpanElement | null>,
  handle: React.RefObject<Handle | null>,
) {
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const host =
      el.closest<HTMLElement>("[data-icon-host], a, button, label") ?? el;
    const start = () => handle.current?.startAnimation();
    const stop = () => handle.current?.stopAnimation();
    host.addEventListener("pointerenter", start);
    host.addEventListener("pointerleave", stop);
    host.addEventListener("focusin", start);
    host.addEventListener("focusout", stop);
    return () => {
      host.removeEventListener("pointerenter", start);
      host.removeEventListener("pointerleave", stop);
      host.removeEventListener("focusin", start);
      host.removeEventListener("focusout", stop);
    };
  }, [wrap, handle]);
}

function make(Icon: LibIcon, fallback: string, name: string) {
  function Wrapped({ className = fallback }: P) {
    const wrap = useRef<HTMLSpanElement>(null);
    const handle = useRef<Handle>(null);
    useHostTrigger(wrap, handle);
    return (
      <span
        ref={wrap}
        className={`inline-grid shrink-0 ${className}`}
        aria-hidden
      >
        <Icon
          ref={handle}
          size={24}
          className="grid h-full w-full [&_svg]:h-full [&_svg]:w-full [&_svg]:overflow-visible [&_svg]:[stroke-width:1.75]"
        />
      </span>
    );
  }
  Wrapped.displayName = name;
  return Wrapped;
}

export const IconArrowUpRight = make(
  ArrowUpRightIcon,
  "h-4 w-4",
  "IconArrowUpRight",
);
export const IconArrowRight = make(ArrowRightIcon, "h-4 w-4", "IconArrowRight");
export const IconArrowLeft = make(ArrowLeftIcon, "h-4 w-4", "IconArrowLeft");
export const IconArrowDown = make(ArrowDownIcon, "h-4 w-4", "IconArrowDown");
export const IconArrowUp = make(ArrowUpIcon, "h-4 w-4", "IconArrowUp");
export const IconMail = make(SendIcon, "h-5 w-5", "IconMail");
export const IconPin = make(MapPinIcon, "h-4 w-4", "IconPin");
export const IconClock = make(ClockIcon, "h-4 w-4", "IconClock");
export const IconGitHub = make(GithubIcon, "h-5 w-5", "IconGitHub");
export const IconLinkedIn = make(LinkedinIcon, "h-5 w-5", "IconLinkedIn");
export const IconInstagram = make(InstagramIcon, "h-5 w-5", "IconInstagram");
export const IconPackage = make(BoxIcon, "h-5 w-5", "IconPackage");
export const IconSearch = make(SearchIcon, "h-4 w-4", "IconSearch");
export const IconClose = make(XIcon, "h-4 w-4", "IconClose");

const CopyGlyph = make(CopyIcon, "h-4 w-4", "CopyGlyph");

/** Copy glyph that swaps to an animated check once `done` is true. */
export function IconCopy({
  className = "h-4 w-4",
  done = false,
}: P & { done?: boolean }) {
  const handle = useRef<Handle>(null);
  useEffect(() => {
    if (done) handle.current?.startAnimation();
  }, [done]);
  if (!done) return <CopyGlyph className={className} />;
  return (
    <span className={`inline-grid shrink-0 ${className}`} aria-hidden>
      <CheckIcon
        ref={handle}
        size={24}
        className="grid h-full w-full [&_svg]:h-full [&_svg]:w-full"
      />
    </span>
  );
}

export function socialIcon(id: SocialId, className?: string) {
  switch (id) {
    case "github":
      return <IconGitHub className={className} />;
    case "linkedin":
      return <IconLinkedIn className={className} />;
    case "instagram":
      return <IconInstagram className={className} />;
    case "pubdev":
      return <IconPackage className={className} />;
  }
}
