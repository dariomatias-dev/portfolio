import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Cursor } from "./cursor";

const original = window.matchMedia;

function setPointer(fine: boolean, reduce = false) {
  window.matchMedia = ((query: string) => ({
    ...original(query),
    matches: query.includes("reduced-motion") ? reduce : fine,
  })) as typeof window.matchMedia;
}

afterEach(() => {
  window.matchMedia = original;
});

async function renderCursor() {
  const view = render(
    <>
      <button type="button">Plain</button>
      <button type="button" data-cursor="Details">
        Labelled
      </button>
      <p>Text</p>
      <Cursor />
    </>,
  );
  await act(async () => {
    await new Promise((r) => setTimeout(r, 0));
  });
  return view;
}

const ring = () => document.querySelector("[data-cursor-ring]");

describe("Cursor", () => {
  it("stays out on touch screens", async () => {
    setPointer(false);
    await renderCursor();

    expect(ring()).toBeNull();
  });

  it("stays out when motion is reduced", async () => {
    setPointer(true, true);
    await renderCursor();

    expect(ring()).toBeNull();
  });

  it("grows over controls and shows their label", async () => {
    setPointer(true);
    const { getByText } = await renderCursor();

    fireEvent.pointerMove(getByText("Plain"), { clientX: 10, clientY: 10 });
    expect(ring()).toHaveAttribute("data-state", "hover");

    fireEvent.pointerMove(getByText("Labelled"), { clientX: 20, clientY: 20 });
    expect(ring()).toHaveAttribute("data-state", "label");
    expect(ring()).toHaveTextContent("Details");

    fireEvent.pointerMove(getByText("Text"), { clientX: 30, clientY: 30 });
    fireEvent.pointerDown(window);
    expect(ring()).toHaveAttribute("data-state", "down");
    fireEvent.pointerUp(window);
    expect(ring()).toHaveAttribute("data-state", "idle");

    fireEvent.pointerLeave(document);
    expect(ring()).toHaveAttribute("aria-hidden", "true");
  });
});
