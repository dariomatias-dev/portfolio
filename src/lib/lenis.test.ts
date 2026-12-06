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
});
