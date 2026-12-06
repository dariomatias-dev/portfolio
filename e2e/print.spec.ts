import { expect, test } from "./fixtures";

test.describe("print", () => {
  test("prints the content in its final state on paper colors", async ({
    page,
  }) => {
    await page.goto("/en");
    await page.emulateMedia({ media: "print" });

    await expect(page.locator("header").first()).toBeHidden();
    await expect(page.locator("[data-print-hide]").first()).toBeHidden();
    expect(
      await page.evaluate(() =>
        getComputedStyle(document.documentElement)
          .getPropertyValue("--bg")
          .trim(),
      ),
    ).toBe("#fff");

    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("main h2, main h3, main p")]
        .filter((el) => el.offsetParent && el.textContent?.trim())
        .filter((el) => {
          let node: HTMLElement | null = el;
          while (node) {
            const cs = getComputedStyle(node);
            if (cs.opacity === "0" || cs.visibility === "hidden") return true;
            node = node.parentElement;
          }
          return false;
        })
        .map((el) => el.textContent!.slice(0, 40)),
    );
    expect(hidden).toEqual([]);
  });

  test("lays the cycle out as cards instead of the pinned rail", async ({
    page,
  }) => {
    await page.goto("/en");
    await page.emulateMedia({ media: "print" });

    await expect(page.locator("#cycle ol li").first()).toBeVisible();
    await expect(page.locator("#cycle [data-print-hide]")).toBeHidden();
  });

  test("leaves the quote controls out of print", async ({ page }) => {
    await page.goto("/en");
    await page.emulateMedia({ media: "print" });

    await expect(
      page.getByRole("button", { name: /next quote/i }),
    ).toBeHidden();
  });

  test("fits on a reasonable number of pages", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "PDF output is Chromium only");
    await page.goto("/en");

    const pdf = await page.pdf({ format: "A4" });
    const pages = pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? [];

    expect(pages.length).toBeGreaterThan(5);
    expect(pages.length).toBeLessThanOrEqual(24);
  });
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("shows everything at once, without smooth scrolling", async ({
    page,
  }) => {
    await page.goto("/en");

    await expect(page.locator("html")).not.toHaveClass(/lenis/);
    await expect(page.locator("[data-cursor-ring]")).toHaveCount(0);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("main h2, main h3, main p")]
        .filter((el) => el.offsetParent && el.textContent?.trim())
        .filter((el) => getComputedStyle(el).opacity === "0")
        .map((el) => el.textContent!.slice(0, 40)),
    );
    expect(hidden).toEqual([]);
  });

  test("shows the final numbers without counting", async ({ page }) => {
    await page.goto("/en");
    const shown = page.locator("#about [data-nojs=hide]").first();

    await expect(async () => {
      await shown.scrollIntoViewIfNeeded();
      await expect(shown).not.toHaveText("00", { timeout: 1000 });
    }).toPass();
  });
});
