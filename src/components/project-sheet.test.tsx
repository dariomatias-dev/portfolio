import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LiveDataProvider } from "@/components/live-data";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { lenisRef } from "@/lib/lenis";
import type { RepoStat } from "@/lib/live-data";
import { embla } from "@/test/embla";
import { renderWithIntl } from "@/test/render";

import { ProjectSheet } from "./project-sheet";

vi.mock("next/navigation", () => import("@/test/next-navigation"));
vi.mock("embla-carousel-react", () => import("@/test/embla"));

const list = getContent("en").projects;
const indexOf = (slug: string) => list.findIndex((p) => p.slug === slug);

beforeEach(() => {
  embla.reset(4);
  vi.useFakeTimers({ shouldAdvanceTime: true });
});

afterEach(() => {
  vi.useRealTimers();
  document.documentElement.style.overflow = "";
});

function renderSheet(
  slug: string,
  {
    locale = "en",
    repos = {},
  }: { locale?: Locale; repos?: Record<string, RepoStat> } = {},
) {
  const onClose = vi.fn();
  const onNavigate = vi.fn();
  const opener = document.createElement("button");
  document.body.append(opener);
  opener.focus();
  const view = renderWithIntl(
    <LiveDataProvider value={{ repos, packages: {} }}>
      <ProjectSheet
        list={getContent(locale).projects}
        index={indexOf(slug)}
        onClose={onClose}
        onNavigate={onNavigate}
      />
    </LiveDataProvider>,
    { locale },
  );
  act(() => vi.advanceTimersByTime(60));
  return { ...view, onClose, onNavigate, opener };
}

