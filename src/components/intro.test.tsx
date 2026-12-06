import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { introStore } from "@/lib/intro";
import { lenisRef } from "@/lib/lenis";
import { setReducedMotion } from "@/test/render";

import { Intro, INTRO_SEEN_KEY } from "./intro";

let restore = () => {};

beforeEach(() => {
  vi.useFakeTimers();
  sessionStorage.clear();
});

afterEach(() => {
  restore();
  restore = () => {};
  vi.useRealTimers();
  introStore.reset();
});

const overlay = () => document.querySelector("[data-intro]");

function renderIntro() {
  return render(<Intro name="Dário Matias" role="Full Cycle Developer" />);
}

/** Lets the timers and the font promise of the intro run their course. */
async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

describe("Intro", () => {
  it("covers the page with the name and role, hidden from assistive tech", () => {
    renderIntro();

    expect(overlay()).toHaveAttribute("aria-hidden", "true");
    expect(overlay()).toHaveTextContent("DárioMatias");
    expect(screen.getByText("Full Cycle Developer")).toBeInTheDocument();
    expect(introStore.isDone()).toBe(false);
  });

  it("lifts once the name has landed and fonts are ready, then remembers it", async () => {
    const start = vi.spyOn(lenisRef, "start");
    renderIntro();

    await advance(2000);
    expect(introStore.isDone()).toBe(false);

    await advance(100 + 450);
    expect(introStore.isDone()).toBe(true);
    expect(overlay()).not.toBeNull();

    await advance(1400);
    expect(overlay()).toBeNull();
    expect(start).toHaveBeenCalled();
    expect(sessionStorage.getItem(INTRO_SEEN_KEY)).toBe("1");
  });

  it("waits for the webfonts, but never longer than three seconds", async () => {
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: { ready: new Promise(() => {}) },
    });
    renderIntro();

    await advance(2100 + 450);
    expect(introStore.isDone()).toBe(false);

    await advance(3000 - 2100);
    expect(introStore.isDone()).toBe(true);
    Reflect.deleteProperty(document, "fonts");
  });

  it("is skipped when it was already seen this session", async () => {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    renderIntro();

    await advance(0);

    expect(overlay()).toBeNull();
    expect(introStore.isDone()).toBe(true);
  });

  it("is skipped when motion is reduced", async () => {
    restore = setReducedMotion(true);
    renderIntro();

    await advance(0);

    expect(overlay()).toBeNull();
    expect(introStore.isDone()).toBe(true);
  });

  it("still plays and lifts when storage is blocked", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    renderIntro();

    await advance(2100 + 1400);

    expect(overlay()).toBeNull();
    expect(introStore.isDone()).toBe(true);
  });

  it("stops its timers when it leaves early", () => {
    const { unmount } = renderIntro();

    unmount();
    vi.runAllTimers();

    expect(introStore.isDone()).toBe(false);
  });
});
