import { act, fireEvent, screen } from "@testing-library/react";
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

import { resetEggs } from "@/lib/eggs";
import { renderWithIntl } from "@/test/render";

import { EasterEggs, greet } from "./easter-eggs";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "B",
  "a",
];

type Win = { __greeted?: boolean };
const log = () => vi.mocked(window.console["log"]);

beforeAll(() => {
  MotionGlobalConfig.skipAnimations = true;
});
afterAll(() => {
  MotionGlobalConfig.skipAnimations = false;
});

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  resetEggs();
  delete (window as unknown as Win).__greeted;
  vi.spyOn(window.console, "log").mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function konami(target: Window | Element = window) {
  act(() => {
    for (const key of KONAMI) fireEvent.keyDown(target, { key });
  });
}

describe("greet", () => {
  it("greets only once per page", () => {
    greet(["Hello", "line"]);
    greet(["Hello", "line"]);

    expect(log()).toHaveBeenCalledTimes(2);
  });
});

describe("EasterEggs", () => {
  it("greets in the console in the reader's language", () => {
    renderWithIntl(<EasterEggs />, { locale: "pt-BR" });

    const text = log().mock.calls.flat().join("\n");
    expect(text).toContain("Olá, dev.");
    expect(text).toContain("fliperama");
  });

  it("turns the blueprint mode on and off with the Konami code", () => {
    renderWithIntl(<EasterEggs />);

    konami();
    expect(document.querySelector("[data-blueprint]")).not.toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Blueprint mode on.");

    konami();
    expect(screen.getByRole("status")).toHaveTextContent("Blueprint mode off.");
  });

  it("ignores the code typed into a field", () => {
    renderWithIntl(
      <>
        <input aria-label="Field" />
        <EasterEggs />
      </>,
    );

    konami(screen.getByRole("textbox", { name: "Field" }));

    expect(document.querySelector("[data-blueprint]")).toBeNull();
  });
});
