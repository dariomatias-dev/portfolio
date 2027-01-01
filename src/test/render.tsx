import { render, type RenderOptions } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactElement } from "react";

import { ContentProvider } from "@/components/content-provider";
import { getContent, serializeContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import pt from "@/messages/pt-BR.json";

export const messages = { en, "pt-BR": pt, es } as const;

/** Renders inside next-intl with the real messages of a locale (English by default). */
export function renderWithIntl(
  ui: ReactElement,
  { locale = "en", ...options }: RenderOptions & { locale?: Locale } = {},
) {
  return render(
    <NextIntlClientProvider
      locale={locale}
      messages={messages[locale]}
      timeZone="UTC"
    >
      <ContentProvider content={serializeContent(getContent(locale))}>
        {ui}
      </ContentProvider>
    </NextIntlClientProvider>,
    options,
  );
}

/** Makes `prefers-reduced-motion: reduce` match (or not) for the rest of the test. */
export function setReducedMotion(reduce: boolean) {
  const original = window.matchMedia;
  window.matchMedia = ((query: string) => ({
    ...original(query),
    matches: reduce && query.includes("prefers-reduced-motion"),
  })) as typeof window.matchMedia;
  return () => {
    window.matchMedia = original;
  };
}
