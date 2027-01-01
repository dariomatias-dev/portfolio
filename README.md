<br>
<div align="center">
  <img src="https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
</div>
<div align="center">
  <a href="https://github.com/dariomatias-dev/portfolio/actions/workflows/ci.yml"><img src="https://github.com/dariomatias-dev/portfolio/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <img src="https://img.shields.io/badge/node-%3E%3D26-339933" alt="Node: >=26">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="License: MIT"></a>
</div>
<br>

<p align="center">
  <strong>English</strong> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a>
</p>

<h1 align="center">Portfolio</h1>

<p align="center">
  Portfolio of Dário Matias, full cycle developer: web, mobile and backend, from understanding the problem to keeping the product alive.
  <br>
  <a href="#about-the-project"><strong>Explore the docs »</strong></a>
  <br>
  <br>
  <a href="https://dariomatias.dev">View Live Version</a> ·
  <a href="https://github.com/dariomatias-dev/portfolio/issues">Report Bug</a>
</p>

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Content](#content)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Testing](#testing)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Security](#security)
- [License](#license)
- [Author](#author)

## About the Project

This is where I present my work as a full cycle developer: someone who follows a product from understanding the problem to evolving it after launch, across web, mobile and backend. That is why the site shows not only the results, but also how I get to them.

Everything is on a single page:

- who I am and how I work, step by step;
- the projects I have built, with screenshots, technologies and, for the main ones, the path from the problem to the result;
- the technologies I use and the projects where each one appears;
- my open source packages, with numbers updated every day from GitHub and pub.dev;
- my career so far and how to get in touch.

Since visitors may speak English, Portuguese or Spanish, all content exists in the three languages. Each language comes from a single source, so the site and the PDF résumé always say the same thing.

## Features

- Available in English, Portuguese and Spanish, with translated addresses such as `/en/projects/<slug>`, `/pt-BR/projetos/<slug>` and `/es/proyectos/<slug>`.
- A PDF résumé in each language, at `/<locale>/resume.pdf`.
- Accessible with a keyboard and screen readers, checked with axe on every change.
- Open source numbers taken from GitHub and pub.dev. If either is down, the site still shows everything.
- Works without JavaScript and prints cleanly, with all content visible.
- Respects reduced motion: no smooth scrolling, custom cursor or animated counters.
- Ready for search engines and social networks: structured data, a sitemap with every language and a share image for each page.
- Links from the previous version, such as `/cv.pdf` and the old section links, still lead to the right place.

## Content

| What                                        | Where                        |
| ------------------------------------------- | ---------------------------- |
| Profile, links and contact                  | `src/content/profile.ts`     |
| Projects, career, technologies, open source | `src/content/*.ts`           |
| Localized copy of those modules             | `src/content/copy/`          |
| Résumé                                      | `src/content/resume/`        |
| Interface strings                           | `src/messages/<locale>.json` |
| Languages and translated paths              | `src/i18n/routing.ts`        |

Every language must have the same keys; the type check and the unit tests fail when a translation is missing.

## Tech Stack

| Role       | Choice                                                  |
| ---------- | ------------------------------------------------------- |
| Framework  | Next.js 16 (App Router), React 19, TypeScript           |
| Languages  | next-intl                                               |
| Styling    | Tailwind CSS 4                                          |
| Motion     | Motion, Lenis                                           |
| Résumé     | @react-pdf/renderer                                     |
| Validation | Zod                                                     |
| Testing    | Vitest, Testing Library, Playwright, axe, Lighthouse CI |
| Tooling    | pnpm, ESLint, Prettier, Husky, lint-staged, commitlint  |

## Architecture

Routes in `src/app/[locale]` stay thin and render components from `src/components`. Text never lives in components: interface strings come from `src/messages`, and everything about the person and the projects comes from `src/content`, where language-neutral data and translated copy are joined by id. The server renders every page and sends the browser only the current language. See [docs/architecture.md](docs/architecture.md) for the layout, the boundaries and the decisions behind them.

## Getting Started

### Prerequisites

- Node.js 26 (version in `.nvmrc`)
- pnpm

### Installation

```bash
git clone https://github.com/dariomatias-dev/portfolio.git
cd portfolio
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

`GITHUB_TOKEN` in `.env.local` is optional. Without it, the GitHub API allows 60 requests per hour, which is enough for local work; a token with no scopes raises the limit.

## Scripts

| Command                 | Description                                          |
| ----------------------- | ---------------------------------------------------- |
| `pnpm dev`              | Starts the development server                        |
| `pnpm build`            | Builds for production                                |
| `pnpm start`            | Serves the production build                          |
| `pnpm lint`             | Runs ESLint                                          |
| `pnpm typecheck`        | Checks types                                         |
| `pnpm format`           | Formats with Prettier                                |
| `pnpm test`             | Runs the unit tests                                  |
| `pnpm test:coverage`    | Runs the unit tests with coverage                    |
| `pnpm test:e2e:install` | Installs the Chromium used by Playwright             |
| `pnpm test:e2e`         | Runs the end-to-end tests against a production build |
| `pnpm test:lighthouse`  | Checks the Lighthouse budget on a production build   |

## Testing

| Type       | Command                | What it checks                                                        |
| ---------- | ---------------------- | --------------------------------------------------------------------- |
| Unit       | `pnpm test:coverage`   | Components, content and helpers; at least 80% coverage per file       |
| End to end | `pnpm test:e2e`        | Every section on desktop and a Pixel 7, with axe accessibility scans  |
| Lighthouse | `pnpm test:lighthouse` | Scores, Core Web Vitals and size budget, as set in `lighthouserc.cjs` |

The end-to-end and Lighthouse runs need `pnpm build` first and `pnpm test:e2e:install` once. CI runs all of them, plus lint, types, formatting and commit messages, on every pull request.

## Deployment

[dariomatias.dev](https://dariomatias.dev) runs on Vercel and deploys `main` to production; every pull request gets a preview.

Releases are tagged by hand as `vX.Y.Z`, following SemVer.

| Variable       | Required | Purpose                                                              |
| -------------- | -------- | -------------------------------------------------------------------- |
| `GITHUB_TOKEN` | no       | Raises the GitHub API rate limit for the live stats; needs no scopes |

## Documentation

| Document                                     | Covers                                                                     |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| [docs/architecture.md](docs/architecture.md) | Layout, boundaries, content flow, motion, no-JS, print and pinned versions |
| [docs/security.md](docs/security.md)         | Scope and how to report a vulnerability                                    |

## Security

Found a vulnerability? Please do not open a public issue. See [docs/security.md](docs/security.md) for how to report it privately.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.

## Author

Developed by **Dário Matias**:

- **Portfolio**: [dariomatias.dev](https://dariomatias.dev)
- **GitHub**: [dariomatias-dev](https://github.com/dariomatias-dev)
- **Email**: [dariomatias.dev@gmail.com](mailto:dariomatias.dev@gmail.com)
- **Instagram**: [@dariomatias_dev](https://instagram.com/dariomatias_dev)
- **LinkedIn**: [linkedin.com/in/dariomatias-dev](https://linkedin.com/in/dariomatias-dev)
