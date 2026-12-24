import { test, expect } from "@playwright/test";
test("browser checks local server", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Periksa koneksi" }).click();
  await expect(
    page.getByText("Server terhubung · Simulasi siap"),
  ).toBeVisible();
});
