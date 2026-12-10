import { describe, expect, it } from "vitest";

import { clip, cn } from "./utils";

describe("cn", () => {
  it("joins class names with spaces", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("skips falsy values", () => {
    expect(cn("a", false, null, undefined, "", "b")).toBe("a b");
  });
});

describe("clip", () => {
  it("keeps text within the limit as is", () => {
    expect(clip("short text", 20)).toBe("short text");
  });

  it("cuts on a word boundary and ends in an ellipsis", () => {
    const out = clip("one two three four, five six", 20);
    expect(out).toBe("one two three four…");
    expect(out.length).toBeLessThanOrEqual(20);
  });

  it("ends at the last full sentence when it keeps most of the text", () => {
    expect(clip("First sentence here. Second one runs long", 30)).toBe(
      "First sentence here.",
    );
  });

  it("cuts a single long word at the limit", () => {
    expect(clip("abcdefghij", 5)).toBe("abcd…");
  });
});
