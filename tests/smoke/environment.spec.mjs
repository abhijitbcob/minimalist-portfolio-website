import { test, expect } from "@playwright/test";

test("Next.js, Tailwind, and Chromium work together", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Hey, I’m Alex Spencer and I love building beautiful websites" })).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(250, 250, 250)");
});
