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
};
