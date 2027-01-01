import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type * as Motion from "motion/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render";

import ProjectLightbox from "./project-lightbox";

vi.mock("yet-another-react-lightbox", () => import("@/test/lightbox"));
vi.mock("yet-another-react-lightbox/plugins/zoom", () => ({ default: {} }));

const motionPrefs = vi.hoisted(() => ({ reduce: false }));
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof Motion>()),
  useReducedMotion: () => motionPrefs.reduce,
}));

afterEach(() => {
  motionPrefs.reduce = false;
});

const images = ["/a.webp", "/b.webp", "/c.webp"];

function renderLightbox(locale: "en" | "pt-BR" = "en", phones = false) {
  const onIndex = vi.fn();
  const onClose = vi.fn();
  renderWithIntl(
    <ProjectLightbox
      title="Zenite"
      images={images}
      phones={phones}
      index={1}
      alt={(i) => `Capture ${i + 1}`}
      onClose={onClose}
      onIndex={onIndex}
    />,
    { locale },
  );
  return { onIndex, onClose };
}

describe("ProjectLightbox", () => {
  it("shows the title, position and a strip of thumbnails", async () => {
    const { onIndex } = renderLightbox();

    expect(screen.getByText("Zenite")).toBeInTheDocument();
    expect(screen.getByText("02 / 03")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Capture 2" })).toBeInTheDocument();
    const strip = within(screen.getByRole("list", { name: "Thumbnails" }));
    expect(
      strip.getByRole("button", { name: "Show capture 2" }),
    ).toHaveAttribute("aria-current", "true");

    await userEvent.click(
      strip.getByRole("button", { name: "Show capture 3" }),
    );

    expect(onIndex).toHaveBeenCalledWith(2);
  });

  it("labels the library's controls in the reader's language", () => {
    motionPrefs.reduce = true;
    renderLightbox("pt-BR", true);

    expect(
      screen.getByRole("dialog", { name: "Captura em tela cheia" }),
    ).toBeInTheDocument();
    for (const name of [
      "Captura anterior",
      "Próxima captura",
      "Aproximar",
      "Afastar",
      "Fechar",
    ])
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    expect(screen.getByText("{index} de {total}")).toBeInTheDocument();
  });
});
