import type Lenis from "lenis";
import { describe, expect, it, vi } from "vitest";

import { lenisRef } from "./lenis";

describe("lenisRef", () => {
  it("forwards stop and start to the registered instance", () => {
    const instance = { stop: vi.fn(), start: vi.fn() };
    lenisRef.set(instance as unknown as Lenis);

    lenisRef.stop();
    lenisRef.start();

    expect(instance.stop).toHaveBeenCalledOnce();
    expect(instance.start).toHaveBeenCalledOnce();
    lenisRef.set(null);
  });

  it("does nothing without an instance", () => {
    lenisRef.set(null);

    expect(() => {
      lenisRef.stop();
      lenisRef.start();
    }).not.toThrow();
  });

  it("jumps through Lenis when it runs, natively otherwise", () => {
    const instance = { scrollTo: vi.fn(), resize: vi.fn() };
    lenisRef.set(instance as unknown as Lenis);
    lenisRef.jump(500);
    expect(instance.resize).toHaveBeenCalledOnce();
    expect(instance.scrollTo).toHaveBeenCalledWith(500, {
      immediate: true,
      force: true,
    });

    lenisRef.set(null);
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    lenisRef.jump(300);
    expect(scroll).toHaveBeenCalledWith({ top: 300, behavior: "instant" });
    scroll.mockRestore();
  });

  it("glides through Lenis when it runs, natively otherwise", () => {
    const instance = { scrollTo: vi.fn() };
    lenisRef.set(instance as unknown as Lenis);
    lenisRef.glide(500);
    expect(instance.scrollTo).toHaveBeenCalledWith(500, {
      immediate: false,
      force: true,
    });

    lenisRef.set(null);
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    lenisRef.glide(300);
    expect(scroll).toHaveBeenCalledWith({ top: 300, behavior: "smooth" });
    lenisRef.glide(200, true);
    expect(scroll).toHaveBeenCalledWith({ top: 200, behavior: "instant" });
    scroll.mockRestore();
  });
});
