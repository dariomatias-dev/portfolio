"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { profile } from "@/content/profile";
import { languageTags } from "@/i18n/metadata";
import { hourIn, hoursAhead, isNight } from "@/lib/time";

/**
 * Live clock in Dário's timezone. Renders a stable placeholder on the server.
 * The tooltip tells visitors abroad how far ahead or behind he is, and
 * whether it is working hours there, so they know when to expect a reply.
 */
export function LocalTime({
  showPlace = true,
  prefix,
}: {
  showPlace?: boolean;
  prefix?: string;
}) {
  const t = useTranslations("localTime");
  const locale = useLocale();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 15_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  let title = t("title");
  let night = false;
  if (now) {
    night = isNight(hourIn(now, profile.timezone));
    const diff = hoursAhead(now, profile.timezone);
    const hours = Math.abs(diff);
    const relative =
      diff === 0
        ? t("sameZone")
        : diff > 0
          ? t("ahead", { hours })
          : t("behind", { hours });
    title = `${title}, ${relative}. ${night ? t("offHours") : t("workHours")}`;
  }

  const time = now
    ? new Intl.DateTimeFormat(languageTags[locale], {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: profile.timezone,
      }).format(now)
    : "--:--";

  return (
    <span
      className="inline-flex items-center gap-1.5 tabular-nums"
      title={title}
    >
      {prefix && <>{prefix} </>}
      {showPlace && <>{t("place")} ·</>}{" "}
      <time suppressHydrationWarning>{time}</time> GMT−3
      {now && (
        <span aria-hidden className="text-[0.85em] opacity-70">
          {night ? "☾" : "☀︎"}
        </span>
      )}
    </span>
  );
}
