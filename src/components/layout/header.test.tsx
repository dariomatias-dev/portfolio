import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type * as Motion from "motion/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { sectionIds } from "@/content/navigation";
import { profile } from "@/content/profile";
import { introStore } from "@/lib/intro";
import { lenisRef } from "@/lib/lenis";
import { renderWithIntl } from "@/test/render";

import { Header, headerScrollState } from "./header";

vi.mock("next/navigation", () => import("@/test/next-navigation"));

const motionPrefs = vi.hoisted(() => ({
  reduce: false,
  scrollY: null as null | Motion.MotionValue<number>,
}));
vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof Motion>();
  return {
    ...actual,
    useReducedMotion: () => motionPrefs.reduce,
    useScroll: () => {
      motionPrefs.scrollY ??= actual.motionValue(0);
      return { scrollY: motionPrefs.scrollY };
    },
  };
});

let restore = () => {};

afterEach(() => {
  restore();
  restore = () => {};
  motionPrefs.reduce = false;
  motionPrefs.scrollY = null;
  introStore.reset();
  document.body.innerHTML = "";
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});

/** Adds the page sections with fixed positions, top to bottom. */
function addSections(tops: Record<string, number>) {
  for (const id of sectionIds) {
    const el = document.createElement("section");
    el.id = id;
    el.getBoundingClientRect = () => ({ top: tops[id] ?? 9999 }) as DOMRect;
    document.body.appendChild(el);
  }
}

async function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  await act(async () => {
    motionPrefs.scrollY?.set(y);
    fireEvent.scroll(window);
    await new Promise((r) => requestAnimationFrame(r));
  });
}

