import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { routing } from "@/i18n/routing";

const size = { width: 1200, height: 630 };
const sparkle =
  "M50 0 C53 30 70 47 100 50 C70 53 53 70 50 100 C47 70 30 53 0 50 C30 47 47 30 50 0 Z";

type Params = { locale: string; slug: string };

async function projectOf(params: Params | Promise<Params>) {
  const { locale: requested, slug } = await params;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const { projects } = getContent(locale);
  const project = projects.find((p) => p.slug === slug) ?? projects[0]!;
  return { locale, project, index: projects.indexOf(project) + 1 };
}

export async function generateImageMetadata({
  params,
}: {
  params: Params | Promise<Params>;
}) {
  const { locale, project } = await projectOf(params);
  const t = await getTranslations({ locale, namespace: "og" });
  return [
    {
      id: "default",
      alt: t("projectAlt", { project: project.name, name: profile.name }),
      size,
      contentType: "image/png",
    },
  ];
}

/** Share card for a project, in the page's language. */
export default async function Image({ params }: { params: Promise<Params> }) {
  const { locale, project: p, index } = await projectOf(params);
  const t = await getTranslations({ locale, namespace: "content" });
  const nameSize = p.name.length > 14 ? 104 : 132;
  const summary =
    p.summary.length > 140
      ? `${p.summary.slice(0, 137).trimEnd()}...`
      : p.summary;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#09090c",
        color: "#f1eff7",
        fontFamily: "sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -220,
          top: -260,
          width: 820,
          height: 820,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(165,148,255,0.38) 0%, rgba(59,51,120,0.25) 40%, rgba(9,9,12,0) 70%)",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: -90,
          fontSize: 420,
          fontWeight: 700,
          letterSpacing: -30,
          color: "rgba(241,239,247,0.05)",
          display: "flex",
        }}
      >
        {String(index).padStart(2, "0")}
      </div>
      <svg
        width="140"
        height="140"
        viewBox="0 0 100 100"
        style={{ position: "absolute", right: 120, top: 110 }}
      >
        <path d={sparkle} fill="#a594ff" />
      </svg>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 24,
          }}
        >
          <span
            style={{
              display: "flex",
              padding: "6px 16px",
              borderRadius: 999,
              background: "linear-gradient(90deg, #a594ff, #d9d3ff)",
              color: "#09090c",
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {t(`categories.${p.category}`)}
          </span>
          <span style={{ color: "#8b889b" }}>
            {p.kind} · {p.year}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: nameSize,
              fontWeight: 700,
              letterSpacing: -6,
              lineHeight: 0.95,
            }}
          >
            {p.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 28,
              color: "#c9c6d6",
              maxWidth: 900,
              lineHeight: 1.35,
            }}
          >
            {summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            {p.stack.slice(0, 5).map((s) => (
              <span
                key={s}
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  borderRadius: 999,
                  border: "1px solid rgba(241,239,247,0.18)",
                  color: "#c9c6d6",
                }}
              >
                {s}
              </span>
            ))}
          </div>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#8b889b",
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                background: "#a594ff",
                display: "flex",
              }}
            />
            {profile.name}
          </span>
        </div>
      </div>
    </div>,
    size,
  );
}
