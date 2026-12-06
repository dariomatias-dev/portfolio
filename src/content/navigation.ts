import { profile } from "./profile";

/** Page sections in scroll order. Ids are the anchors; labels live in `sections.*` messages. */
export const sectionIds = [
  "about",
  "cycle",
  "projects",
  "stack",
  "journey",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];

/** Anchor of the top of the page, used by the logo and "back to top". */
export const TOP_ID = "top";

/** Public profiles, in display order. Brand names read the same in every locale. */
export const socials = [
  {
    id: "github",
    label: "GitHub",
    href: profile.github,
    handle: "dariomatias-dev",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: profile.linkedin,
    handle: "in/dariomatias-dev",
  },
  {
    id: "pubdev",
    label: "pub.dev",
    href: profile.pubdev,
    handle: "dariomatias-dev.com",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: profile.instagram,
    handle: "@dariomatias_dev",
  },
] as const;

export type SocialId = (typeof socials)[number]["id"];
