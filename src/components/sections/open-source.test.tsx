import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LiveDataProvider } from "@/components/live-data";
import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { locales } from "@/i18n/locales";
import type { LiveData } from "@/lib/live-data";
import { messages, renderWithIntl } from "@/test/render";

import { OpenSource, OssSummary, PackageBadge } from "./open-source";

const { packages, references } = getContent("en");
const [flutterPkg, , goPkg] = packages;

const live: LiveData = {
  repos: {
    [goPkg!.repo.toLowerCase()]: { stars: 7, pushedAt: "2026-11-02T10:00:00Z" },
    [references[0]!.href.toLowerCase()]: {
      stars: 5,
      pushedAt: "2026-10-01T10:00:00Z",
    },
  },
  packages: {
    [flutterPkg!.name]: {
      points: 160,
      maxPoints: 160,
      likes: 12,
      downloads30d: 1500,
      version: "2.1.0",
    },
    [packages[1]!.name]: {
      points: 150,
      maxPoints: 160,
      likes: 3,
      downloads30d: 200,
    },
  },
};

const withLive = (ui: React.ReactElement, value: LiveData = live) => (
  <LiveDataProvider value={value}>{ui}</LiveDataProvider>
);

const summary = () =>
  within(screen.getByRole("definition", { hidden: false }).closest("dl")!);

describe("OpenSource", () => {
  it.each(locales)("presents the packages and references in %s", (locale) => {
    const t = messages[locale].openSource;
    const content = getContent(locale);
    renderWithIntl(<OpenSource />, { locale });

    expect(
      screen.getByRole("heading", { level: 2, name: t.title }),
    ).toBeInTheDocument();
    for (const p of content.packages)
      expect(
        screen.getByRole("heading", { level: 3, name: p.title }),
      ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(
      content.references.length,
    );
  });

  it("links each package, its repository and the publisher in new tabs", () => {
    renderWithIntl(<OpenSource />);

    for (const p of packages) {
      expect(
        screen.getByRole("link", {
          name: `View on ${p.registry} ${p.title} (opens in a new tab)`,
        }),
      ).toHaveAttribute("href", p.href);
      expect(
        screen.getByRole("link", {
          name: `Repository ${p.title} (opens in a new tab)`,
        }),
      ).toHaveAttribute("href", p.repo);
    }
    expect(
      screen.getByRole("link", { name: /See the publisher on pub.dev/ }),
    ).toHaveAttribute("href", profile.pubdev);
  });

  it("links every reference repository with its tag and topic", () => {
    renderWithIntl(<OpenSource />);

    expect(screen.getByText("06 repositories")).toBeInTheDocument();
    for (const r of references) {
      const link = screen.getByRole("link", { name: new RegExp(r.title) });
      expect(link).toHaveAttribute("href", r.href);
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveTextContent(r.topic);
      expect(link).toHaveTextContent("(opens in a new tab)");
    }
  });
});

describe("OssSummary", () => {
  it("adds up downloads, likes and stars", () => {
    renderWithIntl(withLive(<OssSummary />));
    const dl = screen.getByLabelText("Open source in numbers");

    const pairs = within(dl)
      .getAllByRole("term")
      .map((dt) => [dt.textContent, dt.nextElementSibling?.textContent]);
    expect(pairs).toEqual([
      ["Published packages", "03"],
      ["Downloads per month", "1.7K"],
      ["Likes on pub.dev", "15"],
      ["Stars on GitHub", "12"],
    ]);
  });

  it("shows only the package count without live data", () => {
    renderWithIntl(withLive(<OssSummary />, { repos: {}, packages: {} }));

    expect(screen.getAllByRole("term")).toHaveLength(1);
    expect(summary().getByText("03")).toBeInTheDocument();
  });
});

describe("PackageBadge", () => {
  it("shows the pub.dev version", () => {
    renderWithIntl(withLive(<PackageBadge pkg={flutterPkg!} />));

    expect(screen.getByText("v2.1.0")).toBeInTheDocument();
  });

  it("falls back to the GitHub stars", () => {
    renderWithIntl(withLive(<PackageBadge pkg={goPkg!} />));

    expect(screen.getByText("stars on GitHub").parentElement).toHaveTextContent(
      "7 stars on GitHub",
    );
  });

  it("renders nothing without data", () => {
    const { container } = renderWithIntl(
      withLive(<PackageBadge pkg={packages[1]!} />),
    );

    expect(container).toBeEmptyDOMElement();
  });
});
