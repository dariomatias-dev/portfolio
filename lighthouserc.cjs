/* eslint-disable @typescript-eslint/no-require-imports -- Lighthouse CI loads its config with require() */
const { chromium } = require("@playwright/test");

/** Lighthouse budget for the production build, run with the Playwright Chromium. */
module.exports = {
  ci: {
    collect: {
      startServerCommand: "pnpm start --port 3100",
      startServerReadyPattern: "Ready",
      url: [
        "http://localhost:3100/en",
        "http://localhost:3100/pt-BR/projetos/sql-studio",
      ],
      numberOfRuns: 3,
      settings: {
        chromeFlags: "--no-sandbox --headless=new",
      },
      chromePath: chromium.executablePath(),
    },
    assert: {
      aggregationMethod: "median-run",
      assertions: {
        "categories:performance": [
          "error",
          {
            minScore: 0.8,
          },
        ],
        "categories:accessibility": [
          "error",
          {
            minScore: 1,
          },
        ],
        "categories:best-practices": [
          "error",
          {
            minScore: 0.95,
          },
        ],
        "categories:seo": [
          "error",
          {
            minScore: 0.9,
          },
        ],
        "largest-contentful-paint": [
          "error",
          {
            maxNumericValue: 2500,
          },
        ],
        "cumulative-layout-shift": [
          "error",
          {
            maxNumericValue: 0.1,
          },
        ],
        "total-blocking-time": [
          "warn",
          {
            maxNumericValue: 300,
          },
        ],
        "resource-summary:script:size": [
          "error",
          {
            maxNumericValue: 360000,
          },
        ],
        "resource-summary:total:size": [
          "error",
          {
            maxNumericValue: 650000,
          },
        ],
        "errors-in-console": [
          "error",
          {
            minScore: 1,
          },
        ],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci",
    },
  },
};
