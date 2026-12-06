import { hasLocale } from "next-intl";

import { routing } from "@/i18n/routing";
import { getLiveData } from "@/lib/live-data";
import { resumeResponse } from "@/lib/resume/render";

export const dynamic = "force-static";
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** The résumé in the route's language, built from the same content as the site. */
export async function GET(
  _: Request,
  { params }: RouteContext<"/[locale]/resume.pdf">,
) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale))
    return new Response(null, { status: 404 });
  const live = await getLiveData().catch(() => ({ repos: {}, packages: {} }));
  return resumeResponse(locale, live);
}
