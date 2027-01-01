<strong>Language:</strong> English | <a href="architecture.es.md">Español</a> | <a href="architecture.pt-BR.md">Português (Brasil)</a>

# Architecture

A Next.js App Router site with one page per language. Projects open in a details sheet over it; each one also has its own address, which renders the same page with the sheet already open. Everything renders on the server from typed content; the client receives only the current language and hydrates the interactive parts.

## Layout

```text
.
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx           # fonts, providers, metadata, no-JS and print CSS
│   │   │   ├── page.tsx             # the home page
│   │   │   ├── projects/[slug]/     # a project: the home with its details sheet open
│   │   │   ├── resume.pdf/route.ts  # the résumé, rendered at build time
│   │   │   ├── og.png/route.tsx    # share image per language (projects have their own)
│   │   │   ├── not-found.tsx        # localized 404
│   │   │   ├── [...rest]/           # sends unknown paths to the localized 404
│   │   │   └── globals.css          # tokens, utilities, print rules
│   │   └── icon.svg, robots.ts, sitemap.ts
│   ├── components/
│   │   ├── sections/                # one file per home section (hero, about, cycle, ...)
│   │   ├── layout/                  # header and footer
│   │   ├── animated-icons/          # vendored icons, see its README
│   │   └── *.tsx                    # shared pieces: providers, intro, project sheet, ...
│   ├── content/
│   │   ├── *.ts                     # language-neutral data (ids, links, years, stacks)
│   │   ├── copy/<locale>.ts         # translated text for that data
│   │   └── resume/<locale>.ts       # résumé text
│   ├── messages/<locale>.json       # interface strings (next-intl)
│   ├── i18n/                        # locales, routing, request config, metadata helpers
│   ├── lib/                         # logic with no markup: live data, résumé, legacy URLs, ...
│   ├── test/                        # render helpers, mocks and fixtures for unit tests
│   └── proxy.ts                     # locale detection and redirects (next-intl)
├── e2e/                             # Playwright specs, one per section or concern
└── public/projects/                 # project screenshots
```

## Boundaries

- **Routes stay thin.** Files under `src/app` read params, build metadata and render a component from `src/components`. They hold no layout or copy.
- **Text never lives in components.** Interface strings come from `src/messages`; everything about the person and the projects comes from `src/content`. A component that needs a sentence takes it from one of the two.
- **`src/content` holds data only.** No React, no formatting. Neutral data and translated copy are joined by id in `getContent(locale)` ([`src/content/index.ts`](../src/content/index.ts)), and the type system makes every language provide every id.
- **`src/lib` holds logic with no markup**, so it can be unit tested without rendering and shared by the site, the résumé and the structured data.
- **Server first.** Pages, metadata, the résumé and share images run on the server. Only components that animate, listen to the pointer or keep state are client components.

## Content and languages

Content is split in two so translations cannot drift from the data:

| Kind                                 | Where                          | Example                              |
| ------------------------------------ | ------------------------------ | ------------------------------------ |
| Neutral data, same in every language | `src/content/*.ts`             | a project's slug, year, stack, links |
| Copy for that data                   | `src/content/copy/<locale>.ts` | the project's summary and features   |
| Interface strings                    | `src/messages/<locale>.json`   | button labels, headings, ARIA labels |

`ContentCopy` is keyed by the ids in the neutral data, so a missing or misspelled translation fails the type check. Unit tests in [`src/messages/messages.test.ts`](../src/messages/messages.test.ts) and [`src/content/content.test.ts`](../src/content/content.test.ts) also check key and placeholder parity.

