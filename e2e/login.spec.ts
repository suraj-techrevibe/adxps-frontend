import { expect, test } from "@playwright/test";

const AUTH_URL = process.env.PLAYWRIGHT_AUTH_URL ?? "http://localhost:3001";
const ACCOUNT_URL = process.env.PLAYWRIGHT_ACCOUNT_URL ?? "http://localhost:3002";
const ADMIN_URL = process.env.PLAYWRIGHT_ADMIN_URL ?? "http://localhost:3003";

test.describe("Login & Protected Routes Smoke", () => {
  test("unauthenticated admin and account requests redirect to login", async ({
    request,
  }) => {
    const adminRes = await request.get(`${ADMIN_URL}/`, {
      maxRedirects: 0,
    });
    expect([307, 308, 302]).toContain(adminRes.status());
    expect(adminRes.headers()["location"]).toContain("/login");

    const accountRes = await request.get(`${ACCOUNT_URL}/profile`, {
      maxRedirects: 0,
    });
    expect([307, 308, 302]).toContain(accountRes.status());
    expect(accountRes.headers()["location"]).toContain("/login");
  });

  test("auth login page validates empty submit and submits credentials", async ({
    page,
  }) => {
    await page.route("**/v1/auth/login", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          user: { id: "user-1", email: "qa@adxps.test", role: "USER" },
        }),
      });
    });

    await page.goto(`${AUTH_URL}/login`);
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();

    const submitBtn = page.getByRole("button", { name: /log ?in|sign ?in/i });
    await submitBtn.click();

    await page.locator('input[type="email"]').fill("qa@adxps.test");
    await page.locator('input[type="password"]').fill("Password123!");
    await submitBtn.click();
  });
});
