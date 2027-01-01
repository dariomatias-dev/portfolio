import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LiveDataProvider } from "@/components/live-data";
import { renderWithIntl } from "@/test/render";

import { RepoMeta } from "./repo-meta";

const repo = "https://github.com/dariomatias-dev/Go-PKG";

function renderMeta(
  locale: "en" | "pt-BR" = "en",
  url: string | undefined = repo,
) {
  return renderWithIntl(
    <LiveDataProvider
      value={{
        repos: {
          [repo.toLowerCase()]: { stars: 12, pushedAt: "2026-09-29T02:00:00Z" },
        },
        packages: {},
      }}
    >
      <RepoMeta repo={url} className="meta" />
    </LiveDataProvider>,
    { locale },
  );
}

describe("RepoMeta", () => {
  it("shows stars and the last push in the project's time zone", () => {
    const { container } = renderMeta();

    expect(container.firstElementChild).toHaveClass("meta");
    expect(container).toHaveTextContent(/12\s*stars on GitHub/);
    expect(screen.getByText("updated on Sep 28, 2026")).toBeVisible();
  });

  it("speaks the reader's language", () => {
    renderMeta("pt-BR");

    expect(
      screen.getByText(/atualizado em 28 de set\.? de 2026/),
    ).toBeVisible();
  });

  it("renders nothing without data for the repository", () => {
    const { container } = renderMeta("en", "https://github.com/someone/else");

    expect(container).toBeEmptyDOMElement();
  });
});
