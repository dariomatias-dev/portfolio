import { describe, expect, it } from "vitest";

import { renderWithIntl } from "@/test/render";

import { Backdrop } from "./backdrop";

describe("Backdrop", () => {
  it("is decorative and hidden from assistive technology", () => {
    const { container } = renderWithIntl(<Backdrop />, { locale: "pt-BR" });

    const root = container.firstElementChild!;
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root).toHaveAttribute("data-print-hide");
    expect(root).toHaveTextContent("Dário Matias · Portfólio · Edição 2026");
  });
});
