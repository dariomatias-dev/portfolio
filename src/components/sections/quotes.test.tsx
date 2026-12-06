import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type * as Motion from "motion/react";
import { MotionGlobalConfig } from "motion/react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { getContent } from "@/content";
import { locales } from "@/i18n/locales";
import { messages, renderWithIntl } from "@/test/render";

import { durationFor, Quotes } from "./quotes";

const view = vi.hoisted(() => ({
  inView: false,
  reduce: false,
  frame: undefined as ((time: number, delta: number) => void) | undefined,
}));
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof Motion>()),
  useInView: () => view.inView,
  useReducedMotion: () => view.reduce,
  useAnimationFrame: (callback: (time: number, delta: number) => void) => {
    view.frame = callback;
  },
}));

function tick(ms: number) {
  for (let t = 0; t < ms; t += 64)
    act(() => {
      view.frame?.(t, 64);
    });
}

const { quotes } = getContent("en");
const shown = () => screen.getByRole("blockquote").querySelector(".sr-only");

beforeAll(() => {
  MotionGlobalConfig.skipAnimations = true;
});
afterAll(() => {
  MotionGlobalConfig.skipAnimations = false;
});

describe("durationFor", () => {
  it("keeps each quote between 6 and 11 seconds", () => {
    expect(durationFor("Short.")).toBe(6000);
    expect(durationFor(Array(60).fill("word").join(" "))).toBe(11000);
    expect(durationFor(Array(20).fill("word").join(" "))).toBe(7700);
  });
});

describe("Quotes", () => {
  it.each(locales)("presents the principles in %s", (locale) => {
    const t = messages[locale].quotes;
    renderWithIntl(<Quotes />, { locale });

    expect(screen.getByRole("region", { name: t.label })).toHaveAttribute(
      "aria-roledescription",
      t.carousel,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: t.title }),
    ).toBeInTheDocument();
    expect(shown()).toHaveTextContent(getContent(locale).quotes[0]!.text);
  });

  it("steps forward and back, wrapping around", async () => {
    renderWithIntl(<Quotes />);

    await userEvent.click(
      screen.getByRole("button", { name: "Previous quote" }),
    );
    await waitFor(() => expect(shown()).toHaveTextContent(quotes.at(-1)!.text));

    await userEvent.click(screen.getByRole("button", { name: "Next quote" }));
    await waitFor(() => expect(shown()).toHaveTextContent(quotes[0]!.text));
    expect(screen.getByText(quotes[0]!.author)).toBeInTheDocument();
  });

  it("jumps to a quote from its segment", async () => {
    renderWithIntl(<Quotes />);
    const target = `Quote 3: ${quotes[2]!.author}`;

    await userEvent.click(screen.getByRole("button", { name: target }));

    expect(screen.getByRole("button", { name: target })).toHaveAttribute(
      "aria-current",
      "true",
    );
    await waitFor(() => expect(shown()).toHaveTextContent(quotes[2]!.text));

    await userEvent.click(
      screen.getByRole("button", { name: `Quote 1: ${quotes[0]!.author}` }),
    );
    await waitFor(() => expect(shown()).toHaveTextContent(quotes[0]!.text));
  });

  it("moves with the arrow keys", async () => {
    renderWithIntl(<Quotes />);
    const region = screen.getByRole("region", { name: "Principles" });

    act(() => {
      fireEvent.keyDown(region, { key: "ArrowRight" });
    });
    await waitFor(() => expect(shown()).toHaveTextContent(quotes[1]!.text));

    act(() => {
      fireEvent.keyDown(region, { key: "ArrowLeft" });
    });
    await waitFor(() => expect(shown()).toHaveTextContent(quotes[0]!.text));
  });

  it("pauses and announces the quotes while stopped", async () => {
    renderWithIntl(<Quotes />);
    const pause = screen.getByRole("button", { name: "Pause quotes" });

    await userEvent.click(pause);

    expect(
      screen.getByRole("button", { name: "Resume quotes" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("blockquote")).toHaveAttribute(
      "aria-live",
      "polite",
    );
  });

  it("holds the quote while hovered", () => {
    renderWithIntl(<Quotes />);
    const region = screen.getByRole("region", { name: "Principles" });

    fireEvent.pointerEnter(region);
    fireEvent.pointerLeave(region);

    expect(shown()).toHaveTextContent(quotes[0]!.text);
  });

  it("moves on by itself while on screen and holds while hovered", () => {
    view.inView = true;
    renderWithIntl(<Quotes />);
    const region = screen.getByRole("region", { name: "Principles" });
    const second = screen.getByRole("button", {
      name: `Quote 2: ${quotes[1]!.author}`,
    });

    tick(durationFor(quotes[0]!.text) + 128);
    expect(second).toHaveAttribute("aria-current", "true");

    fireEvent.pointerEnter(region);
    tick(20000);
    expect(second).toHaveAttribute("aria-current", "true");
    view.inView = false;
  });

  it("shows the quote at once when motion is reduced", () => {
    view.reduce = true;
    renderWithIntl(<Quotes />);

    expect(shown()).toHaveTextContent(quotes[0]!.text);
    view.reduce = false;
  });
});
