import { act, render, screen } from "@testing-library/react";
import type * as Motion from "motion/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Counter } from "./counter";

const motionPrefs = vi.hoisted(() => ({ reduce: false, inView: true }));
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof Motion>()),
  useReducedMotion: () => motionPrefs.reduce,
  useInView: () => motionPrefs.inView,
}));

afterEach(() => {
  motionPrefs.reduce = false;
  motionPrefs.inView = true;
});

const shown = (container: HTMLElement) =>
  container.querySelector("[aria-hidden]")?.textContent;

describe("Counter", () => {
  it("gives assistive tech the final number right away", () => {
    motionPrefs.inView = false;
    const { container } = render(<Counter to={59} />);

    expect(screen.getByText("59")).toHaveClass("sr-only");
    expect(screen.getByText("59")).toHaveAttribute("data-nojs", "show");
    expect(shown(container)).toBe("00");
  });

  it("counts up to the number once in view", async () => {
    const { container } = render(<Counter to={59} duration={0.05} />);

    await act(() => new Promise((r) => setTimeout(r, 200)));

    expect(shown(container)).toBe("59");
  });

  it("jumps straight to the number when motion is reduced", async () => {
    motionPrefs.reduce = true;
    const { container } = render(<Counter to={3} />);

    await act(() => new Promise((r) => setTimeout(r, 50)));

    expect(shown(container)).toBe("03");
  });
});
