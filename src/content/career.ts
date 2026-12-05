import type { ExperienceData } from "./types";

/** Same company, two contracts, newest first. Dates are `YYYY-MM`; `null` means current. */
export const experience = {
  company: "Media4ALL Soluções em Tecnologia",
  short: "Media4ALL",
  skills: ["Flutter", "Dart", "REST", "Google Play"],
  phases: [
    {
      id: "contractor",
      start: "2026-03",
      end: null,
    },
    {
      id: "internship",
      start: "2024-03",
      end: "2026-02",
    },
  ],
} as const satisfies ExperienceData;

/** Years shown in the timeline, oldest first. */
export const timelineYears = ["2022", "2023", "2024", "2025", "2026"] as const;
