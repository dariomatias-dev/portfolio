import { describe, expect, it } from "vitest";

import { shareImage } from "./share-image";

describe("shareImage", () => {
  it("points at the og.png route of the page", () => {
    expect(shareImage("/en/projects/sql-studio", "SQL Studio")).toEqual({
      url: "/en/projects/sql-studio/og.png",
      alt: "SQL Studio",
      type: "image/png",
      width: 1200,
      height: 630,
    });
  });
});
