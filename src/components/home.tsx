import { useLocale } from "next-intl";

import { getContent } from "@/content";

/** Placeholder home until the sections are ported. */
export function Home() {
  const { profile } = getContent(useLocale());

  return (
    <main id="content">
      <h1>{profile.name}</h1>
      <p>{profile.role}</p>
    </main>
  );
}
