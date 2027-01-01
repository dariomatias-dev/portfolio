import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { getContent, serializeContent } from "@/content";

import { ContentProvider, useContent } from "./content-provider";

function Role() {
  return <p>{useContent().profile.role}</p>;
}

describe("ContentProvider", () => {
  it("gives the content of one language to the components below", () => {
    render(
      <ContentProvider content={serializeContent(getContent("pt-BR"))}>
        <Role />
      </ContentProvider>,
    );

    expect(screen.getByText("Desenvolvedor Full Cycle")).toBeInTheDocument();
  });

  it("fails loudly when a component reads content outside it", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => render(<Role />)).toThrow(
      "useContent needs a ContentProvider",
    );
    error.mockRestore();
  });

  it.each(["en", "pt-BR", "es"] as const)(
    "has %s content that survives the trip from the server",
    (locale) => {
      const content = serializeContent(getContent(locale));

      expect(JSON.parse(JSON.stringify(content))).toEqual(content);
    },
  );

  it("puts the technology icons back on the client", () => {
    function Icon() {
      const Flutter = useContent().technologies.find(
        (t) => t.id === "flutter",
      )!.icon;
      return <Flutter data-testid="icon" />;
    }
    render(
      <ContentProvider content={serializeContent(getContent("en"))}>
        <Icon />
      </ContentProvider>,
    );

    expect(screen.getByTestId("icon").tagName.toLowerCase()).toBe("svg");
  });
});
