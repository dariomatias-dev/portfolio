import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { profile } from "@/content/profile";
import { renderWithIntl } from "@/test/render";

import { CopyEmail } from "./copy-email";

const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  writeText.mockReset().mockResolvedValue();
});

function setup(locale?: "en" | "pt-BR") {
  const user = userEvent.setup();
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
  renderWithIntl(<CopyEmail />, { locale });
  return user;
}

describe("CopyEmail", () => {
  it("copies the email and confirms it", async () => {
    const user = setup();

    await user.click(
      screen.getByRole("button", { name: `Copy ${profile.email}` }),
    );

    expect(writeText).toHaveBeenCalledWith(profile.email);
    expect(
      screen.getByRole("button", { name: "Email copied" }),
    ).toHaveTextContent("Copied");
    expect(
      screen.getByText("Email copied to the clipboard"),
    ).toBeInTheDocument();
  });

  it("stays in the copy state when the clipboard is blocked", async () => {
    writeText.mockRejectedValue(new Error("blocked"));
    const user = setup("pt-BR");

    await act(async () => {
      await user.click(
        screen.getByRole("button", { name: `Copiar ${profile.email}` }),
      );
    });

    expect(screen.getByRole("button")).toHaveTextContent("Copiar");
  });
});
