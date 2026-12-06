import { expect, test } from "./fixtures";

test.describe("open source", () => {
  test("lists the packages and reference projects", async ({ page }) => {
    await page.goto("/es#open-source");
    const section = page.locator("section#open-source");

    await expect(
      section.getByRole("heading", { level: 2, name: "Código abierto" }),
    ).toBeVisible();
    await expect(section.getByRole("heading", { level: 3 })).toHaveCount(4);
    await expect(section.getByRole("listitem")).toHaveCount(6);
    await expect(
      section.getByRole("link", { name: /Ver el publisher en pub.dev/ }),
    ).toHaveAttribute("href", /pub\.dev\/publishers\//);
  });

  test("has no accessibility violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/en#open-source");
    const section = page.locator("section#open-source");
    await section.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
    await section.getByRole("listitem").last().scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);

    const results = await makeAxeBuilder()
      .include("section#open-source")
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
