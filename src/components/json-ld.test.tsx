import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { JsonLd } from "./json-ld";

describe("JsonLd", () => {
  it("writes the data as an escaped JSON-LD script", () => {
    const { container } = render(<JsonLd data={{ name: "a</b>" }} />);
    const script = container.querySelector(
      'script[type="application/ld+json"]',
    )!;

    expect(script.innerHTML).toBe('{"name":"a\\u003c/b>"}');
    expect(JSON.parse(script.innerHTML)).toEqual({ name: "a</b>" });
  });
});
