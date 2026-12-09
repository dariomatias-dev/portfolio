import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useMediaRef } from "./use-media-ref";

describe("useMediaRef", () => {
  it("follows the media query and stops listening on unmount", () => {
    let listener: () => void = () => {};
    const list = {
      matches: false,
      addEventListener: (_: string, fn: () => void) => (listener = fn),
      removeEventListener: vi.fn(),
    };
    vi.spyOn(window, "matchMedia").mockReturnValue(
      list as unknown as MediaQueryList,
    );

    const { result, unmount } = renderHook(() => useMediaRef("(x)"));
    expect(result.current.current).toBe(false);

    list.matches = true;
    listener();
    expect(result.current.current).toBe(true);

    unmount();
    expect(list.removeEventListener).toHaveBeenCalled();
  });
});
