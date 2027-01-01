import { act } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render";

import { TabTitle } from "./tab-title";

let hidden = false;

beforeEach(() => {
  vi.useFakeTimers();
  hidden = false;
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  document.title = "Dário Matias | Portfolio";
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function switchTab(away: boolean) {
  hidden = away;
  act(() => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
}

describe("TabTitle", () => {
  it("says goodbye a moment after the tab is left and restores it on return", () => {
    renderWithIntl(<TabTitle />, { locale: "pt-BR" });

    switchTab(true);
    expect(document.title).toBe("Dário Matias | Portfolio");
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(document.title).toBe("Até logo · Dário Matias");

    switchTab(false);
    expect(document.title).toBe("Dário Matias | Portfolio");
  });

  it("keeps the title when the visitor comes back quickly", () => {
    renderWithIntl(<TabTitle />);

    switchTab(true);
    switchTab(false);
    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(document.title).toBe("Dário Matias | Portfolio");
  });
});
