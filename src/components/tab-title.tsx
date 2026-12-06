"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { profile } from "@/content/profile";

/** A quiet goodbye in the tab while the visitor is elsewhere; restored on return. */
export function TabTitle() {
  const t = useTranslations("eggs");
  const away = t("away", { name: profile.name });

  useEffect(() => {
    let saved = document.title;
    let timer: number | undefined;
    const onChange = () => {
      if (document.hidden) {
        saved = document.title;
        timer = window.setTimeout(() => (document.title = away), 1500);
      } else {
        clearTimeout(timer);
        document.title = saved;
      }
    };
    document.addEventListener("visibilitychange", onChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onChange);
    };
  }, [away]);

  return null;
}
