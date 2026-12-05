import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";

import { locales } from "@/i18n/locales";
import { getContent } from "@/content";

import { Home } from "./home";

describe("Home", () => {
  it.each(locales)("renders the name and role in %s", (locale) => {
    render(
      <NextIntlClientProvider locale={locale} messages={{}}>
        <Home />
      </NextIntlClientProvider>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Dário Matias" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(getContent(locale).profile.role),
    ).toBeInTheDocument();
  });
});
