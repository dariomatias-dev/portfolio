import type { Locale } from "@/i18n/locales";

/** Address of the résumé PDF in a language. */
export const resumePath = (locale: Locale) => `/${locale}/resume.pdf`;
