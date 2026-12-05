import { describe, expect, it, vi } from "vitest";

import en from "@/messages/en.json";
import pt from "@/messages/pt.json";

vi.mock("next-intl/server", () => ({
  getRequestConfig: <T>(factory: T) => factory,
}));

const { default: getConfig } = await import("./request");

type Factory = (params: {
  requestLocale: Promise<string | undefined>;
}) => Promise<{
  locale: string;
  messages: unknown;
}>;

const resolve = (requested: string | undefined) =>
  (getConfig as unknown as Factory)({
    requestLocale: Promise.resolve(requested),
  });

describe("request config", () => {
  it("loads the messages of a supported locale", async () => {
    await expect(resolve("pt")).resolves.toEqual({
      locale: "pt",
      messages: pt,
    });
  });

  it.each([["fr"], [undefined]])(
    "falls back to English for %s",
    async (requested) => {
      await expect(resolve(requested)).resolves.toEqual({
        locale: "en",
        messages: en,
      });
    },
  );
});
