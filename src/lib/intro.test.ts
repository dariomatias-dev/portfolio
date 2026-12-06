import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { introStore, useIntroDone } from "./intro";

afterEach(() => introStore.reset());

describe("useIntroDone", () => {
  it("is false until the intro finishes, then tells every listener", () => {
    const { result } = renderHook(() => useIntroDone());
    expect(result.current).toBe(false);

    act(() => introStore.finish());

    expect(result.current).toBe(true);
    expect(introStore.isDone()).toBe(true);
  });

  it("finishes only once", () => {
    introStore.finish();
    const { result, unmount } = renderHook(() => useIntroDone());

    act(() => introStore.finish());

    expect(result.current).toBe(true);
    unmount();
  });

  it("starts over after a reset", () => {
    introStore.finish();
    introStore.reset();

    expect(introStore.isDone()).toBe(false);
  });
});
