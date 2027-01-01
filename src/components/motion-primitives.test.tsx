import { screen } from "@testing-library/react";
import type * as Motion from "motion/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render";

import { Eyebrow, Reveal, SplitHeading } from "./motion-primitives";

const motionPrefs = vi.hoisted(() => ({ reduce: false }));
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof Motion>()),
  useReducedMotion: () => motionPrefs.reduce,
}));

afterEach(() => {
  motionPrefs.reduce = false;
});

describe("Reveal", () => {
  it("renders its children in the requested element", () => {
    renderWithIntl(
      <ul>
        <Reveal as="li" className="item">
          Hello
        </Reveal>
      </ul>,
    );

    const item = screen.getByRole("listitem");
    expect(item).toHaveTextContent("Hello");
    expect(item).toHaveClass("item");
  });
});

describe("SplitHeading", () => {
  it("reads as one string while each word is drawn on its own", () => {
    const { container } = renderWithIntl(
      <SplitHeading id="t" text="A product does not end" immediate />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "A product does not end" }),
    ).toHaveAttribute("id", "t");
    expect(container.querySelectorAll("[aria-hidden]")).toHaveLength(5);
  });

  it("keeps a non-breaking space inside each drawn word but the last", () => {
    const { container } = renderWithIntl(
      <SplitHeading text="Products taken to production." immediate />,
    );
    const words = [...container.querySelectorAll("h2 > [aria-hidden]")].map(
      (n) => n.textContent,
    );

    expect(words).toEqual([
      "Products\u00a0",
      "taken\u00a0",
      "to\u00a0",
      "production.",
    ]);
  });

  it("renders as another element when asked", () => {
    motionPrefs.reduce = true;
    renderWithIntl(<SplitHeading as="h3" text="Short title" />);

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      "Short title",
    );
  });
});

describe("Eyebrow", () => {
  it.each([
    ["about", "Section 1 of 6: About"],
    ["cycle", "Section 2 of 6: How I work"],
  ] as const)("places %s among the sections", (section, position) => {
    const { container } = renderWithIntl(<Eyebrow section={section} />);

    expect(screen.getByText(position)).toHaveClass("sr-only");
    const squares = [...container.querySelectorAll("[data-state]")].map((el) =>
      el.getAttribute("data-state"),
    );
    expect(squares).toHaveLength(6);
    expect(squares.indexOf("current")).toBe(section === "about" ? 0 : 1);
    expect(squares.filter((s) => s === "done")).toHaveLength(
      section === "about" ? 0 : 1,
    );
  });

  it("speaks the reader's language", () => {
    renderWithIntl(<Eyebrow section="cycle" />, { locale: "pt-BR" });

    expect(screen.getByText("Seção 2 de 6: Como trabalho")).toBeInTheDocument();
  });
});
