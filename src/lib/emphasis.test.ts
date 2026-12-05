import { describe, expect, it } from "vitest";

import { emphasis } from "./emphasis";

describe("emphasis", () => {
  it("returns plain text as a single run", () => {
    expect(emphasis("plain text")).toEqual([
      { text: "plain text", strong: false },
    ]);
  });

  it("marks text between double asterisks as strong", () => {
    expect(emphasis("I use **Flutter** daily")).toEqual([
      { text: "I use ", strong: false },
      { text: "Flutter", strong: true },
      { text: " daily", strong: false },
    ]);
  });

  it("drops empty runs at the edges", () => {
    expect(emphasis("**Go** and **Dart**")).toEqual([
      { text: "Go", strong: true },
      { text: " and ", strong: false },
      { text: "Dart", strong: true },
    ]);
  });

  it("returns no runs for an empty string", () => {
    expect(emphasis("")).toEqual([]);
  });
});
