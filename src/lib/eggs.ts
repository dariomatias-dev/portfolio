import { useSyncExternalStore } from "react";

/**
 * Easter egg state: whether the blueprint mode (Konami code) is on. A tiny external store, so the hero,
 * the header and the overlay react without prop drilling.
 */
export type EggState = { konami: boolean };

const INITIAL: EggState = { konami: false };
let state = INITIAL;
const listeners = new Set<() => void>();
const emit = (next: Partial<EggState>) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useEggs() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  );
}

/** The Konami code, matched against the last keys pressed. */
export const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
] as const;

export const toggleKonami = () => emit({ konami: !state.konami });

/** Puts the store back to its first state. For tests. */
export function resetEggs() {
  state = INITIAL;
}
