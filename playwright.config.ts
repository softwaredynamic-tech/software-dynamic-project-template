import { defineConfig } from "@playwright/test";
const baseURL = process.env.BETTER_AUTH_URL;
if (!baseURL || !process.env.SD_PORT) throw Error("Run npm run test:e2e");
export default defineConfig({
  testDir: "e2e",
  timeout: 90000,
  workers: 1,
  use: { baseURL, launchOptions: { executablePath: process.env.SD_CHROMIUM } },
  webServer: {
    command: `next dev -H 127.0.0.1 -p ${process.env.SD_PORT}`,
    url: `${baseURL}/api/health`,
    timeout: 120000,
    reuseExistingServer: false,
  },
});
