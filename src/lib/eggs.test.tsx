import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { resetEggs, toggleKonami, useEggs } from "./eggs";

beforeEach(() => {
  resetEggs();
});

describe("eggs", () => {
  it("toggles the blueprint mode", () => {
    const { result } = renderHook(() => useEggs());
    expect(result.current).toEqual({ konami: false });

    act(() => toggleKonami());
    expect(result.current).toEqual({ konami: true });

    act(() => toggleKonami());
    expect(result.current.konami).toBe(false);
  });
});
