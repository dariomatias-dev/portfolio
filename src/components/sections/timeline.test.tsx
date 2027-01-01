import { act, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getContent } from "@/content";
import { locales } from "@/i18n/locales";
import { messages, renderWithIntl } from "@/test/render";

import { activeIndex, COURSE, courseProgress, Timeline } from "./timeline";

vi.mock("next/navigation", () => import("@/test/next-navigation"));

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.setSystemTime(new Date("2026-12-06T12:00:00Z"));
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("courseProgress", () => {
  it("stays between the start and the end of the course", () => {
    expect(courseProgress(COURSE.start - 1)).toBe(0);
    expect(courseProgress(COURSE.end + 1)).toBe(1);
    expect(courseProgress((COURSE.start + COURSE.end) / 2)).toBe(0.5);
  });
});

describe("activeIndex", () => {
  it("picks the last dot above the reading line", () => {
    expect(activeIndex([100, 300, 500], 50)).toBe(0);
    expect(activeIndex([100, 300, 500], 320)).toBe(1);
    expect(activeIndex([100, 300, 500], 900)).toBe(2);
  });
});

describe("Timeline", () => {
  it.each(locales)("tells the journey in %s", (locale) => {
    const t = messages[locale].journey;
    const { timeline, experience } = getContent(locale);
    renderWithIntl(<Timeline />, { locale });

    expect(
      screen.getByRole("heading", { level: 2, name: t.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: experience.role }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: t.degree }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 4 })).toHaveLength(
      timeline.length,
    );
    for (const m of timeline)
      expect(
        screen.getByRole("heading", { level: 4, name: `${m.year} ${m.title}` }),
      ).toBeInTheDocument();
  });

  it("dates each contract and the experience as a whole", () => {
    renderWithIntl(<Timeline />);

    const contracts = screen.getByRole("list", { name: "Contracts" });
    expect(
      within(contracts)
        .getAllByRole("listitem")
        .map((li) => li.textContent),
    ).toEqual([
      "Contractor Mar 2026 · Present",
      "Internship Mar 2024 · Feb 2026",
    ]);
    expect(screen.getByText("Mar 2024 · Present")).toBeInTheDocument();
  });

  it("writes short months without dots, as in the Portuguese résumé", () => {
    renderWithIntl(<Timeline />, { locale: "pt-BR" });

    const contracts = screen.getByRole("list", { name: "Vínculos" });
    expect(
      within(contracts)
        .getAllByRole("listitem")
        .map((li) => li.textContent),
    ).toEqual(["PJ Mar 2026 · Atual", "Estágio Mar 2024 · Fev 2026"]);
  });

  it("shows how far the course has come", () => {
    renderWithIntl(<Timeline />, { locale: "pt-BR" });

    expect(screen.getByText("99")).toBeInTheDocument();
    expect(screen.getByText("6º de 6 semestres")).toBeInTheDocument();
  });

  it("emphasizes the marked words of each milestone", () => {
    renderWithIntl(<Timeline />);

    expect(
      screen.getByText("learn by building", { selector: "strong" }),
    ).toBeInTheDocument();
  });

  it("follows the reading line through the milestones", () => {
    const { container } = renderWithIntl(<Timeline />);
    const { timeline } = getContent("en");
    const dots = [...container.querySelectorAll<HTMLElement>("[data-dot]")];
    dots.forEach((dot, i) =>
      vi
        .spyOn(dot, "getBoundingClientRect")
        .mockReturnValue({ top: i * 400, height: 10 } as DOMRect),
    );
    vi.spyOn(window, "innerHeight", "get").mockReturnValue(1000);

    act(() => {
      fireEvent(window, new Event("resize"));
    });

    const items = container.querySelectorAll("li[data-state]");
    expect(items[1]).toHaveAttribute("data-state", "active");
    expect(items[0]).toHaveAttribute("data-state", "done");
    expect(items[2]).toHaveAttribute("data-state", "next");
    expect(container.querySelector(".lg\\:sticky .sr-only")).toHaveTextContent(
      timeline[1]!.year,
    );
  });
});
