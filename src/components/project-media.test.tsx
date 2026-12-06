import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getContent, type Project } from "@/content";
import { renderWithIntl } from "@/test/render";

import { FadeImage, hostOf, ProjectMedia, shotImages } from "./project-media";

const projects = getContent("en").projects;
const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

describe("ProjectMedia", () => {
  it("shows an app as its screens, the lead one described", () => {
    renderWithIntl(<ProjectMedia project={bySlug("elevasign")} priority />);

    expect(
      screen.getByRole("img", { name: "Screens of the ElevaSign app" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Google Play")).toBeInTheDocument();
  });

  it("frames a site in a browser window with its host", () => {
    renderWithIntl(<ProjectMedia project={bySlug("go-pkg")} />);

    expect(
      screen.getByRole("img", { name: "Go PKG page" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(hostOf(bySlug("go-pkg").live?.href)),
    ).toBeInTheDocument();
  });

  it("frames a store strip like a page when there are no single screens", () => {
    const strip: Project = {
      ...bySlug("elevasign"),
      shot: { ...bySlug("elevasign").shot!, screens: undefined },
    };

    renderWithIntl(<ProjectMedia project={strip} />);

    expect(
      screen.getByRole("img", { name: "Screens of the ElevaSign app" }),
    ).toHaveAttribute("src", expect.stringContaining("elevasign.webp"));
  });

  it("sets the name on the stage when there is no capture", () => {
    const bare: Project = { ...bySlug("go-auth"), shot: undefined };

    renderWithIntl(<ProjectMedia project={bare} />);

    expect(screen.getByText(bare.name)).toBeInTheDocument();
    expect(screen.getByText("Backend")).toBeInTheDocument();
  });
});

describe("FadeImage", () => {
  it("eases in once the image has loaded", async () => {
    let loaded = 0;
    renderWithIntl(
      <FadeImage
        src="/projects/zenite.webp"
        alt="Zenite"
        width={10}
        height={10}
        onLoad={() => loaded++}
      />,
    );
    const img = screen.getByRole("img", { name: "Zenite" });
    expect(img).toHaveAttribute("data-loaded", "false");

    fireEvent.load(img);

    await waitFor(() => expect(img).toHaveAttribute("data-loaded", "true"));
    expect(loaded).toBe(1);
  });
});

describe("shotImages", () => {
  it("lists every capture, lead first", () => {
    const site = bySlug("go-pkg").shot!;
    expect(shotImages(site)).toEqual([site.src, ...site.screens!]);
    const app = bySlug("elevasign").shot!;
    expect(shotImages(app)).toEqual(app.screens);
    expect(shotImages({ ...app, screens: undefined })).toEqual([app.src]);
  });
});

describe("hostOf", () => {
  it("shows the bare host of a site", () => {
    expect(hostOf("https://www.example.com/path")).toBe("example.com");
    expect(hostOf(undefined)).toBe("");
  });
});
