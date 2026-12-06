"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { useEffect } from "react";

import { TOP_ID } from "@/content/navigation";
import { introStore, useIntroDone } from "@/lib/intro";
import { upgradeLegacyHash } from "@/lib/legacy";
import { lenisRef } from "@/lib/lenis";

/**
 * Brings back the section named in the URL hash once the intro has left, when
 * the browser's own jump was lost and the page is still at the top. A page
 * that has already moved, by that jump or by the reader, is left where it is.
 * Returns false while the target has no layout yet (streamed content still on
 * its way), so the caller can try again.
 */
export function restoreHashTarget() {
  upgradeLegacyHash();
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return true;
  if (target.getClientRects().length === 0 || !target.offsetHeight)
    return false;
  if (window.scrollY > 0) return true;
  const top = target.getBoundingClientRect().top;
  if (Math.abs(top) >= 120) lenisRef.jump(top + window.scrollY - 24);
  return true;
}

/** Smooth scrolling and motion defaults. Both respect `prefers-reduced-motion`. */
export function Providers({ children }: { children: React.ReactNode }) {
  const introDone = useIntroDone();

  useEffect(() => {
    if (!introDone) return;
    lenisRef.start();
    const giveUp = performance.now() + 5000;
    let frame = requestAnimationFrame(function wait() {
      const ready =
        !document.querySelector("[data-intro]") && restoreHashTarget();
      if (!ready && performance.now() < giveUp)
        frame = requestAnimationFrame(wait);
    });
    return () => cancelAnimationFrame(frame);
  }, [introDone]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.set(lenis);
    if (!introStore.isDone() && document.querySelector("[data-intro]"))
      lenis.stop();
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const id = anchor?.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector<HTMLElement>(id);
      if (!target) return;
      event.preventDefault();
      lenis.start();
      lenis.scrollTo(target, {
        offset: id === `#${TOP_ID}` ? 0 : -24,
        force: true,
      });
      history.replaceState(null, "", id);
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
      lenis.destroy();
      lenisRef.set(null);
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
