import { describe, expect, it, vi } from "vitest";

import { hourIn, hoursAhead, isNight } from "./time";

const zone = "America/Fortaleza";

describe("hoursAhead", () => {
  it("is negative when the zone is behind the visitor", () => {
    expect(hoursAhead(new Date("2026-12-05T12:00:00Z"), zone)).toBe(-3);
  });

  it("is zero for the visitor's own zone", () => {
    expect(hoursAhead(new Date("2026-12-05T12:00:00Z"), "UTC")).toBe(0);
  });

  it("accounts for the visitor's offset", () => {
    const date = new Date("2026-12-05T12:00:00Z");
    vi.spyOn(date, "getTimezoneOffset").mockReturnValue(-60);

    expect(hoursAhead(date, zone)).toBe(-4);
  });

  it("handles zones with half-hour offsets", () => {
    expect(hoursAhead(new Date("2026-12-05T12:00:00Z"), "Asia/Kolkata")).toBe(
      5.5,
    );
  });
});

describe("hourIn", () => {
  it("returns the hour in the given zone", () => {
    expect(hourIn(new Date("2026-12-05T02:30:00Z"), zone)).toBe(23);
  });

  it("uses a 23-hour clock for midnight", () => {
    expect(hourIn(new Date("2026-12-05T03:00:00Z"), zone)).toBe(0);
  });
});

describe("isNight", () => {
  it.each([0, 6, 22, 23])("treats %i h as night", (hour) => {
    expect(isNight(hour)).toBe(true);
  });

  it.each([7, 12, 21])("treats %i h as day", (hour) => {
    expect(isNight(hour)).toBe(false);
  });
});
