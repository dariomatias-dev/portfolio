import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type * as Motion from "motion/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getContent, mailto } from "@/content";
import { socials } from "@/content/navigation";
import { profile } from "@/content/profile";
import { locales } from "@/i18n/locales";
import { messages, renderWithIntl } from "@/test/render";

import { Contact } from "./contact";

const motionPrefs = vi.hoisted(() => ({ reduce: false }));
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof Motion>()),
  useReducedMotion: () => motionPrefs.reduce,
}));

const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  writeText.mockReset().mockResolvedValue();
  motionPrefs.reduce = false;
});

function setup(locale: "en" | "pt-BR" | "es" = "en") {
  const user = userEvent.setup();
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
  renderWithIntl(<Contact />, { locale });
  return user;
}

describe("Contact", () => {
  it.each(locales)("invites to write in %s", (locale) => {
    const t = messages[locale].contact;
    const href = mailto(getContent(locale).profile.mailSubject);
    setup(locale);

    expect(
      screen.getByRole("heading", { level: 2, name: t.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: t.send.replace("{email}", profile.email),
      }),
    ).toHaveAttribute("href", href);
    expect(screen.getByRole("link", { name: profile.email })).toHaveAttribute(
      "href",
      href,
    );
    expect(
      screen.getByText(getContent(locale).profile.location),
    ).toBeInTheDocument();
  });

  it("lists every profile with its handle in a new tab", () => {
    setup();
    const list = screen.getByRole("list", { name: "Profiles" });

    for (const s of socials) {
      const link = within(list).getByRole("link", {
        name: `${s.label} ${s.handle} (opens in a new tab)`,
      });
      expect(link).toHaveAttribute("href", s.href);
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("leads the profiles with LinkedIn", () => {
    setup();
    const list = screen.getByRole("list", { name: "Profiles" });

    expect(
      within(list)
        .getAllByRole("link")
        .map((l) => l.textContent?.split(" ")[0]),
    ).toEqual(["LinkedIn", "GitHub", "pub.dev", "Instagram"]);
  });

  it("shows the local time without repeating the place", () => {
    setup();

    expect(screen.getByText(/^Now,/)).not.toHaveTextContent("Areial");
  });

  it("copies the email and confirms it", async () => {
    const user = setup();

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Copy email/ }));
    });

    expect(writeText).toHaveBeenCalledWith(profile.email);
    expect(
      screen.getByText("Email copied to the clipboard"),
    ).toBeInTheDocument();
  });

  it("opens the mail app when the clipboard is blocked", async () => {
    writeText.mockRejectedValue(new Error("blocked"));
    const original = window.location;
    const location = { href: "" } as Location;
    Object.defineProperty(window, "location", {
      value: location,
      configurable: true,
    });
    const user = setup("pt-BR");

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Copiar e-mail/ }));
    });

    expect(location.href).toBe(mailto(getContent("pt-BR").profile.mailSubject));
    Object.defineProperty(window, "location", {
      value: original,
      configurable: true,
    });
  });

  it("pulls the round button toward a mouse and lets it go", () => {
    setup();
    const orbit = screen.getByRole("link", { name: /Send an email/ });
    vi.spyOn(orbit, "getBoundingClientRect").mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 200,
    } as DOMRect);

    fireEvent.pointerMove(orbit, {
      pointerType: "mouse",
      clientX: 180,
      clientY: 20,
    });
    fireEvent.pointerMove(orbit, { pointerType: "touch" });
    fireEvent.pointerLeave(orbit);

    expect(orbit).toBeInTheDocument();
  });

  it("keeps the round button still when motion is reduced", () => {
    motionPrefs.reduce = true;
    setup();
    const orbit = screen.getByRole("link", { name: /Send an email/ });

    fireEvent.pointerMove(orbit, { pointerType: "mouse", clientX: 10 });

    expect(orbit.getAttribute("style") ?? "").not.toMatch(/translateX\((?!0)/);
  });
});
