import { describe, expect, it } from "vitest";

import { mailto, profile } from "./profile";

describe("mailto", () => {
  it("links to the profile email with an encoded subject", () => {
    expect(mailto("Contato & orçamento")).toBe(
      `mailto:${profile.email}?subject=Contato%20%26%20or%C3%A7amento`,
    );
  });
});