describe("Header", () => {
  it("links to every section in order", () => {
    renderWithIntl(<Header />);

    const nav = screen.getByRole("navigation", { name: "Main" });
    const links = within(nav)
      .getAllByRole("link")
      .filter((l) => l.getAttribute("href")?.startsWith("#") && l.textContent);

    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "#top",
      ...sectionIds.map((id) => `#${id}`),
      "#contact",
    ]);
  });

  it("names the home link after Dário and shows the localized role", () => {
    renderWithIntl(<Header />, { locale: "es" });

    expect(screen.getByRole("link", { name: /^Dário Matias/ })).toHaveAttribute(
      "href",
      "#top",
    );
    expect(
      screen.getAllByText("Desarrollador Full Cycle")[0],
    ).toBeInTheDocument();
    expect(
      screen.getByText("Abierto a conversaciones y oportunidades"),
    ).toBeInTheDocument();
  });

  it("marks the section in view as the current location", async () => {
    addSections({ about: -400, cycle: 100, projects: 2000 });
    Object.defineProperty(window, "innerHeight", {
      value: 800,
      configurable: true,
    });
    renderWithIntl(<Header />);

    await scrollTo(1200);

    expect(screen.getByRole("link", { name: "How I work" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("clears the current section near the top", async () => {
    addSections({ about: -400 });
    renderWithIntl(<Header />);

    await scrollTo(1200);
    await scrollTo(100);

    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("opens the menu as a dialog and pauses smooth scrolling", async () => {
    const stop = vi.spyOn(lenisRef, "stop");
    const user = userEvent.setup();
    renderWithIntl(<Header />);

    await user.click(screen.getByRole("button", { name: /Menu/ }));

    const dialog = screen.getByRole("dialog", { name: "Site menu" });
    expect(screen.getByRole("button", { name: /Close/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(document.documentElement.style.overflow).toBe("hidden");
    expect(stop).toHaveBeenCalled();
    expect(
      within(dialog).getByRole("link", { name: profile.email }),
    ).toHaveAttribute(
      "href",
      expect.stringContaining("subject=Contact%20from%20the%20portfolio"),
    );
    expect(
      within(dialog).getByRole("link", { name: /GitHub/ }),
    ).toHaveAttribute("target", "_blank");
  });

  it("previews the focused section in the menu", async () => {
    const user = userEvent.setup();
    renderWithIntl(<Header />);
    await user.click(screen.getByRole("button", { name: /Menu/ }));
    const dialog = screen.getByRole("dialog");

    fireEvent.mouseEnter(
      within(dialog).getByRole("link", { name: /Projects/ }),
    );

    expect(
      await within(dialog).findByText("Highlights and the full archive"),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("03 / 06")).toBeInTheDocument();

    fireEvent.mouseLeave(within(dialog).getAllByRole("list")[0]!);
    expect(within(dialog).getByText("01 / 06")).toBeInTheDocument();
  });

  it("closes the menu with Escape and resumes scrolling", async () => {
    const start = vi.spyOn(lenisRef, "start");
    const user = userEvent.setup();
    renderWithIntl(<Header />);
    await user.click(screen.getByRole("button", { name: /Menu/ }));

    await user.keyboard("{Escape}");

    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(document.documentElement.style.overflow).toBe("");
    expect(start).toHaveBeenCalled();
  });

  it("closes the menu after picking a section", async () => {
    const user = userEvent.setup();
    renderWithIntl(<Header />);
    await user.click(screen.getByRole("button", { name: /Menu/ }));

    await user.click(
      within(screen.getByRole("dialog")).getByRole("link", { name: /Journey/ }),
    );

    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("ignores other keys while the menu is open", async () => {
    const user = userEvent.setup();
    renderWithIntl(<Header />);
    await user.click(screen.getByRole("button", { name: /Menu/ }));

    await user.keyboard("a");

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("turns compact on wide screens once the page scrolls", async () => {
    renderWithIntl(<Header />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav).toHaveClass("h-16", "md:h-[4.5rem]");

    await scrollTo(100);

    expect(nav).toHaveClass("h-16", "md:h-[3.25rem]");
  });

  it("floats the menu as a chip on phones once the page scrolls", async () => {
    renderWithIntl(<Header />);
    const menu = screen.getByRole("button", { name: /Menu/ });
    expect(menu).not.toHaveClass("max-md:backdrop-blur-xl");

    await scrollTo(100);

    expect(menu).toHaveClass("h-10", "max-md:backdrop-blur-xl");
  });

  it("opens the menu with the current section previewed", async () => {
    addSections({ about: -400, cycle: -200, projects: 100 });
    Object.defineProperty(window, "innerHeight", {
      value: 800,
      configurable: true,
    });
    const user = userEvent.setup();
    renderWithIntl(<Header />);
    await scrollTo(1500);

    await user.click(screen.getByRole("button", { name: /Menu/ }));

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("03 / 06")).toBeInTheDocument();
    expect(within(dialog).getAllByText("You are here").length).toBeGreaterThan(
      0,
    );
    expect(
      within(dialog).getByRole("link", { name: /Projects/ }),
    ).toHaveAttribute("aria-current", "location");
  });

  it("shows the static logo right away when motion is reduced", () => {
    motionPrefs.reduce = true;

    const { container } = renderWithIntl(<Header />);

    expect(container.querySelector("#logo-header-g")).not.toBeNull();
  });

  it("keeps the mark hidden while the intro covers the page", () => {
    vi.useFakeTimers();
    const { container } = renderWithIntl(<Header />);

    act(() => vi.advanceTimersByTime(5000));

    expect(container.querySelector("#logo-header-anim-g")).toBeNull();
    const mark = container.querySelector("#logo-header-g")!.closest("span")!;
    expect(mark).toHaveClass("invisible");
    expect(mark).toHaveAttribute("data-nojs", "reveal");
    vi.useRealTimers();
  });

  it("builds the mark once the intro lifts, then swaps in the static logo", () => {
    vi.useFakeTimers();
    const { container } = renderWithIntl(<Header />);
    act(() => introStore.finish());
    expect(container.querySelector("#logo-header-anim-g")).not.toBeNull();

    act(() => vi.advanceTimersByTime(2100));

    expect(container.querySelector("#logo-header-g")).not.toBeNull();
    vi.useRealTimers();
  });
});

describe("headerScrollState", () => {
  it("compacts once the page leaves the top", () => {
    expect(headerScrollState(41, 0, false).scrolled).toBe(true);
    expect(headerScrollState(40, 0, false).scrolled).toBe(false);
  });

  it("hides while scrolling down past the hero", () => {
    expect(headerScrollState(800, 790, false).hidden).toBe(true);
    expect(headerScrollState(600, 590, false).hidden).toBe(false);
  });

  it("returns as soon as the page scrolls up", () => {
    expect(headerScrollState(1000, 1010, true).hidden).toBe(false);
  });

  it("ignores small movements", () => {
    expect(headerScrollState(1002, 1000, true).hidden).toBe(true);
    expect(headerScrollState(998, 1000, true).hidden).toBe(true);
    expect(headerScrollState(1002, 1000, false).hidden).toBe(false);
  });
});
