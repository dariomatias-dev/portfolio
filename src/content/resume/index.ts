import type { Locale } from "@/i18n/locales";

import type { ProjectSlug } from "../types";
import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt-BR";

export type { ResumeCopy, ResumeProject } from "./types";

/** Projects on the résumé, in order. ElevaSign is covered under experience. */
export const resumeProjects = [
  "my-commerce",
  "go-pkg",
  "adilson-hair-stylist",
  "sql-studio",
  "zenite",
  "avero",
  "mac-docs",
  "music-app",
  "flutter-guide",
] as const satisfies readonly ProjectSlug[];

const copies = { en, "pt-BR": pt, es } as const;

export const getResumeCopy = (locale: Locale) => copies[locale];
