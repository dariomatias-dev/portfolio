import { expect, test } from "./fixtures";

test.describe("stack", () => {
  test("explores a technology and jumps to a project that uses it", async ({
    page,
  }) => {
    await page.goto("/en#stack");
    const section = page.locator("section#stack");
    const detail = section.locator("#tech-detail");

    await section
      .getByRole("searchbox", { name: "Search technology" })
      .fill("go");
    await section.getByRole("button", { name: "Go", exact: true }).click();

    await expect(
      detail.getByRole("heading", { level: 3, name: "Go" }),
    ).toBeVisible();
    await detail.getByRole("button", { name: "Go Auth" }).click();
    await expect(page.getByRole("dialog", { name: "Go Auth" })).toBeVisible();
    await expect(page).toHaveURL(/\/en\/projects\/go-auth$/);
  });

  test("brings the details into view on phones", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Desktop shows the details beside the grid.");
    await page.goto("/en#stack");
    const section = page.locator("section#stack");
    const detail = section.locator("#tech-detail");
    await expect(detail).not.toBeInViewport();

    await section.getByRole("button", { name: "React", exact: true }).click();

    await expect(detail).toBeInViewport();
    await expect(
      detail.getByRole("heading", { level: 3, name: "React" }),
    ).toBeVisible();
  });

  test("focuses the search with the / shortcut", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones have no keyboard shortcut.");
    await page.goto("/pt-BR#stack");
    await page.locator("section#stack h2").scrollIntoViewIfNeeded();

    const searchbox = page.getByRole("searchbox", {
      name: "Buscar tecnologia",
    });

    await expect(async () => {
      await page.keyboard.press("/");
      await expect(searchbox).toBeFocused({ timeout: 250 });
    }).toPass();
    await expect(searchbox).toHaveValue("");
  });

  test("filters by layer", async ({ page }) => {
    await page.goto("/es#stack");
    const section = page.locator("section#stack");

    await section
      .getByRole("group", { name: "Filtrar por capa" })
      .getByRole("button", { name: "Datos" })
      .click();

    await expect(section.locator("#tech-grid > li")).toHaveCount(7);
  });

  test("has no accessibility violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/en#stack");
    await page.locator("section#stack h2").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);

    const results = await makeAxeBuilder().include("section#stack").analyze();

    expect(results.violations).toEqual([]);
  });
});
