import { useLocale } from "next-intl";

import { Intro } from "@/components/intro";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { getContent } from "@/content";

/** The one-page site. Sections are added as they are ported. */
export function Home() {
  const { profile } = getContent(useLocale());

  return (
    <>
      <Intro name={profile.name} role={profile.role} />
      <Header />
      <main id="content" tabIndex={-1} className="outline-none">
        <Hero />
      </main>
      <Footer />
    </>
  );
}
