import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FieldCanvas } from "./field-canvas";

type Ctx = {
  clearRect: ReturnType<typeof vi.fn>;
  fillRect: ReturnType<typeof vi.fn>;
  setTransform: ReturnType<typeof vi.fn>;
  fillStyle: string;
  globalAlpha: number;
  styles: string[];
};

let ctx: Ctx;
let inView: (entries: { isIntersecting: boolean }[]) => void;
let resized: () => void;

function media({ reduce = false, coarse = false } = {}) {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches:
          (reduce && query.includes("reduced-motion")) ||
          (coarse && query.includes("coarse")),
      }) as MediaQueryList,
  );
}

beforeEach(() => {
  vi.useFakeTimers();
  const styles: string[] = [];
  ctx = {
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    setTransform: vi.fn(),
    globalAlpha: 1,
    styles,
    set fillStyle(value: string) {
      styles.push(value);
    },
    get fillStyle() {
      return styles.at(-1) ?? "";
    },
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    () => ctx as unknown as CanvasRenderingContext2D,
  );
  vi.spyOn(
    HTMLCanvasElement.prototype,
    "getBoundingClientRect",
  ).mockReturnValue({ left: 0, top: 0, width: 800, height: 600 } as DOMRect);
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: typeof inView) {
        inView = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        resized = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  media();
});

afterEach(() => {
  vi.useRealTimers();
});

const frames = (n: number) => act(() => vi.advanceTimersByTime(16 * n));

describe("FieldCanvas", () => {
  it("is a decorative canvas that paints a first frame right away", () => {
    const { container } = render(<FieldCanvas className="h-full" />);

    const canvas = container.querySelector("canvas");
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveClass("h-full");
    expect(canvas?.width).toBe(800);
    expect(ctx.fillRect).toHaveBeenCalled();
  });

  it("animates only while it is on screen and the tab is visible", () => {
    render(<FieldCanvas />);
    ctx.clearRect.mockClear();

    act(() => inView([{ isIntersecting: true }]));
    frames(3);
    expect(ctx.clearRect).toHaveBeenCalled();

    act(() => inView([{ isIntersecting: false }]));
    ctx.clearRect.mockClear();
    frames(3);
    expect(ctx.clearRect).not.toHaveBeenCalled();

    act(() => inView([{ isIntersecting: true }]));
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    ctx.clearRect.mockClear();
    frames(3);
    expect(ctx.clearRect).not.toHaveBeenCalled();

    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: false,
    });
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    frames(3);
    expect(ctx.clearRect).toHaveBeenCalled();
  });

  it("waits while paused and starts once released", () => {
    const { rerender } = render(<FieldCanvas paused />);
    act(() => inView([{ isIntersecting: true }]));
    ctx.clearRect.mockClear();
    frames(3);
    expect(ctx.clearRect).not.toHaveBeenCalled();

    rerender(<FieldCanvas paused={false} />);
    frames(3);
    expect(ctx.clearRect).toHaveBeenCalled();
  });

  it("stays still when released while off screen", () => {
    const { rerender } = render(<FieldCanvas paused />);
    ctx.clearRect.mockClear();

    rerender(<FieldCanvas paused={false} />);
    frames(3);

    expect(ctx.clearRect).not.toHaveBeenCalled();
  });

  it("sets each dot's opacity and changes color only when it must", () => {
    render(<FieldCanvas />);

    expect(ctx.styles).toEqual(["rgb(241, 239, 247)"]);
    expect(ctx.globalAlpha).toBe(1);
  });

  it("redraws at about half the rate on touch screens", () => {
    media({ coarse: true });
    render(<FieldCanvas />);
    act(() => inView([{ isIntersecting: true }]));
    ctx.clearRect.mockClear();

    frames(20);

    expect(ctx.clearRect.mock.calls.length).toBeGreaterThan(5);
    expect(ctx.clearRect.mock.calls.length).toBeLessThan(15);
  });

  it("tints the dots around the pointer and lets go when it leaves", () => {
    render(<FieldCanvas />);
    act(() => inView([{ isIntersecting: true }]));

    act(() => {
      window.dispatchEvent(
        new PointerEvent("pointermove", { clientX: 400, clientY: 300 }),
      );
    });
    frames(2);
    expect(ctx.styles.some((s) => s === "rgb(165, 148, 255)")).toBe(true);

    act(() => {
      document.dispatchEvent(new PointerEvent("pointerleave"));
    });
    frames(60);
    ctx.styles.length = 0;
    frames(1);
    expect(ctx.styles.every((s) => s === "rgb(241, 239, 247)")).toBe(true);
  });

  it("ignores the pointer on touch screens", () => {
    media({ coarse: true });
    const add = vi.spyOn(window, "addEventListener");

    render(<FieldCanvas />);

    expect(add).not.toHaveBeenCalledWith(
      "pointermove",
      expect.anything(),
      expect.anything(),
    );
  });

  it("keeps a single still frame when motion is reduced", () => {
    media({ reduce: true });
    render(<FieldCanvas />);
    ctx.clearRect.mockClear();

    act(() => inView([{ isIntersecting: true }]));
    frames(5);

    expect(ctx.clearRect).not.toHaveBeenCalled();
  });

  it("stops and unbinds everything when it unmounts", () => {
    const remove = vi.spyOn(window, "removeEventListener");
    const { unmount } = render(<FieldCanvas />);
    act(() => inView([{ isIntersecting: true }]));

    unmount();
    ctx.clearRect.mockClear();
    frames(3);

    expect(ctx.clearRect).not.toHaveBeenCalled();
    expect(remove).toHaveBeenCalledWith("pointermove", expect.any(Function));
  });

  it("does nothing without a 2D context", () => {
    vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue(null);

    render(<FieldCanvas />);

    expect(ctx.fillRect).not.toHaveBeenCalled();
  });

  it("tightens the lattice on narrow screens and follows resizes while running", () => {
    vi.spyOn(window, "devicePixelRatio", "get").mockReturnValue(0);
    vi.mocked(
      HTMLCanvasElement.prototype.getBoundingClientRect,
    ).mockReturnValue({ left: 0, top: 0, width: 320, height: 480 } as DOMRect);
    const { container } = render(<FieldCanvas />);
    const canvas = container.querySelector("canvas")!;
    expect(canvas.width).toBe(320);
    act(() => inView([{ isIntersecting: true }]));

    for (const [x, y] of [
      [(320 % 22) / 2 + 22 * 5, (480 % 22) / 2 + 22 * 5],
      [200, 200],
    ] as const) {
      act(() => {
        window.dispatchEvent(
          new PointerEvent("pointermove", { clientX: x, clientY: y }),
        );
      });
      frames(1);
    }

    vi.mocked(
      HTMLCanvasElement.prototype.getBoundingClientRect,
    ).mockReturnValue({ left: 0, top: 0, width: 1024, height: 600 } as DOMRect);
    act(() => resized());
    expect(canvas.width).toBe(1024);
  });
});
