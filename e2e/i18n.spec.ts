import { expect, test } from "./fixtures";

const locales = [
  { locale: "en", lang: "en", role: "Full Cycle Developer" },
  { locale: "pt-BR", lang: "pt-BR", role: "Desenvolvedor Full Cycle" },
  { locale: "es", lang: "es", role: "Desarrollador Full Cycle" },
] as const;

const site = "https://dariomatias.dev";

test.describe("locale detection", () => {
  for (const { browserLocale, expected } of [
    { browserLocale: "pt-BR", expected: "/pt-BR" },
    { browserLocale: "es-ES", expected: "/es" },
    { browserLocale: "en-US", expected: "/en" },
    { browserLocale: "fr-FR", expected: "/en" },
  ]) {
    test(`redirects / to ${expected} for a ${browserLocale} browser`, async ({
      browser,
    }) => {
      const context = await browser.newContext({ locale: browserLocale });
      const page = await context.newPage();

      await page.goto("/");

      await expect(page).toHaveURL(new RegExp(`${expected}$`));
      await context.close();
    });
  }
});

for (const { locale, lang, role } of locales) {
  test.describe(`/${locale}`, () => {
    test("renders in its language", async ({ page }) => {
      await page.goto(`/${locale}`);

      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: `Dário Matias, ${role}`,
        }),
      ).toBeVisible();
      await expect(page).toHaveTitle(`Dário Matias | ${role}`);
    });

    test("declares its canonical URL and every alternate", async ({ page }) => {
      await page.goto(`/${locale}`);

      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${site}/${locale}`,
      );
      for (const [hreflang, path] of [
        ["en", "/en"],
        ["pt-BR", "/pt-BR"],
        ["es", "/es"],
        ["x-default", "/en"],
      ]) {
        await expect(
          page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`),
        ).toHaveAttribute("href", `${site}${path}`);
      }
    });

    test("serves its share image", async ({ page, request }) => {
      await page.goto(`/${locale}`);

      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        `${site}/${locale}/og.png`,
      );
      await expect(
        page.locator('meta[property="og:image:alt"]'),
      ).toHaveAttribute("content", `Dário Matias, ${role}`);

      const response = await request.get(`/${locale}/og.png`);

      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toBe("image/png");
    });

    test("has no detectable accessibility violations", async ({
      page,
      makeAxeBuilder,
    }) => {
      await page.goto(`/${locale}`);

      const results = await makeAxeBuilder().analyze();

      expect(results.violations).toEqual([]);
    });
  });
}

test.describe("not found", () => {
  test("shows the localized page for unknown paths", async ({ page }) => {
    const response = await page.goto("/pt-BR/caminho-inexistente");

    expect(response?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Esta página não existe.",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  });

  test("links back to the home page of the same locale", async ({ page }) => {
    await page.goto("/es/no-existe");

    await page.getByRole("link", { name: "Volver al inicio" }).click();

    await expect(page).toHaveURL(/\/es$/);
  });

  test("treats unsupported locales as unknown paths", async ({ page }) => {
    const response = await page.goto("/fr");

    expect(response?.status()).toBe(404);
  });
});

test.describe("sitemap", () => {
  test("lists every locale with its alternates", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();

    for (const path of ["/en", "/pt-BR", "/es"])
      expect(xml).toContain(`<loc>${site}${path}</loc>`);
    expect(xml).toContain(`hreflang="pt-BR"`);
    expect(xml).toContain(`hreflang="x-default"`);
  });
});
