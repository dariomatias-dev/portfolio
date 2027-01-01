import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { routing } from "@/i18n/routing";
import { shareImageSize } from "@/lib/share-image";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Share card for the home page, in the page's language. */
export async function GET(
  _: Request,
  { params }: RouteContext<"/[locale]/og.png">,
) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale))
    return new Response(null, { status: 404 });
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
    shareImageSize,
  );
}
