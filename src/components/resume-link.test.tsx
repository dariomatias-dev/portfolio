import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithIntl } from "@/test/render";

import { ResumeLink } from "./resume-link";

describe("ResumeLink", () => {
  it.each([
    ["en", "Résumé (PDF) (opens in a new tab)"],
    ["pt-BR", "Currículo (PDF) (abre em nova aba)"],
    ["es", "Currículum (PDF) (se abre en una pestaña nueva)"],
  ] as const)("opens the %s résumé in a new tab", (locale, name) => {
    renderWithIntl(<ResumeLink className="label-mono" />, { locale });

    const link = screen.getByRole("link", { name });
    expect(link).toHaveAttribute("href", `/${locale}/resume.pdf`);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveClass("label-mono");
  });

  it.each([
    ["short", "Currículo PDF"],
    ["long", "Currículo em PDF"],
  ] as const)("uses the %s label", (label, text) => {
    renderWithIntl(<ResumeLink label={label} />, { locale: "pt-BR" });

    expect(screen.getByRole("link")).toHaveTextContent(text);
  });
});
