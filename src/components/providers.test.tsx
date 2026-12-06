import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { lenisRef } from "@/lib/lenis";
import { setReducedMotion } from "@/test/render";

import { Providers } from "./providers";

const lenis = vi.hoisted(() => ({
  instances: [] as {
    scrollTo: ReturnType<typeof vi.fn>;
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
    destroy = vi.fn();
    constructor() {
      lenis.instances.push(this);
    }
  },
}));

let restore = () => {};

beforeEach(() => {
  lenis.instances.length = 0;
});

afterEach(() => {
  restore();
  restore = () => {};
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
});
