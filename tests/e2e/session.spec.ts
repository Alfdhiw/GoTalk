import { test, expect } from "@playwright/test";
test("browser checks local server", async ({ page }) => {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));
  await page.goto("/");
  await page.getByRole("button", { name: "Periksa koneksi" }).click();
  await expect(
    page.getByText("Server terhubung · Simulasi siap"),
  ).toBeVisible();
  expect(
    urls.every(
      (url) =>
        new URL(url).hostname === "127.0.0.1" &&
        !new URL(url).search.includes("EC_BROWSER_CANARY"),
    ),
  ).toBe(true);
  const stores = await page.evaluate(() => [
    localStorage.length,
    sessionStorage.length,
  ]);
  expect(stores).toEqual([0, 0]);
  expect(await page.content()).not.toContain("EC_BROWSER_CANARY");
});
