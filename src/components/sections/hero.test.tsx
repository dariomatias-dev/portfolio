import { act, screen } from "@testing-library/react";
import type * as Motion from "motion/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getContent } from "@/content";
import { TOP_ID } from "@/content/navigation";
import { locales } from "@/i18n/locales";
import { resetEggs, toggleKonami } from "@/lib/eggs";
import { introStore } from "@/lib/intro";
import { messages, renderWithIntl } from "@/test/render";

import { Hero, WORD_MS } from "./hero";

const motionPrefs = vi.hoisted(() => ({ reduce: false }));
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof Motion>()),
  useReducedMotion: () => motionPrefs.reduce,
}));

afterEach(() => {
  motionPrefs.reduce = false;
  introStore.reset();
  vi.useRealTimers();
});

describe("Hero", () => {
  it.each(locales)("introduces the name and role in %s", (locale) => {
    const { profile } = getContent(locale);
    const t = messages[locale].hero;

    const { container } = renderWithIntl(<Hero />, { locale });

    expect(container.querySelector("section")).toHaveAttribute("id", TOP_ID);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: `${profile.name}, ${profile.role}`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(t.roleLabel)).toBeInTheDocument();
    expect(screen.getByText(t.roleTitle)).toBeInTheDocument();
    expect(screen.getByText(t.words[0]!)).toBeInTheDocument();
    const cue = screen.getByRole("link", {
      name: new RegExp(messages[locale].sections.about.label),
    });
    expect(cue).toHaveAttribute("href", "#about");
    expect(cue).toHaveTextContent(
      t.scrollTarget.replace(
        "{section}",
        messages[locale].sections.about.label,
      ),
    );
  });

  it("sets the second sentence of the lead apart", () => {
    renderWithIntl(<Hero />);

    expect(
      screen.getByText(
        "And I keep caring for each one after the first release.",
      ),
    ).toHaveClass("text-fg");
  });

  it("cuts the name diagonally in two halves", () => {
    const { container } = renderWithIntl(<Hero />);
    act(() => introStore.finish());

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toBe("DárioMatias".repeat(2));
    expect(container.querySelector("svg line")).not.toBeNull();
  });

  it("rolls the tagline through its words", () => {
    vi.useFakeTimers();
    const { words } = messages.en.hero;
    renderWithIntl(<Hero />);

    act(() => vi.advanceTimersByTime(WORD_MS));

    expect(screen.getByText(words[1]!)).toBeInTheDocument();
  });

  it("says it with curiosity in blueprint mode", () => {
    renderWithIntl(<Hero />, { locale: "pt-BR" });

    act(() => toggleKonami());

    expect(screen.getByText("com curiosidade")).toBeInTheDocument();
    resetEggs();
  });

  it("keeps one still name and word when motion is reduced", () => {
    motionPrefs.reduce = true;
    vi.useFakeTimers();
    const { words } = messages.en.hero;
    const { container } = renderWithIntl(<Hero />);

    act(() => vi.advanceTimersByTime(WORD_MS * 2));

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "DárioMatias",
    );
    expect(container.querySelector("svg")).toBeNull();
    expect(screen.getByText(words[0]!)).toBeInTheDocument();
    expect(screen.queryByText(words[1]!)).toBeNull();
  });
});
