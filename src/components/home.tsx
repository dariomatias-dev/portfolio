import { useLocale } from "next-intl";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getContent } from "@/content";
import { TOP_ID } from "@/content/navigation";

/** The one-page site. Sections are added as they are ported. */
export function Home() {
  const { profile } = getContent(useLocale());

  return (
    <>
      <Header />
      <main id="content" tabIndex={-1} className="outline-none">
        <section
          id={TOP_ID}
          className="container-page flex min-h-dvh flex-col justify-center"
        >
          <h1 className="text-[clamp(2.75rem,8vw,6.5rem)] font-semibold tracking-[-0.055em]">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg text-soft">{profile.role}</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
