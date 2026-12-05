import type { TechLayer } from "./types";

/** Areas of work, in display order. */
export const areas = [
  {
    id: "web",
    index: "01",
  },
  {
    id: "mobile",
    index: "02",
  },
  {
    id: "backend",
    index: "03",
  },
  {
    id: "oss",
    index: "04",
  },
] as const;

/** Full-cycle phases, in order. Each one is backed by public work on GitHub. */
export const cyclePhases = [
  "understand",
  "design",
  "build",
  "validate",
  "ship",
  "evolve",
] as const;

/** Technology layers with the stack shown for each, in display order. */
export const layers = [
  {
    id: "interface",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "mobile",
    items: ["Flutter", "Dart", "Riverpod", "go_router", "Drift"],
  },
  {
    id: "services",
    items: ["Java", "Spring Boot", "Go", "Node.js", "NestJS", "Gin", "REST"],
  },
  {
    id: "data",
    items: [
      "PostgreSQL",
      "SQLite",
      "MySQL",
      "Redis",
      "MongoDB",
      "Prisma",
      "sqlc",
    ],
  },
  {
    id: "infra",
    items: ["Docker", "Git", "GitHub Actions", "Linux", "Vitest", "Playwright"],
  },
] as const satisfies readonly { id: TechLayer; items: readonly string[] }[];

/** Headline numbers. `live` marks values replaced by live data when available. */
export const stats = [
  {
    id: "experienceYears",
    value: 2,
    suffix: "+",
  },
  {
    id: "publishedApps",
    value: 2,
    suffix: "",
  },
  {
    id: "packages",
    value: 3,
    suffix: "",
  },
  {
    id: "repositories",
    value: 59,
    suffix: "",
    live: "repos",
  },
] as const;
