import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useCopy } from "./use-copy";

const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  vi.useFakeTimers();
  writeText.mockReset().mockResolvedValue();
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("useCopy", () => {
  it("copies text and confirms for a moment", async () => {
    const { result } = renderHook(() => useCopy(1000));

    await act(async () => {
      await expect(result.current.copy("hello")).resolves.toBe(true);
    });

    expect(writeText).toHaveBeenCalledWith("hello");
    expect(result.current.copied).toBe(true);

    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.copied).toBe(false);
  });

  it("reports failure when the clipboard is blocked", async () => {
    writeText.mockRejectedValue(new DOMException("Denied", "NotAllowedError"));
    const { result } = renderHook(() => useCopy());

    await act(async () => {
      await expect(result.current.copy("hello")).resolves.toBe(false);
    });

    expect(result.current.copied).toBe(false);
  });
});
