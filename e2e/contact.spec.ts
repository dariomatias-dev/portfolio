import { expect, test } from "./fixtures";

test.describe("contact", () => {
  test("offers the email and the profiles", async ({ page }) => {
    await page.goto("/pt-BR#contact");
    const section = page.locator("section#contact");

    await expect(
      section.getByRole("link", { name: /Enviar e-mail para/ }),
    ).toHaveAttribute("href", /^mailto:.+\?subject=/);
    await expect(
      section.getByRole("list", { name: "Perfis" }).getByRole("link"),
    ).toHaveCount(4);
  });

  test("copies the email", async ({ page, context, isMobile }) => {
    test.skip(isMobile, "Clipboard permissions are granted on desktop only.");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/en#contact");
    const section = page.locator("section#contact");

    await section.getByRole("button", { name: /Copy email/ }).click();

    await expect(section.getByText("Copied", { exact: true })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(
      /@/,
    );
  });

  test("has no accessibility violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/en#contact");
    await page
      .locator("section#contact")
      .getByRole("list", { name: "Profiles" })
      .scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);

    const results = await makeAxeBuilder().include("section#contact").analyze();

    expect(results.violations).toEqual([]);
  });
});
