import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { getContent } from "@/content";
import { locales } from "@/i18n/locales";
import { renderWithIntl } from "@/test/render";

import { Home } from "./home";

vi.mock("next/navigation", () => import("@/test/next-navigation"));

describe("Home", () => {
  it.each(locales)("renders the page shell in %s", (locale) => {
    renderWithIntl(<Home live={{ repos: {}, packages: {} }} />, { locale });

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "content");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    const { profile } = getContent(locale);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: `${profile.name}, ${profile.role}`,
      }),
    ).toBeInTheDocument();
  });
});
