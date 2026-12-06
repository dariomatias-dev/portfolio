import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getContent } from "@/content";
import { locales } from "@/i18n/locales";
import { messages, renderWithIntl } from "@/test/render";

import { activePhase, Cycle, stepState } from "./cycle";

describe("Cycle", () => {
  it.each(locales)("walks through every phase in %s", (locale) => {
    const { cycle } = getContent(locale);
    const t = messages[locale].cycle;

    const { container } = renderWithIntl(<Cycle />, { locale });

    const section = container.querySelector("section#cycle")!;
    expect(section).toHaveAttribute("aria-labelledby", "cycle-title");
    expect(container.querySelector("#cycle-title")).toHaveTextContent(t.title);
    cycle.forEach((phase, i) => {
      const panel = screen.getByRole("article", {
        name: t.step
          .replace("{n}", String(i + 1))
          .replace("{verb}", phase.verb),
      });
      for (const proof of phase.proof)
        expect(within(panel).getByText(proof.label)).toBeInTheDocument();
    });
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(
      cycle.length,
    );
  });

  it("lights the first phase before any scroll", () => {
    renderWithIntl(<Cycle />);

    const panels = screen.getAllByRole("article");
    expect(panels[0]).toHaveAttribute("data-active", "true");
    expect(panels[1]).toHaveAttribute("data-active", "false");
  });
});

describe("activePhase", () => {
  it("splits the scroll into one slice per phase", () => {
    expect(activePhase(0)).toBe(0);
    expect(activePhase(0.2)).toBe(1);
    expect(activePhase(0.5)).toBe(3);
  });

  it("reaches the last phase just before the end and stays in range", () => {
    expect(activePhase(0.96)).toBe(5);
    expect(activePhase(1.2)).toBe(5);
    expect(activePhase(-0.1)).toBe(0);
  });
});

describe("stepState", () => {
  it("marks steps before, at and after the active one", () => {
    expect([0, 1, 2].map((i) => stepState(i, 1))).toEqual([
      "done",
      "current",
      "next",
    ]);
  });
});
