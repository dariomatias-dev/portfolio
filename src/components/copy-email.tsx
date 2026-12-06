"use client";

import { useTranslations } from "next-intl";

import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { useCopy } from "@/lib/use-copy";

import { IconCopy } from "./icons";

/**
 * Small "copy email" control for places where the address is only a mailto
 * link. Many visitors have no mail client set up, so copying is often the
 * faster path. Confirms visually and to screen readers. When the clipboard
 * is blocked, the mailto link next to it still works.
 */
export function CopyEmail({ className }: { className?: string }) {
  const t = useTranslations("copyEmail");
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => copy(profile.email)}
      aria-label={
        copied ? t("copiedLabel") : t("copyLabel", { email: profile.email })
      }
      title={copied ? t("copied") : t("copyTitle")}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full border border-line-strong px-3 text-xs transition-colors hover:border-fg",
        copied ? "text-accent" : "text-soft",
        className,
      )}
    >
      <IconCopy done={copied} className="h-3.5 w-3.5" />
      {copied ? t("copied") : t("copy")}
      <span className="sr-only" aria-live="polite">
        {copied ? t("announcement") : ""}
      </span>
    </button>
  );
}
