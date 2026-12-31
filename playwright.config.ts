import { defineConfig } from "@playwright/test";
const isolated = {
  GOTALK_ENV: "test",
  GOTALK_SERVER_PORT: "3000",
  GOTALK_WEB_PORT: "5173",
  GOTALK_PROVIDER_MODE: "mock",
  GOTALK_LOG_LEVEL: "silent",
  OPENAI_API_KEY: ["EC", "BROWSER", "CANARY"].join("_"),
};
export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:5173",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: [
    {
      env: isolated,
      command: "pnpm dev:server",
      url: "http://127.0.0.1:3000/api/health",
    },
    { env: isolated, command: "pnpm dev:web", url: "http://127.0.0.1:5173" },
  ],
});
