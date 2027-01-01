import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Backdrop } from "@/components/backdrop";
import { ContentProvider } from "@/components/content-provider";
import { Cursor } from "@/components/cursor";
import { Providers } from "@/components/providers";
import { TabTitle } from "@/components/tab-title";
import { getContent, serializeContent } from "@/content";
import { profile } from "@/content/profile";
import { alternates, languageTags, openGraphLocales } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";
import { shareImage } from "@/lib/share-image";

import "./globals.css";

/**
 * Every entrance at its last frame. Without JavaScript nothing animates in,
 * and on paper whatever was never scrolled into view would stay hidden; this
 * applies to both, along with hiding the intro and unlocking the scroll.
 */
const FINAL_STATE_CSS = `
[data-intro]{display:none!important}
html{overflow:auto!important}
[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}
[style*="clip-path:inset"],[style*="clip-path: inset"]{clip-path:none!important}
[data-cursor-ring],[data-nojs=hide]{display:none!important}
[data-nojs=settle]{transform:none!important}
[data-nojs=reveal]{visibility:visible!important}
[data-nojs=show]{position:static!important;width:auto!important;height:auto!important;margin:0!important;overflow:visible!important;clip:auto!important;clip-path:none!important;white-space:normal!important}
img[data-loaded=false]{opacity:1!important;filter:none!important;transform:none!important}
`;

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
  const og = await getTranslations({ locale, namespace: "og" });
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
      images: shareImage(
        `/${locale}`,
        og("alt", { name: profile.name, role: localized.role }),
      ),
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
          <ContentProvider content={serializeContent(getContent(locale))}>
            <Backdrop />
            <Providers>{children}</Providers>
            <TabTitle />
          </ContentProvider>
        </NextIntlClientProvider>
        <Cursor />
        <div className="grain" aria-hidden />
        <noscript>
          <style>{FINAL_STATE_CSS}</style>
        </noscript>
        <style media="print">{FINAL_STATE_CSS}</style>
      </body>
    </html>
  );
}
