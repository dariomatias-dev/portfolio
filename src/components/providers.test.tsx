import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { introStore } from "@/lib/intro";
import { lenisRef } from "@/lib/lenis";
import { setReducedMotion } from "@/test/render";

import { Providers, restoreHashTarget } from "./providers";

const lenis = vi.hoisted(() => ({
  instances: [] as {
    scrollTo: ReturnType<typeof vi.fn>;
    start: ReturnType<typeof vi.fn>;
    stop: ReturnType<typeof vi.fn>;
    destroy: ReturnType<typeof vi.fn>;
  }[],
}));

vi.mock("lenis", () => ({
  default: class {
    raf = vi.fn();
    start = vi.fn();
    stop = vi.fn();
    scrollTo = vi.fn();
    resize = vi.fn();
    destroy = vi.fn();
    constructor() {
      lenis.instances.push(this);
    }
  },
}));

let restore = () => {};

beforeEach(() => {
  lenis.instances.length = 0;
  introStore.reset();
});

afterEach(() => {
  restore();
  restore = () => {};
  history.replaceState(null, "", "/");
  vi.restoreAllMocks();
});

function renderPage() {
  return render(
    <Providers>
      <a href="#target">Jump</a>
      <a href="#">Empty</a>
      <a href="#missing">Missing</a>
      <a href="#top">Top</a>
      <section id="target" tabIndex={-1}>
        Target
      </section>
      <section id="top" tabIndex={-1}>
        Top section
      </section>
    </Providers>,
  );
}

describe("Providers", () => {
  it("starts smooth scrolling and registers it for overlays", () => {
    const setSpy = vi.spyOn(lenisRef, "set");
    const { unmount } = renderPage();

    expect(lenis.instances).toHaveLength(1);
    expect(setSpy).toHaveBeenCalledWith(lenis.instances[0]);

    unmount();
    expect(lenis.instances[0]!.destroy).toHaveBeenCalled();
    expect(setSpy).toHaveBeenLastCalledWith(null);
  });

  it("scrolls in-page anchors through Lenis and moves focus", () => {
    renderPage();

    screen.getByText("Jump").click();

    const target = screen.getByText("Target");
    expect(lenis.instances[0]!.scrollTo).toHaveBeenCalledWith(target, {
      offset: -24,
      force: true,
    });
    expect(window.location.hash).toBe("#target");
    expect(target).toHaveFocus();
  });

  it("scrolls to the very top without an offset", () => {
    renderPage();

    screen.getByText("Top").click();

    expect(lenis.instances[0]!.scrollTo).toHaveBeenCalledWith(
      screen.getByText("Top section"),
      {
        offset: 0,
        force: true,
      },
    );
  });

  it("ignores empty and missing anchors", () => {
    renderPage();

    screen.getByText("Empty").click();
    screen.getByText("Missing").click();

    expect(lenis.instances[0]!.scrollTo).not.toHaveBeenCalled();
  });

  it("keeps native scrolling when motion is reduced", () => {
    restore = setReducedMotion(true);

    renderPage();

    expect(lenis.instances).toHaveLength(0);
  });

  it("holds smooth scrolling while the intro covers the page", () => {
    render(
      <Providers>
        <div data-intro />
      </Providers>,
    );

    expect(lenis.instances[0]!.stop).toHaveBeenCalled();
  });

  it("keeps scrolling when the intro already left before it mounted", () => {
    introStore.finish();
    render(
      <Providers>
        <div data-intro />
      </Providers>,
    );

    expect(lenis.instances[0]!.stop).not.toHaveBeenCalled();
  });

  it("starts scrolling and returns to the linked section when the intro ends", async () => {
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    renderPage();
    const target = document.getElementById("target")!;
    vi.spyOn(target, "getClientRects").mockReturnValue([
      {},
    ] as unknown as DOMRectList);
    vi.spyOn(target, "offsetHeight", "get").mockReturnValue(400);
    vi.spyOn(target, "getBoundingClientRect").mockReturnValue({
      top: 2000,
    } as DOMRect);

    await new Promise((r) => setTimeout(r, 0));
    history.replaceState(null, "", "/#target");
    act(() => introStore.finish());

    await waitFor(() =>
      expect(lenis.instances[0]!.scrollTo).toHaveBeenCalledWith(1976, {
        immediate: true,
        force: true,
      }),
    );
    expect(scroll).not.toHaveBeenCalled();
    expect(lenis.instances[0]!.start).toHaveBeenCalled();
  });
});

describe("restoreHashTarget", () => {
  function section(top: number, laidOut = true) {
    const el = document.createElement("section");
    el.id = "journey";
    document.body.append(el);
    vi.spyOn(el, "getClientRects").mockReturnValue(
      (laidOut ? [{}] : []) as unknown as DOMRectList,
    );
    vi.spyOn(el, "offsetHeight", "get").mockReturnValue(laidOut ? 300 : 0);
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue({ top } as DOMRect);
    return el;
  }

  afterEach(() => {
    document.getElementById("journey")?.remove();
  });

  it("is done when there is no hash or no such section", () => {
    expect(restoreHashTarget()).toBe(true);
    history.replaceState(null, "", "/#nothing");
    expect(restoreHashTarget()).toBe(true);
  });

  it("waits while the section has no layout yet", () => {
    history.replaceState(null, "", "/#journey");
    section(0, false);

    expect(restoreHashTarget()).toBe(false);
  });

  it("leaves the page alone once it has scrolled away from the top", () => {
    history.replaceState(null, "", "/#journey");
    section(800);
    vi.spyOn(window, "scrollY", "get").mockReturnValue(1200);
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    expect(restoreHashTarget()).toBe(true);
    expect(scroll).not.toHaveBeenCalled();
  });

  it("leaves the page alone when the section is already in place", () => {
    history.replaceState(null, "", "/#journey");
    section(50);
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    expect(restoreHashTarget()).toBe(true);
    expect(scroll).not.toHaveBeenCalled();
  });
});
