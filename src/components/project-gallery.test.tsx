import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getContent } from "@/content";
import { embla } from "@/test/embla";
import { renderWithIntl } from "@/test/render";

import { ProjectGallery } from "./project-gallery";

vi.mock("embla-carousel-react", () => import("@/test/embla"));
vi.mock("yet-another-react-lightbox", () => import("@/test/lightbox"));
vi.mock("yet-another-react-lightbox/plugins/zoom", () => ({ default: {} }));

const projects = getContent("en").projects;
const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

beforeEach(() => embla.reset(4));

describe("ProjectGallery", () => {
  it("keeps the plain cover for a project with a single capture", () => {
    renderWithIntl(<ProjectGallery project={bySlug("go-auth")} />);

    expect(screen.queryByRole("group")).toBeNull();
    expect(
      screen.getByRole("img", { name: "Go Auth page" }),
    ).toBeInTheDocument();
  });

  it("turns app screens into a carousel with thumbnails", async () => {
    renderWithIntl(<ProjectGallery project={bySlug("elevasign")} />);

    const carousel = screen.getByRole("group", {
      name: /^Captures of ElevaSign/,
    });
    expect(carousel).toHaveAttribute("aria-roledescription", "carousel");
    expect(
      screen.getByRole("img", { name: "Screen 1 of the ElevaSign app" }),
    ).toBeInTheDocument();
    const thumbs = within(screen.getByRole("list", { name: "Thumbnails" }));
    expect(thumbs.getAllByRole("button")).toHaveLength(4);

    await userEvent.click(
      thumbs.getByRole("button", { name: "Show capture 3" }),
    );

    expect(embla.api.scrollTo).toHaveBeenCalledWith(2);
    expect(
      thumbs.getByRole("button", { name: "Show capture 3" }),
    ).toHaveAttribute("aria-current", "true");
    expect(screen.getByText("03 / 04")).toBeInTheDocument();
  });

  it("frames site pages with their host and steps with the arrows", async () => {
    const site = bySlug("mac-docs");
    renderWithIntl(<ProjectGallery project={site} />);

    expect(
      screen.getByRole("img", { name: "MacDocs page, capture 1 of 5" }),
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Next capture" }));
    expect(embla.api.scrollNext).toHaveBeenCalled();
    await userEvent.click(
      screen.getByRole("button", { name: "Previous capture" }),
    );
    expect(embla.api.scrollPrev).toHaveBeenCalled();
  });

  it("handles the arrow keys itself so the sheet does not change project", () => {
    renderWithIntl(<ProjectGallery project={bySlug("elevasign")} />);
    const carousel = screen.getByRole("group");

    const right = fireEvent.keyDown(carousel, { key: "ArrowRight" });
    fireEvent.keyDown(carousel, { key: "ArrowLeft" });
    fireEvent.keyDown(carousel, { key: "Tab" });

    expect(right).toBe(false);
    expect(embla.api.scrollNext).toHaveBeenCalledTimes(1);
    expect(embla.api.scrollPrev).toHaveBeenCalledTimes(1);
  });

  it("brings a neighbour to the centre, then enlarges the current one", async () => {
    renderWithIntl(<ProjectGallery project={bySlug("elevasign")} />);
    const second = screen.getByRole("img", {
      name: "Screen 2 of the ElevaSign app",
    });

    await userEvent.click(second);
    expect(embla.api.scrollTo).toHaveBeenCalledWith(1);

    await userEvent.click(second);
    const lightbox = await screen.findByRole("dialog", {
      name: "Full screen capture",
    });
    expect(within(lightbox).getByText("02 / 04")).toBeInTheDocument();
  });

  it("opens full screen with Enter or the enlarge button, and keeps both in step", async () => {
    renderWithIntl(<ProjectGallery project={bySlug("elevasign")} />);

    fireEvent.keyDown(screen.getByRole("group"), { key: "Enter" });
    const lightbox = await screen.findByRole("dialog");
    expect(within(lightbox).getByText("01 / 04")).toBeInTheDocument();

    await userEvent.click(
      within(lightbox).getByRole("button", { name: "Next capture" }),
    );
    expect(within(lightbox).getByText("02 / 04")).toBeInTheDocument();
    expect(embla.api.scrollTo).toHaveBeenLastCalledWith(1, true);

    await userEvent.click(
      within(lightbox).getByRole("button", { name: "Close" }),
    );
    expect(screen.queryByRole("dialog")).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: "Enlarge" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("stops listening to the carousel when it leaves", () => {
    const { unmount } = renderWithIntl(
      <ProjectGallery project={bySlug("elevasign")} />,
    );
    expect(embla.handlers.get("select")?.size).toBe(1);

    unmount();

    expect(embla.handlers.get("select")?.size).toBe(0);
    act(() => embla.select(2));
  });
});
