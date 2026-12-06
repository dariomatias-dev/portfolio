"use client";

import { useLocale, useTranslations } from "next-intl";

import { IconArrowUpRight } from "@/components/icons";
import { resumePath } from "@/lib/resume/path";
import { cn } from "@/lib/utils";

const LABELS = {
  default: "resume",
  short: "resumeShort",
  long: "resumeLong",
} as const;

/**
 * The résumé PDF in the page's language, opened in a new tab. The label
 * follows the room around it: `short` for the compact header line, `long`
 * where it sits next to other calls to action.
 */
export function ResumeLink({
  className,
  label = "default",
}: {
  className?: string;
  label?: keyof typeof LABELS;
}) {
  const t = useTranslations("common");
  return (
    <a
      href={resumePath(useLocale())}
      target="_blank"
      rel="noopener"
      className={cn(
        "group inline-flex items-center gap-1.5 text-soft transition-colors hover:text-fg",
        className,
      )}
    >
      {t(LABELS[label])}
      <IconArrowUpRight className="h-3 w-3" />{" "}
      <span className="sr-only">{t("opensInNewTab")}</span>
    </a>
  );
}
