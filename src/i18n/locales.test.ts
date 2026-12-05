import { describe, expect, it } from "vitest";

import { defaultLocale, isLocale, locales } from "./locales";

describe("locales", () => {
  it("includes the default locale", () => {
    expect(locales).toContain(defaultLocale);
  });

  it.each(locales)("recognizes %s", (locale) => {
    expect(isLocale(locale)).toBe(true);
  });

  it("rejects unknown locales", () => {
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("")).toBe(false);
  });
});
