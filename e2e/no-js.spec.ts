import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test.describe("without JavaScript", () => {
  test("shows the page in its final state", async ({ page }) => {
    await page.goto("/en");

    await expect(page.locator("[data-intro]")).toBeHidden();
    await expect(page.locator("#hero-title")).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Products taken from draft to production.",
      }),
    ).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();

    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("main h2, main h3, main p")]
        .filter((el) => el.offsetParent && el.textContent?.trim())
        .filter((el) => {
          const cs = getComputedStyle(el);
          return cs.opacity === "0" || cs.visibility === "hidden";
        })
        .map((el) => el.textContent!.slice(0, 40)),
    );
    expect(hidden).toEqual([]);
  });

  test("scrolls to the end of the page", async ({ page }) => {
    await page.goto("/en");

    await page.mouse.wheel(0, 50_000);
    await expect(page.locator("footer")).toBeInViewport();
  });

  test("shows the counters and screenshots at their final values", async ({
    page,
  }) => {
    await page.goto("/en");

    const stat = page.locator("#about [data-nojs=show]").first();
    await expect(stat).toBeVisible();
    await expect(stat).not.toHaveText("0");
    await expect(page.locator("#about [data-nojs=hide]").first()).toBeHidden();
    for (const img of await page.locator("img[data-loaded]").all())
      await expect(img).toHaveCSS("opacity", "1");
  });
});