describe("ProjectSheet", () => {
  it("renders nothing while no project is open", () => {
    const { container } = renderWithIntl(
      <ProjectSheet
        list={list}
        index={null}
        onClose={() => {}}
        onNavigate={() => {}}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("opens as a modal dialog, locks the page and focuses Close", () => {
    const stop = vi.spyOn(lenisRef, "stop");
    renderSheet("elevasign");

    const sheet = screen.getByRole("dialog", { name: "ElevaSign" });
    expect(sheet).toHaveAttribute("aria-modal", "true");
    expect(within(sheet).getByRole("button", { name: "Close" })).toHaveFocus();
    expect(document.documentElement.style.overflow).toBe("hidden");
    expect(stop).toHaveBeenCalled();
  });

  it("tells the whole story of a featured project", () => {
    renderSheet("elevasign");
    const sheet = screen.getByRole("dialog");
    const project = list[indexOf("elevasign")]!;

    for (const label of [
      "01Overview",
      "02Features",
      "03Technologies",
      "04The problem",
      "05Decisions",
      "06Architecture",
      "07Challenges",
      "08Result",
    ])
      expect(within(sheet).getByRole("heading", { name: label })).toBeVisible();
    expect(within(sheet).getByText(project.summary)).toBeInTheDocument();
    expect(within(sheet).getByText("Case study")).toBeInTheDocument();
    expect(within(sheet).getByText("Professional")).toBeInTheDocument();
    expect(
      within(sheet).getByText("Mobile", { selector: "dd" }),
    ).toBeInTheDocument();
    expect(
      within(sheet).getByRole("link", { name: /Google Play/ }),
    ).toHaveAttribute("target", "_blank");
  });

  it("numbers the rows without features and reads live repository facts", () => {
    const project = list.find(
      (p) => p.repo && !p.features?.length && !p.status,
    )!;
    renderSheet(project.slug, {
      repos: {
        [project.repo!.toLowerCase()]: {
          stars: 7,
          pushedAt: "2026-11-02T12:00:00Z",
        },
      },
    });
    const sheet = screen.getByRole("dialog");

    expect(
      within(sheet).getByRole("heading", { name: "02Technologies" }),
    ).toBeVisible();
    expect(within(sheet).getByText("7")).toBeInTheDocument();
    expect(within(sheet).getByText("Nov 2, 2026")).toBeInTheDocument();
    expect(
      within(sheet).getByText(project.live ? "Live" : "Open source"),
    ).toBeInTheDocument();
    expect(
      within(sheet).getByRole("link", { name: /Repository/ }),
    ).toHaveAttribute("href", project.repo);
  });

  it("steps through projects with the buttons and the arrow keys", async () => {
    const { onNavigate } = renderSheet("sql-studio");
    const sheet = screen.getByRole("dialog");
    const i = indexOf("sql-studio");

    await userEvent.click(
      within(sheet).getByRole("button", {
        name: `Next project: ${list[i + 1]!.name}`,
      }),
    );
    expect(onNavigate).toHaveBeenLastCalledWith(i + 1);
    await userEvent.click(
      within(sheet).getByRole("button", {
        name: `Previous project: ${list[i - 1]!.name}`,
      }),
    );
    expect(onNavigate).toHaveBeenLastCalledWith(i - 1);
    await userEvent.click(
      within(sheet).getByRole("button", {
        name: `Next project ${list[i + 1]!.name}`,
      }),
    );
    expect(onNavigate).toHaveBeenLastCalledWith(i + 1);

    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    expect(onNavigate).toHaveBeenLastCalledWith(i + 1);
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    expect(onNavigate).toHaveBeenLastCalledWith(i - 1);
  });

  it("wraps around from the first project to the last", () => {
    const { onNavigate } = renderSheet(list[0]!.slug);

    fireEvent.keyDown(document.body, { key: "ArrowLeft" });

    expect(onNavigate).toHaveBeenLastCalledWith(list.length - 1);
  });

  it("closes with Escape, the close button and the backdrop", async () => {
    const { onClose } = renderSheet("elevasign");

    fireEvent.keyDown(document.body, { key: "Escape" });
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Close details" }));

    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it("leaves keys from layers opened on top to them", () => {
    const { onClose } = renderSheet("elevasign");
    const outside = document.createElement("div");
    document.body.append(outside);

    fireEvent.keyDown(outside, { key: "Escape" });

    expect(onClose).not.toHaveBeenCalled();
  });

  it("keeps Tab inside the sheet", () => {
    renderSheet("elevasign");
    const sheet = screen.getByRole("dialog");
    const focusable = sheet.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled]), [tabindex='0']",
    );
    const first = focusable[0]!;
    const last = focusable[focusable.length - 1]!;

    last.focus();
    fireEvent.keyDown(last, { key: "Tab" });
    expect(first).toHaveFocus();

    fireEvent.keyDown(first, { key: "Tab", shiftKey: true });
    expect(last).toHaveFocus();

    first.focus();
    fireEvent.keyDown(first, { key: "Tab" });
    expect(first).toHaveFocus();
  });

  it("copies the project's localized link", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    renderSheet("elevasign", { locale: "pt-BR" });

    await userEvent.click(screen.getByRole("button", { name: "Copiar link" }));

    expect(writeText).toHaveBeenCalledWith(
      `${window.location.origin}/pt-BR/projetos/elevasign`,
    );
    expect(screen.getByText("Link copiado")).toBeInTheDocument();
  });

  it("gives focus back and unlocks the page when it closes", () => {
    const start = vi.spyOn(lenisRef, "start");
    const { unmount, opener } = renderSheet("elevasign");

    unmount();

    expect(opener).toHaveFocus();
    expect(document.documentElement.style.overflow).toBe("");
    expect(start).toHaveBeenCalled();
  });

  it("rises from the bottom on phones", () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: query === "(max-width: 767px)",
    })) as typeof window.matchMedia;

    renderSheet("elevasign");

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    window.matchMedia = original;
  });

  it("leaves out the action bar for code that is not public", () => {
    const hidden = list.find((p) => !p.live && !p.repo);
    if (!hidden) return;
    renderSheet(hidden.slug);

    expect(screen.queryByText("Esc closes · ← → navigates")).toBeNull();
  });
});
