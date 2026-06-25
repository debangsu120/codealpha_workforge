import { test, expect } from "@playwright/test";

test.describe("Auth flow", () => {
  test("login page renders and submits", async ({ page }) => {
    await page.goto("/login");

    await expect(page.locator("h1, h2").first()).toBeVisible();
    await expect(page.locator('input[type="email"], input[name="email"]').first()).toBeVisible();
    await expect(page.locator('input[type="password"], input[name="password"]').first()).toBeVisible();

    await page.locator('input[type="email"], input[name="email"]').first().fill("test@example.com");
    await page.locator('input[type="password"], input[name="password"]').first().fill("password123");
    await page.locator('button[type="submit"]').first().click();
  });

  test("register page renders", async ({ page }) => {
    await page.goto("/register");
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });
});
