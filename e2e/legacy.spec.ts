import { expect, test } from "./fixtures";

test.describe("first version addresses", () => {
  for (const [headers, target] of [
    [{}, "/en/resume.pdf"],
    [{ "accept-language": "pt-BR,pt;q=0.9,en;q=0.8" }, "/pt/resume.pdf"],
    [{ "accept-language": "es-AR,es;q=0.9" }, "/es/resume.pdf"],
    [
      { "accept-language": "pt-BR,pt;q=0.9", cookie: "NEXT_LOCALE=es" },
      "/es/resume.pdf",
    ],
    [
      { "accept-language": "pt-BR", cookie: "NEXT_LOCALE=en" },
      "/en/resume.pdf",
    ],
  ] as const) {
    test(`sends /cv.pdf to ${target} for ${JSON.stringify(headers)}`, async ({
      request,
    }) => {
      const response = await request.get("/cv.pdf", {
        headers,
        maxRedirects: 0,
      });

      expect(response.status()).toBe(307);
      expect(response.headers()["location"]).toBe(target);
    });
  }

  test("opens an old section anchor at the section that replaced it", async ({
    page,
  }) => {
    await page.goto("/en#career");

    await expect(page).toHaveURL(/\/en#journey$/);
    await expect(page.locator("#journey")).toBeInViewport();
  });
});
