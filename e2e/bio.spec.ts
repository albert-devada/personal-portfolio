import { test, expect } from "@playwright/test";

test.describe("Bio Page E2E Test", () => {
    test("should load the bio profile page and display basic bio elements", async ({
        page,
    }) => {
        await page.goto("/profile");
        await expect(page).toHaveTitle(/Albert Devada|Official|Links|Profile/i);
        const body = page.locator("body");
        await expect(body).toBeVisible();
    });
});