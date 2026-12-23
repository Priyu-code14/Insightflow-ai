import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// These need a dedicated TEST account (with a workspace) in your Supabase project.
// Set E2E_EMAIL and E2E_PASSWORD in your terminal. Never use a real account.
const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;
test.skip(!email || !password, "Set E2E_EMAIL and E2E_PASSWORD to run signed-in tests");

async function login(page: Page) {
  await page.goto("/login");
  await page.getByLabel("Email").fill(email!);
  await page.getByLabel("Password").fill(password!);
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  // Wait for the page itself, so later clicks cannot clash with the login redirect.
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
}

// While a page streams in, a hidden copy of its text can briefly exist outside the main area.
// Searching only inside #content avoids matching that copy.
const content = (page: Page) => page.locator("#content");

test.beforeEach(async ({ page }) => login(page));

test("dashboard shows the four headline figures", async ({ page }) => {
  for (const label of ["Total users", "Growth rate", "Active projects"]) await expect(content(page).getByText(label, { exact: true })).toBeVisible();
  await expect(content(page).getByText(/^Revenue \(30 days\)$/)).toBeVisible();
});

test("date range filter changes the dashboard", async ({ page }) => {
  await Promise.all([page.waitForURL(/days=90/), page.getByRole("link", { name: "90 days" }).click()]);
  await expect(content(page).getByText("Revenue (90 days)")).toBeVisible();
});

test("users page searches and shows an empty state", async ({ page }) => {
  await page.goto("/dashboard/users");
  await page.getByLabel("Search by name").fill("zzzz-no-such-person");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByText("No members match.")).toBeVisible();
});

test("settings rejects a too-short name", async ({ page }) => {
  await page.goto("/dashboard/settings");
  await page.getByLabel("Full name").fill("a");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Enter at least 2 characters")).toBeVisible();
});

test("assistant answers a question (real AI or labelled demo)", async ({ page }) => {
  await page.goto("/dashboard/assistant");
  await page.getByLabel("Your question").fill("Summarise the last 30 days");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Summarise the last 30 days").first()).toBeVisible();
  await expect(page.locator("p.bg-background").first()).toBeVisible({ timeout: 60_000 });
  await page.getByRole("button", { name: "Clear conversation" }).click();
  await expect(page.getByText("No messages yet.")).toBeVisible();
});

test("report generation adds a report that can be downloaded", async ({ page }) => {
  await page.goto("/dashboard/reports");
  const before = await page.getByRole("link", { name: "Download CSV" }).count();
  await page.getByRole("button", { name: "Generate report" }).click();
  await expect(page.getByRole("link", { name: "Download CSV" })).toHaveCount(before + 1, { timeout: 60_000 });
});

test("mobile navigation opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "Reports" }).click();
  await expect(page).toHaveURL(/\/dashboard\/reports$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("log out returns to login and locks the dashboard", async ({ page }) => {
  await page.getByRole("button", { name: "Log out" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login$/);
});

test("signup creates an account", async ({ page, context }) => {
  test.skip(!process.env.E2E_ALLOW_SIGNUP, "Set E2E_ALLOW_SIGNUP=1 (creates a real test user each run)");
  await context.clearCookies();
  await page.goto("/signup");
  await page.getByLabel("Full name").fill("E2E User");
  await page.getByLabel("Email").fill(`e2e+${Date.now()}@example.com`);
  await page.getByLabel("Password").fill("a-long-test-password");
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page).toHaveURL(/\/dashboard$/, { timeout: 20_000 });
});

test("dashboard has no serious accessibility violations", async ({ page }) => {
  await expect(content(page).getByText("Revenue (30 days)")).toBeVisible();
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
});
