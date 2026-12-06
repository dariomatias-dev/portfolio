import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { ShowMore } from "./show-more";

function renderShowMore(open: boolean, top = -300) {
  const onToggle = vi.fn();
  const anchor = createRef<HTMLDivElement>();
  render(
    <>
      <div ref={anchor} />
      <ShowMore
        open={open}
        onToggle={onToggle}
        hidden={9}
        more="View all"
        less="Show less"
        controls="list"
        anchor={anchor}
      />
    </>,
  );
  vi.spyOn(anchor.current!, "getBoundingClientRect").mockReturnValue({
    top,
  } as DOMRect);
  return onToggle;
}

describe("ShowMore", () => {
  it("offers the hidden count while collapsed", async () => {
    const scrollBy = vi.fn();
    window.scrollBy = scrollBy;
    const onToggle = renderShowMore(false);

    const button = screen.getByRole("button", { name: /^View all\s*\+9$/ });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveAttribute("aria-controls", "list");
    await userEvent.click(button);

    expect(onToggle).toHaveBeenCalled();
    expect(scrollBy).not.toHaveBeenCalled();
  });

  it("brings the list back into view when it collapses", async () => {
    const scrollBy = vi.fn();
    window.scrollBy = scrollBy;
    renderShowMore(true);

    await userEvent.click(
      screen.getByRole("button", { name: "Show less", expanded: true }),
    );

    expect(scrollBy).toHaveBeenCalledWith({ top: -396, behavior: "smooth" });
  });

  it("stays put when the list top is still on screen", async () => {
    const scrollBy = vi.fn();
    window.scrollBy = scrollBy;
    renderShowMore(true, 120);

    await userEvent.click(screen.getByRole("button", { name: "Show less" }));

    expect(scrollBy).not.toHaveBeenCalled();
  });
});
