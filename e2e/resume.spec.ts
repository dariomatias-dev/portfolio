import { expect, test } from "./fixtures";

test.describe("resume", () => {
  for (const [locale, file] of [
    ["en", "Dario-Matias-Resume.pdf"],
    ["pt-BR", "Dario-Matias-Curriculo.pdf"],
    ["es", "Dario-Matias-Curriculum.pdf"],
  ] as const) {
    test(`serves the PDF in ${locale}`, async ({ request }) => {
      const response = await request.get(`/${locale}/resume.pdf`);

      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toBe("application/pdf");
      expect(response.headers()["content-disposition"]).toContain(file);
      expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
    });
  }

  test("is linked from the page in the reader's language", async ({ page }) => {
    await page.goto("/pt-BR");

    const links = page.getByRole("link", { name: /^Currículo/ });
    await expect(links.first()).toHaveAttribute("href", "/pt-BR/resume.pdf");
    expect(await links.count()).toBeGreaterThanOrEqual(2);
  });

  test("is listed in the sitemap", async ({ request }) => {
    const body = await (await request.get("/sitemap.xml")).text();

    expect(body).toContain("/es/resume.pdf");
  });

  test("answers 404 for an unknown language", async ({ request }) => {
    const response = await request.get("/fr/resume.pdf");

    expect(response.status()).toBe(404);
  });
});
