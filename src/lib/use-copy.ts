"use client";

import { useEffect, useState } from "react";

/**
 * Copies text and reports `copied` for a moment, for the confirm state.
 * Returns false when the clipboard is blocked, so callers can fall back.
 */
export function useCopy(ms = 2000) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), ms);
    return () => clearTimeout(t);
  }, [copied, ms]);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      return true;
    } catch {
      return false;
    }
  };
  return { copied, copy };
}
