"use client";

import { motion } from "motion/react";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useId } from "react";

import { locales } from "@/i18n/locales";
import { languageTags } from "@/i18n/metadata";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const names = {
  en: "English",
  "pt-BR": "Português (Brasil)",
  es: "Español",
} as const;

/**
 * Links to the current page in every locale. Links rather than buttons, so
 * switching works without JavaScript and crawlers can follow each version.
 */
export function LanguageSwitch({
  size = "sm",
  className,
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const t = useTranslations("languageSwitch");
  const current = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const pill = useId();

  return (
    <nav
      aria-label={t("label")}
      className={cn("relative inline-flex", className)}
    >
      <ul
        className={cn(
          "relative inline-flex items-center rounded-full border border-line bg-raised/50 p-0.5",
          size === "md" ? "h-9" : "h-7",
        )}
      >
        {locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale} className="h-full">
              <Link
                href={
                  { pathname, params } as Parameters<typeof Link>[0]["href"]
                }
                locale={locale}
                hrefLang={languageTags[locale]}
                lang={languageTags[locale]}
                aria-current={active ? "true" : undefined}
                title={names[locale]}
                className={cn(
                  "relative flex h-full items-center rounded-full font-medium tracking-[0.04em] uppercase transition-colors duration-300",
                  size === "md"
                    ? "px-3.5 text-[0.8125rem]"
                    : "px-2.5 text-[0.6875rem]",
                  active ? "text-bg" : "text-muted hover:text-fg",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={pill}
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden
                  />
                )}
                <span className="relative" aria-hidden>
                  {locale}
                </span>
                <span className="sr-only">{names[locale]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
