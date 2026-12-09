"use client";

import { useEffect, useRef } from "react";

/**
 * Live match for a media query, kept in a ref so scroll-linked transforms can
 * read it on every frame without re-rendering. Starts as `true` on the server
 * and before the first effect, matching the wide layout.
 */
export function useMediaRef(query: string) {
  const matches = useRef(true);
  useEffect(() => {
    const list = window.matchMedia(query);
    const sync = () => {
      matches.current = list.matches;
    };
    sync();
    list.addEventListener("change", sync);
    return () => list.removeEventListener("change", sync);
  }, [query]);
  return matches;
}
