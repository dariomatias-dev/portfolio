import { expect, INTRO_SEEN_KEY, test } from "./fixtures";

const intro = "[data-intro]";

test.describe("intro", () => {
  test("plays once per session and hands over to the hero", async ({
    browser,
  }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("/en");
    await expect(page.locator(intro)).toBeAttached();
    await expect(page.locator(intro)).toHaveAttribute("aria-hidden", "true");

    await expect(page.locator(intro)).not.toBeAttached({ timeout: 8000 });
    await expect(
      page.getByRole("heading", { level: 1, name: /^Dário Matias/ }),
    ).toBeVisible();
    expect(
      await page.evaluate((key) => sessionStorage.getItem(key), INTRO_SEEN_KEY),
    ).toBe("1");

    await page.reload();
    await expect(page.locator(intro)).not.toBeAttached();
    await context.close();
  });

  test("is skipped when motion is reduced", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();

    await page.goto("/pt-BR");

    await expect(page.locator(intro)).not.toBeAttached();
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Dário Matias, Desenvolvedor Full Cycle",
      }),
    ).toBeVisible();
    await context.close();
  });
});

test.describe("hero", () => {
  test("rolls the tagline through its words", async ({ page }) => {
    await page.goto("/es");
    const tagline = page.getByText(/^Del problema al producto,/);

    await expect(tagline).toContainText("en la web");
    await expect(tagline).toContainText("en el móvil", { timeout: 5000 });
  });

  test("points the scroll cue at the next section", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Phones scroll by touch; the cue is hidden there.");
    await page.goto("/en");

    await expect(
      page.getByRole("link", {
        name: "Scroll to explore (the About section)",
      }),
    ).toHaveAttribute("href", "#about");
  });
});
