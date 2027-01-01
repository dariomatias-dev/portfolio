import { expect, test } from "./fixtures";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

test.describe("details", () => {
  test("greets developers in the console", async ({ page }) => {
    const logs: string[] = [];
    page.on("console", (m) => logs.push(m.text()));
    await page.goto("/en");

    await expect
      .poll(() => logs.join("\n"))
      .toContain("If you opened the console");
  });

  test("turns on the blueprint mode with the Konami code", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Phones have no arrow keys.");
    await page.goto("/pt-BR");
    const status = page.getByRole("status").filter({ hasText: "planta baixa" });

    await expect(async () => {
      for (const key of KONAMI) await page.keyboard.press(key);
      await expect(status).toContainText("ativado", { timeout: 500 });
    }).toPass();
    await expect(page.locator("[data-blueprint]")).toBeAttached();
    await expect(page.getByText("com curiosidade")).toBeVisible();
  });

  test("follows the pointer with a ring on desktop", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "The ring is for fine pointers only.");
    await page.goto("/en");
    await page.mouse.move(400, 400);
    await page.mouse.move(420, 420);

    await expect(page.locator("[data-cursor-ring]")).toBeAttached();
  });

  test("says goodbye in the tab while away", async ({ page }) => {
    await page.goto("/es");
    const title = await page.title();

    const setHidden = (hidden: boolean) =>
      page.evaluate((value) => {
        Object.defineProperty(document, "hidden", {
          configurable: true,
          get: () => value,
        });
        document.dispatchEvent(new Event("visibilitychange"));
      }, hidden);

    await expect(async () => {
      await setHidden(false);
      await setHidden(true);
      await expect(page).toHaveTitle("Hasta pronto · Dário Matias", {
        timeout: 2500,
      });
    }).toPass();

    await setHidden(false);
    await expect(page).toHaveTitle(title);
  });
});
