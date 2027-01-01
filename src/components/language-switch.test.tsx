import { screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { navigation } from "@/test/next-navigation";
import { renderWithIntl } from "@/test/render";

import { LanguageSwitch } from "./language-switch";

vi.mock("next/navigation", () => import("@/test/next-navigation"));

afterEach(() => {
  navigation.pathname = "/en";
  navigation.params = { locale: "en" };
});

describe("LanguageSwitch", () => {
  it("links to the home page in every locale", () => {
    renderWithIntl(<LanguageSwitch />);

    const nav = screen.getByRole("navigation", { name: "Language" });
    const links = within(nav).getAllByRole("link");

    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/en",
      "/pt-BR",
      "/es",
    ]);
    expect(links.map((l) => l.getAttribute("hreflang"))).toEqual([
      "en",
      "pt-BR",
      "es",
    ]);
  });

  it("marks the current locale", () => {
    renderWithIntl(<LanguageSwitch size="md" />, { locale: "pt-BR" });

    expect(
      screen.getByRole("link", { name: "Português (Brasil)" }),
    ).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("link", { name: "English" })).not.toHaveAttribute(
      "aria-current",
    );
    expect(
      screen.getByRole("navigation", { name: "Idioma" }),
    ).toBeInTheDocument();
  });

  it("keeps the current project when switching", () => {
    navigation.pathname = "/en/projects/sql-studio";
    navigation.params = { locale: "en", slug: "sql-studio" };

    renderWithIntl(<LanguageSwitch />);

    expect(screen.getByRole("link", { name: "Español" })).toHaveAttribute(
      "href",
      "/es/proyectos/sql-studio",
    );
  });
});
