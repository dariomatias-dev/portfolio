import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Sparkle } from "./shapes";

describe("Sparkle", () => {
  it("renders a decorative glyph that inherits the text color", () => {
    const { container } = render(<Sparkle className="h-4 w-4" />);

    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("h-4", "w-4");
    expect(svg.querySelector("path")).toHaveAttribute("fill", "currentColor");
  });
});
