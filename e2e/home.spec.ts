import { expect, test } from "./fixtures";

test.describe("home page", () => {
  test("renders the main heading", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("has no detectable accessibility violations", async ({
    page,
    makeAxeBuilder,
  }) => {
    await page.goto("/");

    const results = await makeAxeBuilder().analyze();

    expect(results.violations).toEqual([]);
  });
});