Routing is [next-intl](https://next-intl.dev) with `localePrefix: "always"` and translated pathnames ([`src/i18n/routing.ts`](../src/i18n/routing.ts)). [`src/proxy.ts`](../src/proxy.ts) picks the language for `/` from the cookie or `Accept-Language`, and skips any path with a dot, so files are served as files.

**Decision: `dynamicParams = false` in the `[locale]` layout.** Without it, a request such as `/favicon.ico` matched `[locale]`, rendered the layout with an unknown language and answered 500. With it, only the three languages render and anything else is a plain 404.

## Shipping content to the browser

Client components read content through `useContent()` ([`src/components/content-provider.tsx`](../src/components/content-provider.tsx)), not by importing `getContent`. The layout passes only the current language's content from the server.

**Decision:** importing `getContent` in a client component bundled all three languages into the JavaScript. Passing one language cut the home page from 349 KB to 322 KB of gzipped JavaScript. Technology icons are components and cannot cross from server to client, so `serializeContent` drops them and the provider puts them back by id.

## Live data

[`src/lib/live-data.ts`](../src/lib/live-data.ts) fetches GitHub (profile, stars, latest push) and pub.dev (scores, versions) on the server, cached for one day.

- Every response is validated with Zod; any network, HTTP or shape failure returns `null`, and the section falls back to its static numbers. The page never fails because an API did.
- `GITHUB_TOKEN` is sent only to `api.github.com`, never to another host and never to the browser.

## Motion

- **Intro.** [`src/components/intro.tsx`](../src/components/intro.tsx) plays once per tab session (`sessionStorage`), lasts at least 2.1 s and leaves only after web fonts load (at most 3 s), so the hero type never reflows. The hero waits for it through a small external store ([`src/lib/intro.ts`](../src/lib/intro.ts)).
- **Smooth scrolling** uses Lenis, reachable through [`src/lib/lenis.ts`](../src/lib/lenis.ts) so the menu can pause it.
- **Reduced motion** turns off Lenis, the custom cursor and the counters, and shows every element in its final state.
- **Decision: the hero cut uses an explicit `strokeDasharray`.** Its lines use `vectorEffect="non-scaling-stroke"`, and Motion 15 draws `pathLength` on such lines with a different dash pattern than Motion 14. Animating the dash array directly keeps the original look on any Motion version.
- **Decision: split headings keep a non-breaking space inside each word.** Each word is an `inline-block`, where a normal trailing space collapses. `SplitHeading` ([`src/components/motion-primitives.tsx`](../src/components/motion-primitives.tsx)) appends ` `, which also decides where long titles wrap.
- **Decision: `detachSpaces` around rich text.** Browsers weigh line breaks per text node. [`src/lib/rich-text.ts`](../src/lib/rich-text.ts) moves the space before an emphasized span into its own node, so translated paragraphs wrap like hand-written JSX.

## Without JavaScript and in print

The layout defines one stylesheet for the page's final state (`FINAL_STATE_CSS` in [`src/app/[locale]/layout.tsx`](../src/app/[locale]/layout.tsx)) and uses it twice: inside `<noscript>` and as `<style media="print">`. Elements opt in with markers:

| Marker               | Effect                                                  |
| -------------------- | ------------------------------------------------------- |
| `data-nojs="hide"`   | hidden without JavaScript (things that need it to work) |
| `data-nojs="show"`   | shown without JavaScript (fallbacks)                    |
| `data-nojs="settle"` | animation start state removed                           |
| `data-nojs="reveal"` | visible even if it waits for the intro                  |
| `data-print-hide`    | left out of print (decorative bands, sticky rails)      |

The home page avoids `<Suspense>`: streamed content arrives in a hidden container that only JavaScript moves into place.

## Résumé, metadata and old addresses

- **Résumé.** [`src/app/[locale]/resume.pdf/route.ts`](../src/app/[locale]/resume.pdf/route.ts) renders a PDF per language at build time with `@react-pdf/renderer`, from [`src/lib/resume`](../src/lib/resume) and [`src/content/resume`](../src/content/resume).
- **Metadata.** Canonical, `hreflang` and `x-default` links come from [`src/i18n/metadata.ts`](../src/i18n/metadata.ts); the sitemap lists every language. Structured data ([`src/lib/structured-data.ts`](../src/lib/structured-data.ts)) is one `@graph` per page linked by `@id`, with `<` escaped.
- **Decision: share images are `og.png` route handlers, not `opengraph-image` files.** Next.js does not render those files at build time when they use `generateImageMetadata` under dynamic segments, so every request would draw the image again.
- **Old addresses.** [`src/lib/legacy.ts`](../src/lib/legacy.ts) redirects `/cv.pdf` to the résumé in the reader's language (307, since it depends on the request) and rewrites the old section anchors on load.

## Pinned versions

Every dependency in [`package.json`](../package.json) is pinned to an exact version and changes only through a pull request that CI has run against. Two are held below their latest major, and [`.github/dependabot.yml`](../.github/dependabot.yml) ignores their major updates:

| Package       | Held at | Why                                                                    | Removed when                              |
| ------------- | ------- | ---------------------------------------------------------------------- | ----------------------------------------- |
| `typescript`  | 6.0.x   | `typescript-eslint` 8.74 accepts `<6.1.0`; above it, `pnpm lint` fails | `typescript-eslint` supports TypeScript 7 |
| `@types/node` | 26.x    | Must match the Node.js the site runs on (`.nvmrc`, `engines`)          | the site moves to the next Node.js LTS    |

`next` and `eslint-config-next` always share a version. Before upgrading Next.js, read its notes and the docs bundled in `node_modules/next/dist/docs/`: this major line has renamed file conventions before (`middleware.ts` became `proxy.ts`).
