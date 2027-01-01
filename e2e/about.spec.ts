import { expect, test } from "./fixtures";

test.describe("about", () => {
  test("is where the hero's scroll cue leads", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones scroll by touch; the cue is hidden there.");
    await page.goto("/en");

    await page.getByRole("link", { name: /Scroll to explore/ }).click();

    await expect(page).toHaveURL(/#about$/);
    const about = page.getByRole("region", { name: "About me" });
    await expect(about).toBeFocused();
    await expect(about).toBeInViewport();
  });

  test("counts up to its numbers", async ({ page }) => {
    await page.goto("/pt-BR#about");
    const stats = page
      .getByRole("region", { name: "Sobre mim" })
      .locator("dl")
      .first();

    await stats.scrollIntoViewIfNeeded();

    await expect(stats.locator("dd [aria-hidden]").first()).toHaveText("02");
  });
});

test.describe("cycle", () => {
  test("lights the phases as the pinned track scrolls by", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Phones get a swipeable carousel instead.");
    await page.goto("/en");
    const section = page.locator("section#cycle");
    const last = section.getByRole("article", { name: "Step 6: Evolve" });
    await expect(last).toHaveAttribute("data-active", "false");

    const box = (await section.boundingBox())!;
    await page.evaluate((y) => window.scrollTo(0, y), box.y + box.height - 900);

    await expect(last).toHaveAttribute("data-active", "true");
    await expect(last).toBeInViewport();
  });

  test("offers the phases as a swipeable list on phones", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Desktop pins a horizontal track instead.");
    await page.goto("/es");
    const list = page.getByRole("list", { name: "Las seis etapas del ciclo" });

    await list.scrollIntoViewIfNeeded();

    await expect(list.locator(":scope > li")).toHaveCount(6);
    await expect(
      list.getByRole("heading", { level: 3, name: "Entender" }),
    ).toBeVisible();
  });
});
