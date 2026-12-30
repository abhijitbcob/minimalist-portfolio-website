import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/smoke",
  reporter: "list",
  outputDir: "visual-reports/smoke-results",
  use: { browserName: "chromium", baseURL: "http://127.0.0.1:3000" },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3000",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
