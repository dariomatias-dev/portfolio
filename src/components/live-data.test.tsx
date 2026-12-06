import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LiveDataProvider, useLiveData } from "./live-data";

describe("useLiveData", () => {
  it("falls back to empty data without a provider", () => {
    const { result } = renderHook(() => useLiveData());

    expect(result.current).toEqual({ repos: {}, packages: {} });
  });

  it("reads the data handed down by the server", () => {
    const value = { publicRepos: 61, repos: {}, packages: {} };

    const { result } = renderHook(() => useLiveData(), {
      wrapper: ({ children }) => (
        <LiveDataProvider value={value}>{children}</LiveDataProvider>
      ),
    });

    expect(result.current.publicRepos).toBe(61);
  });
});
