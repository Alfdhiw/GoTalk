import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:5173",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: [
    { command: "pnpm dev:server", url: "http://127.0.0.1:3000/api/health" },
    { command: "pnpm dev:web", url: "http://127.0.0.1:5173" },
  ],
});
