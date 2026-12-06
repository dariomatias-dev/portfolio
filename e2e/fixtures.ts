import AxeBuilder from "@axe-core/playwright";
import { test as base } from "@playwright/test";

type Fixtures = {
  makeAxeBuilder: () => AxeBuilder;
};

/** Same key as `INTRO_SEEN_KEY` in the intro component. */
export const INTRO_SEEN_KEY = "intro-seen";

export const test = base.extend<Fixtures>({
  page: async ({ page }, use) => {
    await page.addInitScript((key) => {
      sessionStorage.setItem(key, "1");
    }, INTRO_SEEN_KEY);
    await use(page);
  },
  makeAxeBuilder: async ({ page }, use) => {
    await use(() =>
      new AxeBuilder({ page }).withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
      ]),
    );
  },
});

export { expect } from "@playwright/test";
