import { describe, expect, it } from "vitest";

import imageLoader from "./image-loader";

describe("imageLoader", () => {
  it("serves the smallest copy that covers the width", () => {
    expect(imageLoader({ src: "/projects/avero.webp", width: 150 })).toBe(
      "/projects/avero.w160.webp",
    );
    expect(
      imageLoader({ src: "/projects/screens/avero-2.webp", width: 640 }),
    ).toBe("/projects/screens/avero-2.w640.webp");
    expect(imageLoader({ src: "/projects/avero.webp", width: 961 })).toBe(
      "/projects/avero.webp",
    );
  });

  it("leaves images without copies alone", () => {
    expect(imageLoader({ src: "/og.png", width: 320 })).toBe("/og.png");
    expect(imageLoader({ src: "/projects/logo.svg", width: 320 })).toBe(
      "/projects/logo.svg",
    );
  });
});
