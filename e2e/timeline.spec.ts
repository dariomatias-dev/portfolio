import { expect, test } from "./fixtures";

test.describe("journey", () => {
  test("tells the experience, education and milestones", async ({ page }) => {
    await page.goto("/pt-BR#journey");
    const section = page.locator("section#journey");

    await expect(
      section.getByRole("heading", {
        level: 3,
        name: "Desenvolvedor Full Stack",
      }),
    ).toBeVisible();
    await expect(section.getByRole("list", { name: "Vínculos" })).toBeVisible();
    await expect(section.getByRole("heading", { level: 4 })).toHaveCount(5);
  });

  test("rolls the sticky year as the milestones are read", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "The sticky year only shows on wide screens.");
    await page.goto("/en#journey");
    const items = page.locator("section#journey li[data-state]");
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    await expect(page.locator("section#journey")).toBeInViewport();
    await page.mouse.move(300, 300);

    await expect(async () => {
      await page.mouse.wheel(0, 300);
      await expect(items.last()).toHaveAttribute("data-state", "active", {
        timeout: 500,
      });
    }).toPass({ timeout: 15_000 });
    await expect(items.last()).toHaveAttribute("data-state", "active");
    await expect(items.first()).toHaveAttribute("data-state", "done");
  });

  test("has no accessibility violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/en#journey");
    const section = page.locator("section#journey");
    await section.locator("li[data-state]").last().scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);

    const results = await makeAxeBuilder().include("section#journey").analyze();

    expect(results.violations).toEqual([]);
  });
});

test.describe("quotes", () => {
  test("steps through the principles and pauses", async ({ page }) => {
    await page.goto("/en#cycle");
    const region = page.getByRole("region", { name: "Principles" });
    await region.scrollIntoViewIfNeeded();
    const quote = region.locator("blockquote .sr-only");
    const first = await quote.textContent();

    await region.getByRole("button", { name: "Pause quotes" }).click();
    await region.getByRole("button", { name: "Next quote" }).click();
    await expect(quote).not.toHaveText(first!);
    await region.getByRole("button", { name: "Previous quote" }).click();
    await expect(quote).toHaveText(first!);
    await expect(
      region.getByRole("button", { name: "Resume quotes" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("has no accessibility violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/en#cycle");
    const region = page.getByRole("region", { name: "Principles" });
    await region.scrollIntoViewIfNeeded();
    await region.getByRole("button", { name: "Pause quotes" }).click();
    await page.waitForTimeout(1200);

    const results = await makeAxeBuilder()
      .include("section[aria-roledescription]")
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
