import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { detachSpaces } from "./rich-text";

describe("detachSpaces", () => {
  it("puts the space before an element in its own text node", () => {
    const { container } = render(
      <p>{detachSpaces(["Done. ", <span key="em">Next.</span>])}</p>,
    );

    expect(
      [...container.firstChild!.childNodes].map((n) => n.textContent),
    ).toEqual(["Done.", " ", "Next."]);
  });

  it("leaves text without a following element alone", () => {
    expect(detachSpaces(["Done. ", "Next."])).toEqual(["Done. ", "Next."]);
    expect(detachSpaces([" ", <span key="em">Next.</span>])).toHaveLength(2);
  });

  it("returns anything that is not a list as it is", () => {
    expect(detachSpaces("Done.")).toBe("Done.");
  });
});
