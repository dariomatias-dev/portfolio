import type { ReactNode } from "react";

type Props = {
  open: boolean;
  close: () => void;
  index: number;
  slides: { src: string; alt: string }[];
  on: { view: (e: { index: number }) => void };
  labels: Record<string, string>;
  render: { controls: () => ReactNode } & Record<string, () => ReactNode>;
};

/**
 * Stand-in for `yet-another-react-lightbox`: renders the current slide, the
 * custom controls and buttons for the labels and icons it is given. Use with
 * `vi.mock("yet-another-react-lightbox", () => import("@/test/lightbox"))`.
 */
export default function Lightbox({
  close,
  index,
  slides,
  on,
  labels,
  render,
}: Props) {
  const slide = slides[index];
  return (
    <div role="dialog" aria-label={labels.Lightbox}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a plain stand-in */}
      {slide && <img src={slide.src} alt={slide.alt} />}
      <button
        type="button"
        aria-label={labels.Previous}
        onClick={() =>
          on.view({ index: (index - 1 + slides.length) % slides.length })
        }
      >
        {render.iconPrev?.()}
      </button>
      <button
        type="button"
        aria-label={labels.Next}
        onClick={() => on.view({ index: (index + 1) % slides.length })}
      >
        {render.iconNext?.()}
      </button>
      <button type="button" aria-label={labels["Zoom in"]}>
        {render.iconZoomIn?.()}
      </button>
      <button type="button" aria-label={labels["Zoom out"]}>
        {render.iconZoomOut?.()}
      </button>
      <button type="button" aria-label={labels.Close} onClick={close}>
        {render.iconClose?.()}
      </button>
      <p>{labels["{index} of {total}"]}</p>
      {render.controls()}
    </div>
  );
}
