import { screen, within } from "@testing-library/react";
import type * as Motion from "motion/react";
import { describe, expect, it, vi } from "vitest";

import { LiveDataProvider } from "@/components/live-data";
import { getContent } from "@/content";
import { locales } from "@/i18n/locales";
import { messages, renderWithIntl } from "@/test/render";

import { About } from "./about";

vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof Motion>()),
  useInView: () => false,
}));

describe("About", () => {
  it.each(locales)("tells who I am and what I do in %s", (locale) => {
    const content = getContent(locale);
    const t = messages[locale].about;

    renderWithIntl(<About />, { locale });

    const section = screen.getByRole("region", { name: t.title });
    expect(section).toHaveAttribute("id", "about");
    expect(within(section).getByText(t.manifesto.join(" "))).toHaveClass(
      "sr-only",
    );
    for (const area of content.areas)
      expect(
        within(section).getByRole("heading", { level: 3, name: area.title }),
      ).toBeInTheDocument();
    for (const stat of content.stats)
      expect(within(section).getByText(stat.label)).toBeInTheDocument();
    expect(within(section).getByText(content.profile.location)).toBeVisible();
    expect(
      within(section).getByText(
        `${content.experience.role} · ${content.experience.company}`,
      ),
    ).toBeInTheDocument();
  });

  it("lists the registries the packages are published on", () => {
    renderWithIntl(<About />, { locale: "pt-BR" });

    expect(
      screen.getByText("3 pacotes publicados em pub.dev e pkg.go.dev"),
    ).toBeInTheDocument();
  });

  it("counts the public repositories from live data when there is any", () => {
    renderWithIntl(
      <LiveDataProvider value={{ publicRepos: 64, repos: {}, packages: {} }}>
        <About />
      </LiveDataProvider>,
    );

    const repos = screen.getByText(
      "public repositories on GitHub",
    ).parentElement!;
    expect(within(repos).getByText("64")).toBeInTheDocument();
  });

  it("falls back to the static count without live data", () => {
    const fallback = getContent("en").stats.find(
      (s) => s.id === "repositories",
    )!;

    renderWithIntl(<About />);

    const repos = screen.getByText(fallback.label).parentElement!;
    expect(within(repos).getByText(String(fallback.value))).toBeInTheDocument();
  });
});
