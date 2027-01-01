import { renderHook } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";

import { LiveDataProvider, useFormatDate, useLiveData } from "./live-data";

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

describe("useFormatDate", () => {
  it("drops the dot from abbreviated months", () => {
    const { result } = renderHook(() => useFormatDate(), {
      wrapper: ({ children }) => (
        <NextIntlClientProvider locale="pt-BR">
          {children}
        </NextIntlClientProvider>
      ),
    });

    expect(result.current("2026-09-27T15:00:00Z")).toBe("27 de set de 2026");
  });
});
