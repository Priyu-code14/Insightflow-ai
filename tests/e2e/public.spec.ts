import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("public pages", () => {
  test("landing page shows the product and calls to action", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Understand your business");
    await expect(page.getByRole("link", { name: "Create account" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Pricing" })).toBeVisible();
  });

  test("create account link opens the signup form", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Create account" }).click();
    await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
  });
});

test.describe("protected routes", () => {
  for (const path of ["/dashboard", "/dashboard/users", "/dashboard/reports", "/dashboard/settings"]) {
    test(`${path} redirects a visitor to login`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(/\/login$/);
    });
  }

  test("the API refuses a visitor", async ({ request }) => {
    for (const path of ["/api/metrics", "/api/ai/chat"]) {
      expect((await request.get(path)).status()).toBe(401);
    }
    expect((await request.post("/api/reports")).status()).toBe(401);
  });
});

test.describe("form validation", () => {
  test("signup rejects a short password with a clear message", async ({ page }) => {
    await page.goto("/signup");
    await page.getByLabel("Full name").fill("Test User");
    await page.getByLabel("Email").fill("someone@example.com");
    await page.getByLabel("Password").fill("short");
    await page.getByRole("button", { name: "Sign up" }).click();
    await expect(page.getByRole("status")).toContainText("at least 8 characters");
  });

  test("login does not submit empty fields", async ({ page }) => {
    await page.goto("/login");
    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByLabel("Email")).toHaveJSProperty("validity.valueMissing", true);
  });
});

test("public pages have no serious accessibility violations", async ({ page }) => {
  for (const path of ["/", "/login", "/signup", "/forgot-password"]) {
    await page.goto(path);
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    const serious = result.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${path}: ${v.id}`)).toEqual([]);
  }
});
