import { expect, test } from "./fixtures";

const site = "https://dariomatias.dev";

test.describe("projects", () => {
  test("opens a project's details in place and closes back", async ({
    page,
  }) => {
    await page.goto("/en");
    const featured = page.getByRole("article", { name: "ElevaSign" });

    await featured
      .getByRole("button", { name: "View details ElevaSign" })
      .click();

    const sheet = page.getByRole("dialog", { name: "ElevaSign" });
    await expect(sheet).toBeVisible();
    await expect(page).toHaveURL(/\/en\/projects\/elevasign$/);
    await expect(sheet.getByRole("button", { name: "Close" })).toBeFocused();

    await page.keyboard.press("ArrowRight");
    await expect(
      page.getByRole("dialog", { name: "SQL Studio" }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/en\/projects\/sql-studio$/);

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page).toHaveURL(/\/en$/);
  });

  test("closes with the browser's Back button", async ({ page }) => {
    await page.goto("/pt-BR");
    await page
      .getByRole("article", { name: "SQL Studio" })
      .getByRole("button", { name: "Ver detalhes SQL Studio" })
      .click();
    await expect(page).toHaveURL(/\/pt-BR\/projetos\/sql-studio$/);

    await page.goBack();

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page).toHaveURL(/\/pt-BR$/);
  });

  test("filters and expands the archive", async ({ page }) => {
    await page.goto("/en");
    const list = page.locator("#archive-list > li");
    const filters = page.getByRole("group", { name: "Filter projects" });

    await expect(list).toHaveCount(6);
    await page.getByRole("button", { name: "View all projects" }).click();
    await expect(list).toHaveCount(15);

    await filters.getByRole("button", { name: /^Backend/ }).click();
    await expect(
      filters.getByRole("button", { name: /^Backend/ }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(list).not.toHaveCount(15);
  });

  test("has no accessibility violations with the details open", async ({
    page,
    makeAxeBuilder,
  }) => {
    await page.goto("/es/proyectos/elevasign");
    const sheet = page.getByRole("dialog", { name: "ElevaSign" });
    await expect(sheet).toBeVisible();
    await page.waitForTimeout(1200);

    const results = await makeAxeBuilder().include('[role="dialog"]').analyze();

    expect(results.violations).toEqual([]);
  });
});

test.describe("project route", () => {
  test("renders the sheet open, in its language, with its own metadata", async ({
    page,
  }) => {
    const response = await page.goto("/pt-BR/projetos/elevasign");

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("dialog", { name: "ElevaSign" })).toBeVisible();
    await expect(page).toHaveTitle("ElevaSign | Dário Matias");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${site}/pt-BR/projetos/elevasign`,
    );
    for (const [hreflang, path] of [
      ["en", "/en/projects/elevasign"],
      ["es", "/es/proyectos/elevasign"],
      ["x-default", "/en/projects/elevasign"],
    ])
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`),
      ).toHaveAttribute("href", `${site}${path}`);
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
      "content",
      "ElevaSign, projeto de Dário Matias",
    );
  });

  test("serves a share image per locale", async ({ page, request }) => {
    await page.goto("/es/proyectos/sql-studio");
    const image = await page
      .locator('meta[property="og:image"]')
      .getAttribute("content");

    const response = await request.get(new URL(image!).pathname);

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
  });

  test("answers unknown projects with 404", async ({ page }) => {
    expect((await page.goto("/en/projects/nope"))?.status()).toBe(404);
  });

  test("moves a path of another locale to this locale's route", async ({
    page,
  }) => {
    await page.goto("/en/projetos/elevasign");

    await expect(page).toHaveURL(/\/en\/projects\/elevasign$/);
    await expect(page.getByRole("dialog", { name: "ElevaSign" })).toBeVisible();
  });

  test("opens from the footer", async ({ page, isMobile }) => {
    test.skip(isMobile, "The footer leaves the projects out on phones.");
    await page.goto("/en");

    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "ElevaSign" })
      .click();

    await expect(page.getByRole("dialog", { name: "ElevaSign" })).toBeVisible();
    await expect(page).toHaveURL(/\/en\/projects\/elevasign$/);
  });
});

test.describe("project gallery", () => {
  test("steps through captures and enlarges the current one", async ({
    page,
  }) => {
    await page.goto("/en/projects/elevasign");
    const sheet = page.getByRole("dialog", { name: "ElevaSign" });
    const thumbs = sheet.getByRole("list", { name: "Thumbnails" });
    await expect(
      thumbs.getByRole("button", { name: "Show capture 1" }),
    ).toHaveAttribute("aria-current", "true");

    await thumbs.getByRole("button", { name: "Show capture 2" }).click();
    await expect(
      thumbs.getByRole("button", { name: "Show capture 2" }),
    ).toHaveAttribute("aria-current", "true");

    await sheet.getByRole("button", { name: "Enlarge" }).click();
    const lightbox = page.locator(".project-lightbox");
    await expect(lightbox).toBeVisible();
    await expect(lightbox.getByText("02 / 04")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(lightbox).toHaveCount(0);
    await expect(sheet).toBeVisible();
  });
});

test("the sitemap lists every project route in every locale", async ({
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();

  for (const path of [
    "/en/projects/elevasign",
    "/pt-BR/projetos/elevasign",
    "/es/proyectos/elevasign",
  ])
    expect(xml).toContain(`<loc>${site}${path}</loc>`);
});
