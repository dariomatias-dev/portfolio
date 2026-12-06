"use client";

import { useTranslations } from "next-intl";

import { useFormatDate, useRepoStat } from "@/components/live-data";
import { cn } from "@/lib/utils";

/** Small star glyph for repository metrics. */
export const Star = () => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
    <path
      d="M8 1.5l1.9 4.1 4.4.5-3.3 3 .9 4.4L8 11.3 4.1 13.5l.9-4.4-3.3-3 4.4-.5L8 1.5Z"
      fill="currentColor"
    />
  </svg>
);

/** "★ 4 · updated on Sep 29, 2026" for a project with a public repository. */
export function RepoMeta({
  repo: url,
  className,
}: {
  repo?: string;
  className?: string;
}) {
  const t = useTranslations("projects");
  const formatDate = useFormatDate();
  const repo = useRepoStat(url);
  if (!repo) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs text-muted",
        className,
      )}
    >
      <span className="inline-flex items-center gap-1 text-soft">
        <Star />
        <span className="tabular-nums">{repo.stars}</span>
        <span className="sr-only">{t("stars")}</span>
      </span>
      <span aria-hidden>·</span>
      <span>{t("updated", { date: formatDate(repo.pushedAt) })}</span>
    </span>
  );
}
