import { useLocale } from "next-intl";
import { Suspense } from "react";

import { EasterEggs } from "@/components/easter-eggs";
import { Intro } from "@/components/intro";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LiveDataProvider } from "@/components/live-data";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Cycle } from "@/components/sections/cycle";
import { Hero } from "@/components/sections/hero";
import { OpenSource } from "@/components/sections/open-source";
import { Projects } from "@/components/sections/projects";
import { Quotes } from "@/components/sections/quotes";
import { Stack } from "@/components/sections/stack";
import { Timeline } from "@/components/sections/timeline";
import { Tape } from "@/components/tape";
import { getContent, type ProjectSlug } from "@/content";
import type { LiveData } from "@/lib/live-data";

/** Names on the second tape, before the contact. */
const tapeTechnologies = [
  "Next.js",
  "Flutter",
  "Spring Boot",
  "Go",
  "TypeScript",
  "PostgreSQL",
  "Docker",
];

/** The one-page site. Sections are added as they are ported. */
export function Home({
  live,
  initialProject,
}: {
  live: LiveData;
  /** Opens this project's details sheet (the project routes). */
  initialProject?: ProjectSlug;
}) {
  const { profile, cycle } = getContent(useLocale());

  return (
    <LiveDataProvider value={live}>
      <Intro name={profile.name} role={profile.role} />
      <EasterEggs />
      <Header />
      <main id="content" tabIndex={-1} className="outline-none">
        <Hero />
        <Suspense fallback={null}>
          <Tape words={cycle.map((p) => p.verb)} />
          <About />
          <Cycle />
          <Quotes />
          <Projects initialProject={initialProject} />
          <Stack />
          <OpenSource />
          <Timeline />
          <Tape words={tapeTechnologies} />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </LiveDataProvider>
  );
}
