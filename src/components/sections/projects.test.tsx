import { act, screen, within } from "@testing-library/react";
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
import { embla } from "@/test/embla";
import { messages, renderWithIntl } from "@/test/render";

import { ARCHIVE_LIMIT, Projects, sortArchive } from "./projects";

vi.mock("next/navigation", () => import("@/test/next-navigation"));
vi.mock("embla-carousel-react", () => import("@/test/embla"));

const { projects } = getContent("en");
const featured = projects.filter((p) => p.featured);
const rows = () => document.querySelectorAll("#archive-list > li");

beforeAll(() => {
  MotionGlobalConfig.skipAnimations = true;
});
afterAll(() => {
  MotionGlobalConfig.skipAnimations = false;
});

beforeEach(() => {
  embla.reset(4);
  history.replaceState(null, "", "/en");
});

afterEach(() => history.replaceState(null, "", "/"));

describe("Projects", () => {
  it.each(locales)(
    "presents the featured work and the archive in %s",
    (locale) => {
      const t = messages[locale].projects;
      renderWithIntl(<Projects />, { locale });

      expect(
        screen.getByRole("heading", { level: 2, name: t.title }),
      ).toBeInTheDocument();
      for (const p of getContent(locale).projects.filter((x) => x.featured)) {
        const article = screen.getByRole("article", { name: p.name });
        expect(within(article).getByText(p.summary)).toBeInTheDocument();
        expect(
          within(article).getByRole("list", { name: t.technologies }),
        ).toBeInTheDocument();
      }
      expect(rows()).toHaveLength(ARCHIVE_LIMIT);
    },
  );

  it("spells out how many highlights there are", () => {
    renderWithIntl(<Projects />, { locale: "pt-BR" });

    expect(screen.getByText(/^Três destaques e o arquivo/)).toBeInTheDocument();
  });

  it("links each featured project to its live version and repository", () => {
    renderWithIntl(<Projects />);
    const sql = within(screen.getByRole("article", { name: "SQL Studio" }));

    expect(sql.getByRole("link", { name: /^Website/ })).toHaveAttribute(
      "target",
      "_blank",
    );
    expect(
      sql.getByRole("link", { name: /SQL Studio repository on GitHub/ }),
    ).toHaveAttribute("href", featured[1]!.repo);
    expect(sql.getByText("Closed beta")).toBeInTheDocument();
  });

  it("opens a project from its cover, its button or an archive row", async () => {
    renderWithIntl(<Projects />);

    await userEvent.click(
      screen.getByRole("button", { name: "View details of ElevaSign" }),
    );
    expect(window.location.pathname).toBe("/en/projects/elevasign");
    expect(
      await screen.findByRole("dialog", { name: "ElevaSign" }),
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(window.location.pathname).toBe("/en");

    await userEvent.click(
      screen.getByRole("button", { name: "View details SQL Studio" }),
    );
    expect(window.location.pathname).toBe("/en/projects/sql-studio");

    act(() => {
      history.replaceState(null, "", "/en");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    const newest = sortArchive(projects, "en")[0]!;
    await userEvent.click(
      within(document.getElementById("archive-list")!).getAllByRole(
        "button",
      )[0]!,
    );
    expect(window.location.pathname).toBe(`/en/projects/${newest.slug}`);
  });

  it("steps to the next project from the open sheet", async () => {
    history.replaceState(null, "", "/en/projects/elevasign");
    renderWithIntl(<Projects initialProject="elevasign" />);

    await userEvent.click(
      await screen.findByRole("button", { name: "Next project: SQL Studio" }),
    );

    expect(window.location.pathname).toBe("/en/projects/sql-studio");
  });

  it("filters the archive by area and counts each one", async () => {
    renderWithIntl(<Projects />);
    const filters = within(
      screen.getByRole("group", { name: "Filter projects" }),
    );
    const backend = projects.filter((p) => p.category === "backend");

    expect(
      filters.getByRole("button", { name: `All ${projects.length}` }),
    ).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(
      filters.getByRole("button", { name: `Backend ${backend.length}` }),
    );

    expect(rows()).toHaveLength(Math.min(backend.length, ARCHIVE_LIMIT));
  });

  it("shows the whole archive on demand and folds it back", async () => {
    renderWithIntl(<Projects />);

    await userEvent.click(
      screen.getByRole("button", { name: /View all projects/ }),
    );
    expect(rows()).toHaveLength(projects.length);

    await userEvent.click(screen.getByRole("button", { name: "Show less" }));
    expect(rows()).toHaveLength(ARCHIVE_LIMIT);
  });

  it("marks what is live and what is code only", () => {
    renderWithIntl(<Projects />);
    const archive = document.getElementById("archive-list")!;

    expect(within(archive).getAllByText(/^(Live|Code)$/).length).toBe(
      ARCHIVE_LIMIT,
    );
  });
});

describe("sortArchive", () => {
  it("puts the newest first, featured work first within a year, then by name", () => {
    const sorted = sortArchive(projects, "en");

    for (let i = 1; i < sorted.length; i++) {
      const [a, b] = [sorted[i - 1]!, sorted[i]!];
      expect(Number(a.year)).toBeGreaterThanOrEqual(Number(b.year));
      if (a.year === b.year && Boolean(a.featured) === Boolean(b.featured))
        expect(a.name.localeCompare(b.name, "en")).toBeLessThanOrEqual(0);
      if (a.year === b.year && !a.featured) expect(b.featured).toBeFalsy();
    }
  });
});
