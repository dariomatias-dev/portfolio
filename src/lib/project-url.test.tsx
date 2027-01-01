import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Locale } from "@/i18n/locales";
import { messages } from "@/test/render";

import {
  closeProject,
  openProject,
  ProjectLink,
  projectPath,
  readProject,
  useOpenProject,
} from "./project-url";

vi.mock("next/navigation", () => import("@/test/next-navigation"));

function wrapper(locale: Locale) {
  return function IntlWrapper({ children }: { children: React.ReactNode }) {
    return (
      <NextIntlClientProvider locale={locale} messages={messages[locale]}>
        {children}
      </NextIntlClientProvider>
    );
  };
}

beforeEach(() => {
  history.replaceState(null, "", "/en");
});

afterEach(() => {
  history.replaceState(null, "", "/");
});

describe("projectPath", () => {
  it("uses the route of each locale", () => {
    expect(projectPath("elevasign", "en")).toBe("/en/projects/elevasign");
    expect(projectPath("elevasign", "pt-BR")).toBe("/pt-BR/projetos/elevasign");
    expect(projectPath("elevasign", "es")).toBe("/es/proyectos/elevasign");
  });
});

describe("readProject", () => {
  it("reads a known slug from this locale's route", () => {
    history.replaceState(null, "", "/pt-BR/projetos/sql-studio");

    expect(readProject("pt-BR")).toBe("sql-studio");
    expect(readProject("en")).toBeNull();
  });

  it("ignores other pages and unknown slugs", () => {
    expect(readProject("en")).toBeNull();
    history.replaceState(null, "", "/en/projects/nope");
    expect(readProject("en")).toBeNull();
    history.replaceState(null, "", "/en/projects/");
    expect(readProject("en")).toBeNull();
  });
});

describe("opening and closing", () => {
  it("opens with a history entry, steps in place and closes with Back", async () => {
    const { result } = renderHook(() => useOpenProject(), {
      wrapper: wrapper("en"),
    });
    expect(result.current).toBeNull();
    const length = history.length;

    act(() => openProject("elevasign", "en"));
    expect(result.current).toBe("elevasign");
    expect(history.length).toBe(length + 1);

    act(() => openProject("sql-studio", "en"));
    expect(result.current).toBe("sql-studio");
    expect(history.length).toBe(length + 1);

    const back = vi.spyOn(history, "back");
    closeProject("en");
    expect(back).toHaveBeenCalled();
  });

  it("goes to the projects section when opened from a shared link", () => {
    history.replaceState(null, "", "/es/proyectos/elevasign");
    const { result } = renderHook(() => useOpenProject(), {
      wrapper: wrapper("es"),
    });
    expect(result.current).toBe("elevasign");

    act(() => closeProject("es"));

    expect(window.location.pathname).toBe("/es");
    expect(window.location.hash).toBe("#projects");
    expect(result.current).toBeNull();
  });

  it("follows the browser's Back and Forward buttons", () => {
    const { result } = renderHook(() => useOpenProject(), {
      wrapper: wrapper("en"),
    });

    act(() => {
      history.replaceState(null, "", "/en/projects/elevasign");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });

    expect(result.current).toBe("elevasign");
  });
});

describe("ProjectLink", () => {
  function renderLink() {
    render(
      <ProjectLink slug="elevasign" className="link">
        ElevaSign
      </ProjectLink>,
      { wrapper: wrapper("pt-BR") },
    );
    return screen.getByRole("link", { name: "ElevaSign" });
  }

  it("links to the localized route and opens the sheet in place", async () => {
    history.replaceState(null, "", "/pt-BR");
    const link = renderLink();
    expect(link).toHaveAttribute("href", "/pt-BR/projetos/elevasign");
    expect(link).toHaveClass("link");

    await userEvent.click(link);

    expect(window.location.pathname).toBe("/pt-BR/projetos/elevasign");
  });

  it("leaves modified clicks to the browser", () => {
    history.replaceState(null, "", "/pt-BR");
    const link = renderLink();
    const click = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      ctrlKey: true,
    });

    link.dispatchEvent(click);

    expect(window.location.pathname).toBe("/pt-BR");
  });
});
