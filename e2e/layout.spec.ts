import { expect, test } from "./fixtures";

test.describe("layout", () => {
  test("skips to the main content from the keyboard", async ({ page }) => {
    await page.goto("/en");

    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/#content$/);
  });

  test("switches language and keeps the page", async ({ page, isMobile }) => {
    await page.goto("/en");
    if (isMobile) await page.getByRole("button", { name: "Menu" }).click();

    await page
      .getByRole("link", { name: "Português (Brasil)" })
      .first()
      .click();

    await expect(page).toHaveURL(/\/pt-BR$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("contentinfo")).toContainText("Voltar ao topo");
  });

  test("opens and closes the menu", async ({ page }) => {
    await page.goto("/es");

    await page.getByRole("button", { name: "Menú" }).click();
    const dialog = page.getByRole("dialog", { name: "Menú del sitio" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: /Proyectos/ })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("the open menu has no accessibility violations", async ({
    page,
    makeAxeBuilder,
  }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.waitForTimeout(1200);

    const results = await makeAxeBuilder().include("#site-menu").analyze();

    expect(results.violations).toEqual([]);
  });

  test("copies the email from the footer", async ({
    page,
    context,
    browserName,
  }) => {
    test.skip(
      browserName !== "chromium",
      "Clipboard permissions are Chromium-only",
    );
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/en");

    await page
      .getByRole("contentinfo")
      .getByRole("button", { name: /^Copy / })
      .click();

    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("button", { name: "Email copied" }),
    ).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      "dariomatias.dev@gmail.com",
    );
  });

  test("shows the local time once hydrated", async ({ page }) => {
    await page.goto("/en");

    await expect(page.getByRole("contentinfo").locator("time")).toHaveText(
      /^\d{2}:\d{2}$/,
    );
  });
});

test.describe("site files", () => {
  test("serves the site icon", async ({ page, request }) => {
    await page.goto("/en");

    const href = await page
      .locator('link[rel="icon"]')
      .first()
      .getAttribute("href");
    const icon = await request.get(href!);
    expect(icon.status()).toBe(200);
    expect(icon.headers()["content-type"]).toContain("image/svg+xml");
  });

  test("answers 404 for unknown files outside a locale", async ({
    request,
  }) => {
    for (const path of ["/favicon.ico", "/foo.txt", "/apple-touch-icon.png"])
      expect((await request.get(path)).status(), path).toBe(404);
  });
});

test.describe("not found page", () => {
  test("suggests featured projects in the current locale", async ({ page }) => {
    await page.goto("/es/pagina-inexistente");

    const suggestions = page.getByRole("navigation", {
      name: "Quizás buscabas",
    });
    await expect(suggestions.getByRole("link")).toHaveCount(3);
    await expect(suggestions.getByRole("link").first()).toHaveAttribute(
      "href",
      "/es/proyectos/elevasign",
    );
  });

  test("links to the projects section and contact channels", async ({
    page,
  }) => {
    await page.goto("/en/missing-page");

    await expect(
      page.getByRole("link", { name: "See projects" }),
    ).toHaveAttribute("href", "/en#projects");
    await expect(page.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      /^mailto:.+subject=Contact%20from%20the%20portfolio$/,
    );
    await expect(page.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
      "target",
      "_blank",
    );
  });

  test("has no accessibility violations once the entrance settles", async ({
    page,
    makeAxeBuilder,
  }) => {
    await page.goto("/en/missing-page");
    await page.waitForTimeout(2500);

    const results = await makeAxeBuilder().analyze();

    expect(results.violations).toEqual([]);
  });
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("renders the static logo without the entrance", async ({ page }) => {
    await page.goto("/en");

    await expect(page.locator("#logo-header-g")).toHaveCount(1);
    await expect(page.locator("#logo-header-anim-g")).toHaveCount(0);
  });
});
