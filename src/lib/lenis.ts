import type Lenis from "lenis";

/** Shared handle so overlays can pause smooth scrolling while open. */
let instance: Lenis | null = null;

export const lenisRef = {
  set(l: Lenis | null) {
    instance = l;
  },
  stop() {
    instance?.stop();
  },
  start() {
    instance?.start();
  },
  /**
   * Jumps straight to a scroll position, keeping Lenis in step with it. Lenis
   * measures the page first, as streamed content may have grown it.
   */
  jump(top: number) {
    if (!instance) return window.scrollTo({ top, behavior: "instant" });
    instance.resize();
    instance.scrollTo(top, { immediate: true, force: true });
  },
};
