import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { routing } from "@/i18n/routing";

const size = { width: 1200, height: 630 };

type Params = { locale: string };

async function localeOf(params: Params | Promise<Params>) {
  const { locale } = await params;
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}

export async function generateImageMetadata({
  params,
}: {
  params: Params | Promise<Params>;
}) {
  const locale = await localeOf(params);
  const t = await getTranslations({ locale, namespace: "og" });
  return [
    {
      id: "default",
      alt: t("alt", {
        name: profile.name,
        role: getContent(locale).profile.role,
      }),
      size,
      contentType: "image/png",
    },
  ];
}

/** Share card for the home page, in the page's language. */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<Params>;
}) {
  const locale = await localeOf(params);
  const t = await getTranslations({ locale, namespace: "og" });
  const { role } = getContent(locale).profile;
  const [first, last] = profile.name.split(" ");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#09090c",
        color: "#f1eff7",
        padding: 64,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 20,
          color: "#8b889b",
          textTransform: "uppercase",
        }}
      >
        <span style={{ color: "#a594ff" }}>
          {t("portfolio", { year: new Date().getFullYear() })}
        </span>
        <span>{t("place")}</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 168,
          fontWeight: 700,
          lineHeight: 0.86,
          letterSpacing: -10,
        }}
      >
        <span>{first}</span>
        <span
          style={{ display: "flex", paddingLeft: 180, alignItems: "flex-end" }}
        >
          {last}
          <span
            style={{
              width: 28,
              height: 28,
              background: "#a594ff",
              marginLeft: 8,
              marginBottom: 18,
            }}
          />
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
          color: "#c9c6d6",
        }}
      >
        <span>{role}</span>
        <span style={{ color: "#8b889b" }}>
          Next.js · Flutter · Spring Boot · Go
        </span>
      </div>
    </div>,
    size,
  );
}
