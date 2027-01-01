import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render";

import { LocalTime } from "./local-time";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

async function renderAt(
  iso: string,
  locale: "en" | "pt-BR" | "es" = "en",
  showPlace?: boolean,
) {
  vi.setSystemTime(new Date(iso));
  renderWithIntl(<LocalTime showPlace={showPlace} />, { locale });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });
  return screen.getByText(/GMT−3/).closest("span")!;
}

describe("LocalTime", () => {
  it("shows the time in Areial with the place", async () => {
    const clock = await renderAt("2026-12-05T15:30:00Z");

    expect(clock).toHaveTextContent("Areial, Brazil · 12:30 GMT−3");
    expect(screen.getByText("☀︎")).toBeInTheDocument();
  });

  it("explains the offset and working hours in the tooltip", async () => {
    const clock = await renderAt("2026-12-05T15:30:00Z");

    expect(clock).toHaveAttribute(
      "title",
      "Local time in Areial, Paraíba, Brazil (UTC−3), 3 h behind you. Working hours there.",
    );
  });

  it("flags the night", async () => {
    const clock = await renderAt("2026-12-06T02:00:00Z", "pt-BR");

    expect(screen.getByText("☾")).toBeInTheDocument();
    expect(clock.getAttribute("title")).toContain(
      "Provavelmente fora do expediente agora.",
    );
  });

  it("says when the visitor shares the zone", async () => {
    vi.spyOn(Date.prototype, "getTimezoneOffset").mockReturnValue(180);
    const clock = await renderAt("2026-12-05T15:30:00Z", "es");

    expect(clock.getAttribute("title")).toContain("misma zona horaria que tú");
  });

  it("says when the zone is ahead of the visitor", async () => {
    vi.spyOn(Date.prototype, "getTimezoneOffset").mockReturnValue(300);
    const clock = await renderAt("2026-12-05T15:30:00Z");

    expect(clock.getAttribute("title")).toContain("2 h ahead of you");
  });

  it("can hide the place", async () => {
    const clock = await renderAt("2026-12-05T15:30:00Z", "en", false);

    expect(clock).not.toHaveTextContent("Areial");
  });

  it("leads with a prefix", async () => {
    vi.setSystemTime(new Date("2026-12-05T15:30:00Z"));
    renderWithIntl(<LocalTime prefix="Now," />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(screen.getByText(/GMT−3/).closest("span")).toHaveTextContent(
      /^Now, Areial, Brazil · 12:30 GMT−3/,
    );
  });

  it("refreshes every 15 seconds", async () => {
    await renderAt("2026-12-05T15:30:50Z");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(15_000);
    });

    expect(screen.getByText("12:31")).toBeInTheDocument();
  });
});
