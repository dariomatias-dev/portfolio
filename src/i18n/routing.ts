import { defineRouting } from "next-intl/routing";

import { defaultLocale, locales } from "./locales";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/projects/[slug]": {
      en: "/projects/[slug]",
      "pt-BR": "/projetos/[slug]",
      es: "/proyectos/[slug]",
    },
  },
});

export type Pathname = keyof typeof routing.pathnames;
