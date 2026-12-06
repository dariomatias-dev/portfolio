import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Tape } from "./tape";

describe("Tape", () => {
  it("repeats the words on two decorative bands", () => {
    const { container } = render(<Tape words={["Build", "Ship"]} />);

    const root = container.firstElementChild;
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(container.textContent).toBe("BuildShip".repeat(6));
  });
});
