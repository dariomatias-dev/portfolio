/** Identity and links that read the same in every locale. */
export const profile = {
  name: "Dário Matias",
  fullName: "Dário Matias Sales",
  email: "dariomatias.dev@gmail.com",
  timezone: "America/Fortaleza",
  site: "https://dariomatias-dev.com",
  github: "https://github.com/dariomatias-dev",
  linkedin: "https://www.linkedin.com/in/dariomatias-dev/",
  pubdev: "https://pub.dev/publishers/dariomatias-dev.com/packages",
  instagram: "https://www.instagram.com/dariomatias_dev/",
} as const;

/** `mailto:` link with a subject, so messages from the site are easy to spot. */
export const mailto = (subject: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
