import { useSyncExternalStore } from "react";

/**
 * Tiny external store so the hero and the header mark can wait for the intro
 * curtain to lift. The server snapshot is `false`: nothing enters before the
 * intro has run (or been skipped) on the client.
 */
let done = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const introStore = {
  finish() {
    if (done) return;
    done = true;
    listeners.forEach((l) => l());
  },
  isDone: () => done,
  /** Puts the store back to its first state. For tests. */
  reset() {
    done = false;
  },
};

export function useIntroDone() {
  return useSyncExternalStore(subscribe, introStore.isDone, () => false);
}
