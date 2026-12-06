import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Backdrop } from "@/components/backdrop";
import { Cursor } from "@/components/cursor";
import { Providers } from "@/components/providers";
import { TabTitle } from "@/components/tab-title";
import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { alternates, languageTags, openGraphLocales } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "metadata" });
  const { profile: localized } = getContent(locale);
  const title = `${profile.name} | ${localized.role}`;
  const description = t("description");

  return {
    metadataBase: new URL(profile.site),
    title: { default: title, template: `%s | ${profile.name}` },
    description,
    applicationName: profile.name,
    authors: [{ name: profile.fullName, url: profile.github }],
    creator: profile.fullName,
    keywords: t.raw("keywords") as string[],
    alternates: alternates("/", locale),
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => openGraphLocales[l]),
      url: alternates("/", locale).canonical,
      siteName: profile.name,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const viewport: Viewport = {
  themeColor: "#09090c",
  colorScheme: "dark",
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "layout" });

  return (
    <html lang={languageTags[locale]} className={geistSans.variable}>
      <body className="min-h-dvh">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider>
          <Backdrop />
          <Providers>{children}</Providers>
          <TabTitle />
        </NextIntlClientProvider>
        <Cursor />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
