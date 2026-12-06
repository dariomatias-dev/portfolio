import type { ExperiencePhaseId, ProjectSlug, TechLayer } from "../types";

/** A project as a résumé entry: one sentence on what it is, then results. */
export type ResumeProject = { desc: string; points: readonly string[] };

/** Everything the PDF says that the site does not, in one language. */
export type ResumeCopy = {
  filename: string;
  title: string;
  label: string;
  keywords: string;
  areas: string;
  summary: readonly [string, string];
  sections: {
    summary: string;
    experience: string;
    education: string;
    skills: string;
    journey: string;
    projects: string;
    openSource: string;
  };
  experience: {
    product: string;
    roles: Record<ExperiencePhaseId, readonly string[]>;
  };
  education: {
    degree: string;
    institution: string;
    note: string;
  };
  skills: Record<TechLayer, string> & {
    practices: string;
    practicesList: string;
  };
  technologies: string;
  present: string;
  period: string;
  updated: string;
  page: string;
  quality: string;
  unavailable: string;
  projects: Partial<Record<ProjectSlug, ResumeProject>>;
};
