import { fireEvent, screen, within } from "@testing-library/react";
import type * as Motion from "motion/react";
import { describe, expect, it, vi } from "vitest";

import { sectionIds, socials } from "@/content/navigation";
import { profile } from "@/content/profile";
import { getContent } from "@/content";
import { renderWithIntl } from "@/test/render";

import { Footer } from "./footer";

vi.mock("next/navigation", () => import("@/test/next-navigation"));

const motionPrefs = vi.hoisted(() => ({ reduce: false }));
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof Motion>()),
  useReducedMotion: () => motionPrefs.reduce,
}));

describe("Footer", () => {
  it("links to every section and profile", () => {
    renderWithIntl(<Footer />);

    const nav = screen.getByText("Navigation")
      .nextElementSibling as HTMLElement;
    expect(
      within(nav)
        .getAllByRole("link")
        .map((l) => l.getAttribute("href")),
    ).toEqual(sectionIds.map((id) => `#${id}`));

    for (const s of socials) {
      const link = screen.getByRole("link", { name: new RegExp(s.label) });
      expect(link).toHaveAttribute("href", s.href);
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveTextContent("(opens in a new tab)");
    }
  });

  it("lists the featured and live projects on their localized routes", () => {
    renderWithIntl(<Footer />, { locale: "pt" });

    const column = screen
      .getAllByText("Projetos")
      .map((el) => el.nextElementSibling)
      .find((el) => el?.tagName === "UL") as HTMLElement;
    const expected = getContent("pt")
      .projects.filter((p) => p.featured || p.live)
      .slice(0, 6);
    expect(
      within(column)
        .getAllByRole("link")
        .map((l) => l.getAttribute("href")),
    ).toEqual(expected.map((p) => `/pt/projetos/${p.slug}`));
  });

  it("offers the email with a localized subject", () => {
    renderWithIntl(<Footer />, { locale: "es" });

    expect(screen.getByRole("link", { name: profile.email })).toHaveAttribute(
      "href",
      expect.stringContaining("subject=Contacto%20desde%20el%20portafolio"),
    );
    expect(
      screen.getByRole("button", { name: `Copiar ${profile.email}` }),
    ).toBeInTheDocument();
  });

  it("links back to the top", () => {
    renderWithIntl(<Footer />, { locale: "pt" });

    expect(
      screen.getByRole("link", { name: "Voltar ao topo" }),
    ).toHaveAttribute("href", "#top");
  });

  it("shows the copyright for the current year", () => {
    renderWithIntl(<Footer />);

    expect(
      screen.getByText(`© ${new Date().getFullYear()} ${profile.fullName}`),
    ).toBeInTheDocument();
  });

  it("follows the pointer with the signature spotlight", () => {
    const { container } = renderWithIntl(<Footer />);
    const signature = container.querySelector<HTMLElement>(
      "footer > div[aria-hidden]",
    )!;
    signature.getBoundingClientRect = () => ({ left: 10, top: 20 }) as DOMRect;

    fireEvent.pointerMove(signature, { clientX: 110, clientY: 70 });

    expect(signature.style.getPropertyValue("--mx")).toBe("100px");
    expect(signature.style.getPropertyValue("--my")).toBe("50px");
  });

  it("renders the signature without the entrance when motion is reduced", () => {
    motionPrefs.reduce = true;
    const { container } = renderWithIntl(<Footer />);

    expect(
      container.querySelector("footer > div[aria-hidden]"),
    ).toHaveTextContent(profile.name);
    motionPrefs.reduce = false;
  });
});
