import { getTranslations, setRequestLocale } from "next-intl/server";

import { Home } from "@/components/home";
import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/i18n/locales";
import { getLiveData } from "@/lib/live-data";
import {
  graph,
  personNode,
  profilePageNode,
  websiteNode,
} from "@/lib/structured-data";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "metadata" });

  return (
    <>
      <JsonLd
        data={graph(
          websiteNode(locale),
          personNode(locale),
          profilePageNode(locale, t("description")),
        )}
      />
      <Home live={await getLiveData()} />
    </>
  );
}
