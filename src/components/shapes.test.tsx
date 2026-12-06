import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Sparkle, Ticket } from "./shapes";

describe("Sparkle", () => {
  it("renders a decorative glyph that inherits the text color", () => {
    const { container } = render(<Sparkle className="h-4 w-4" />);

    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("h-4", "w-4");
    expect(svg.querySelector("path")).toHaveAttribute("fill", "currentColor");
  });
});

describe("Ticket", () => {
  it("punches the notches at a fixed height with rivets in the corners", () => {
    const { container } = render(
      <Ticket className="p-4">
        <p>Body</p>
      </Ticket>,
    );

    const ticket = container.firstElementChild as HTMLElement;
    expect(ticket).toHaveAttribute("data-notch-at", "62%");
    expect(ticket).toHaveClass("relative", "p-4");
    expect(ticket.querySelectorAll(".rounded-full")).toHaveLength(4);
  });

  it("leaves the rivets out on request", () => {
    const { container } = render(
      <Ticket rivets={false}>
        <p>Body</p>
      </Ticket>,
    );

    expect(container.querySelectorAll(".rounded-full")).toHaveLength(0);
  });

  it("measures the notch halfway into the margin above the marked child", () => {
    const top = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function (this: HTMLElement) {
        return {
          top: this.hasAttribute("data-notch") ? 140 : 20,
        } as DOMRect;
      });
    const { container } = render(
      <Ticket notchAt="auto">
        <p data-notch style={{ marginTop: "40px" }}>
          Body
        </p>
      </Ticket>,
    );

    expect(container.firstElementChild).toHaveAttribute(
      "data-notch-at",
      "100px",
    );
    top.mockRestore();
  });

  it("falls back to the middle without a marked child", () => {
    const { container } = render(
      <Ticket notchAt="auto">
        <p>Body</p>
      </Ticket>,
    );

    expect(container.firstElementChild).toHaveAttribute("data-notch-at", "50%");
  });
});
