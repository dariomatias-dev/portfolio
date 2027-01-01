import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MotionGlobalConfig } from "motion/react";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { getContent } from "@/content";
import { locales } from "@/i18n/locales";
import { messages, renderWithIntl } from "@/test/render";

import { filterTechnologies, projectsUsing, Stack, TECH_LIMIT } from "./stack";

vi.mock("next/navigation", () => import("@/test/next-navigation"));

const { technologies, projects } = getContent("en");
const tiles = () =>
  within(document.getElementById("tech-grid")!).queryAllByRole("button");
const search = () =>
  screen.getByRole("searchbox", { name: "Search technology" });

beforeAll(() => {
  MotionGlobalConfig.skipAnimations = true;
});
afterAll(() => {
  MotionGlobalConfig.skipAnimations = false;
});

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.setSystemTime(new Date("2026-12-06T12:00:00Z"));
  history.replaceState(null, "", "/en");
});

afterEach(() => {
  vi.useRealTimers();
  history.replaceState(null, "", "/");
});

describe("Stack", () => {
  it.each(locales)("introduces the explorer in %s", (locale) => {
    const t = messages[locale].stack;
    renderWithIntl(<Stack />, { locale });

    expect(
      screen.getByRole("heading", { level: 2, name: t.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        t.intro.replace(
          "{count}",
          String(getContent(locale).technologies.length),
        ),
      ),
    ).toBeInTheDocument();
    expect(tiles()).toHaveLength(TECH_LIMIT);
  });

  it("details the first technology: layer, years, projects and links", () => {
    const flutter = technologies[0]!;
    renderWithIntl(<Stack />);
    const detail = document.getElementById("tech-detail")!;

    expect(
      within(detail).getByRole("heading", { level: 3, name: flutter.name }),
    ).toBeInTheDocument();
    expect(within(detail).getByText("mobile layer")).toBeInTheDocument();
    expect(within(detail).getByText("3 years ago")).toBeInTheDocument();
    const used = projectsUsing(flutter, projects);
    expect(
      within(detail).getByText(String(used.length).padStart(2, "0")),
    ).toBeInTheDocument();
    expect(
      within(detail).getByRole("link", { name: /Official site/ }),
    ).toHaveAttribute("href", flutter.site);
    expect(
      within(detail).getByRole("link", { name: /Documentation/ }),
    ).toHaveAttribute("href", flutter.docs);
  });

  it("selects a technology from the grid", async () => {
    renderWithIntl(<Stack />, { locale: "pt-BR" });
    const react = within(document.getElementById("tech-grid")!).getByRole(
      "button",
      { name: "React" },
    );

    await userEvent.click(react);

    expect(react).toHaveAttribute("aria-pressed", "true");
    const detail = document.getElementById("tech-detail")!;
    expect(
      within(detail).getByRole("heading", { level: 3, name: "React" }),
    ).toBeInTheDocument();
    expect(within(detail).getByText("Camada de interface")).toBeInTheDocument();
  });

  it("glides to the details when they sit below the grid", async () => {
    renderWithIntl(<Stack />, { locale: "pt-BR" });
    const detail = document.getElementById("tech-detail")!;
    vi.spyOn(detail, "getBoundingClientRect").mockReturnValue({
      top: 900,
    } as DOMRect);
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    await userEvent.click(
      within(document.getElementById("tech-grid")!).getByRole("button", {
        name: "Go",
      }),
    );

    expect(scroll).toHaveBeenCalledWith({ top: 804, behavior: "smooth" });
    scroll.mockRestore();
  });

  it("glides to the details when Enter picks the first match", async () => {
    renderWithIntl(<Stack />, { locale: "pt-BR" });
    const detail = document.getElementById("tech-detail")!;
    vi.spyOn(detail, "getBoundingClientRect").mockReturnValue({
      top: 700,
    } as DOMRect);
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    await userEvent.type(
      screen.getByRole("searchbox", { name: "Buscar tecnologia" }),
      "react{Enter}",
    );

    expect(scroll).toHaveBeenCalledWith({ top: 604, behavior: "smooth" });
    scroll.mockRestore();
  });

  it("stays in place when the details sit beside the grid", async () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: query.includes("min-width"),
    })) as typeof window.matchMedia;
    renderWithIntl(<Stack />, { locale: "pt-BR" });
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    await userEvent.click(
      within(document.getElementById("tech-grid")!).getByRole("button", {
        name: "Go",
      }),
    );

    expect(scroll).not.toHaveBeenCalled();
    scroll.mockRestore();
    window.matchMedia = original;
  });

  it("opens a project that uses the technology", async () => {
    renderWithIntl(<Stack />);
    const flutter = technologies[0]!;
    const first = projectsUsing(flutter, projects)[0]!;

    await userEvent.click(
      within(document.getElementById("tech-detail")!).getByRole("button", {
        name: first.name,
      }),
    );

    expect(window.location.pathname).toBe(`/en/projects/${first.slug}`);
  });

  it("says when a technology is only used in studies and work", async () => {
    const unused = technologies.find(
      (t) => projectsUsing(t, projects).length === 0,
    );
    if (!unused) return;
    renderWithIntl(<Stack />);

    await userEvent.type(search(), unused.name);
    await userEvent.click(
      within(document.getElementById("tech-grid")!).getByRole("button", {
        name: unused.name,
      }),
    );

    expect(screen.getByText("Studies and work")).toBeInTheDocument();
  });

  it("filters by layer and shows every match", async () => {
    renderWithIntl(<Stack />);
    const group = within(
      screen.getByRole("group", { name: "Filter by layer" }),
    );

    await userEvent.click(group.getByRole("button", { name: "Data" }));

    expect(group.getByRole("button", { name: "Data" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(tiles()).toHaveLength(
      technologies.filter((t) => t.layer === "data").length,
    );
    expect(screen.queryByRole("button", { name: /View all/ })).toBeNull();
  });

  it("searches, picks the first match with Enter and clears with Escape", async () => {
    renderWithIntl(<Stack />);

    await userEvent.type(search(), "post{Enter}");
    expect(tiles()).toHaveLength(1);
    expect(screen.getByText(`1 of ${technologies.length}`)).toBeInTheDocument();
    expect(
      within(document.getElementById("tech-detail")!).getByRole("heading", {
        level: 3,
        name: "PostgreSQL",
      }),
    ).toBeInTheDocument();

    await userEvent.type(search(), "{Escape}");
    expect(search()).toHaveValue("");
  });

  it("tells when nothing matches and clears with the button", async () => {
    renderWithIntl(<Stack />);

    await userEvent.type(search(), "cobol");
    expect(screen.getByRole("status")).toHaveTextContent(
      "No technology found for “cobol”.",
    );

    await userEvent.click(screen.getByRole("button", { name: /Clear search/ }));
    expect(search()).toHaveValue("");
    expect(search()).toHaveFocus();
  });

  it("shows every technology on demand", async () => {
    renderWithIntl(<Stack />);

    await userEvent.click(
      screen.getByRole("button", { name: /View all technologies/ }),
    );

    expect(tiles()).toHaveLength(technologies.length);
  });

  it("focuses the search with / while the section is on screen", () => {
    renderWithIntl(<Stack />);
    const section = document.getElementById("stack")!;
    vi.spyOn(section, "getBoundingClientRect").mockReturnValue({
      top: 0,
      bottom: 500,
    } as DOMRect);

    act(() => {
      fireEvent.keyDown(document.body, { key: "/" });
    });
    expect(search()).toHaveFocus();

    const typed = fireEvent.keyDown(search(), { key: "/" });
    expect(typed).toBe(true);
  });

  it("leaves / alone while the section is off screen", () => {
    renderWithIntl(<Stack />);
    vi.spyOn(
      document.getElementById("stack")!,
      "getBoundingClientRect",
    ).mockReturnValue({ top: 2000, bottom: 3000 } as DOMRect);

    fireEvent.keyDown(document.body, { key: "/" });
    fireEvent.keyDown(document.body, { key: "a" });

    expect(search()).not.toHaveFocus();
  });
});

describe("projectsUsing", () => {
  it("matches the name and the aliases without case", () => {
    const tailwind = technologies.find((t) => t.id === "tailwind")!;
    const used = projectsUsing(tailwind, projects);

    expect(used.length).toBeGreaterThan(0);
    for (const p of used)
      expect(p.stack.map((s) => s.toLowerCase())).toContain("tailwind css");
  });
});

describe("filterTechnologies", () => {
  it("combines the layer and a trimmed query", () => {
    expect(
      filterTechnologies(technologies, "mobile", "  DART ", "en").map(
        (t) => t.id,
      ),
    ).toEqual(["dart"]);
    expect(filterTechnologies(technologies, "data", "dart", "en")).toEqual([]);
  });
});
