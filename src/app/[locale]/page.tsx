import { setRequestLocale } from "next-intl/server";

import { Home } from "@/components/home";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Parameters<typeof setRequestLocale>[0]);

  return <Home />;
}
