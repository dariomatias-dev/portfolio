import type { PackageData, ReferenceData } from "./types";

export const packages = [
  {
    name: "scroll_infinity",
    title: "Scroll Infinity",
    registry: "pub.dev",
    lang: "Flutter",
    repo: "https://github.com/dariomatias-dev/scroll_infinity",
    href: "https://pub.dev/packages/scroll_infinity",
  },
  {
    name: "flutter_syntax_highlighter",
    title: "Syntax Highlighter",
    registry: "pub.dev",
    lang: "Flutter",
    repo: "https://github.com/dariomatias-dev/flutter_syntax_highlighter",
    href: "https://pub.dev/packages/flutter_syntax_highlighter",
  },
  {
    name: "go-validators",
    title: "Go Validators",
    registry: "pkg.go.dev",
    lang: "Go",
    repo: "https://github.com/dariomatias-dev/go-validators",
    href: "https://pkg.go.dev/github.com/dariomatias-dev/go-validators",
  },
] as const satisfies readonly PackageData[];

export const references = [
  {
    name: "academic_planner_app",
    title: "Academic Planner",
    href: "https://github.com/dariomatias-dev/academic_planner_app",
  },
  {
    name: "flutter_http_architecture",
    title: "HTTP Architecture",
    href: "https://github.com/dariomatias-dev/flutter_http_architecture",
  },
  {
    name: "flutter_result",
    title: "Flutter Result",
    href: "https://github.com/dariomatias-dev/flutter_result",
  },
  {
    name: "flutter_navigation",
    title: "Flutter Navigation",
    href: "https://github.com/dariomatias-dev/flutter_navigation",
  },
  {
    name: "flutter_i18n_architecture",
    title: "i18n Architecture",
    href: "https://github.com/dariomatias-dev/flutter_i18n_architecture",
  },
  {
    name: "materials",
    title: "Materials",
    href: "https://github.com/dariomatias-dev/materials",
  },
] as const satisfies readonly ReferenceData[];
