import type { Page } from "@playwright/test";

import { expect, test } from "./fixtures";

const read = async (page: Page) =>
  JSON.parse(
    (await page
      .locator('script[type="application/ld+json"]')
      .textContent()) as string,
  ) as { "@graph": { "@type": string }[] };

test.describe("structured data", () => {
  test("describes the person on the home page", async ({ page }) => {
    await page.goto("/pt-BR");

    const types = (await read(page))["@graph"].map((n) => n["@type"]);
    expect(types).toEqual(["WebSite", "Person", "ProfilePage"]);
  });

  test("describes the project on its page", async ({ page }) => {
    await page.goto("/es/proyectos/sql-studio");

    const nodes = (await read(page))["@graph"];
    expect(nodes.map((n) => n["@type"])).toEqual([
      "WebSite",
      "Person",
      "CreativeWork",
      "BreadcrumbList",
    ]);
    expect(nodes[2]).toMatchObject({ name: "SQL Studio", inLanguage: "es" });
  });
});
