import { useLocale } from "next-intl";
import { Suspense } from "react";

import { Intro } from "@/components/intro";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LiveDataProvider } from "@/components/live-data";
import { About } from "@/components/sections/about";
import { Cycle } from "@/components/sections/cycle";
import { Hero } from "@/components/sections/hero";
import { Tape } from "@/components/tape";
import { getContent } from "@/content";
import type { LiveData } from "@/lib/live-data";

/** The one-page site. Sections are added as they are ported. */
export function Home({ live }: { live: LiveData }) {
  const { profile, cycle } = getContent(useLocale());

  return (
    <LiveDataProvider value={live}>
      <Intro name={profile.name} role={profile.role} />
      <Header />
      <main id="content" tabIndex={-1} className="outline-none">
        <Hero />
        <Suspense fallback={null}>
          <Tape words={cycle.map((p) => p.verb)} />
          <About />
          <Cycle />
        </Suspense>
      </main>
      <Footer />
    </LiveDataProvider>
  );
}
