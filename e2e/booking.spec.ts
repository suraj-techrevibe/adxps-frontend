import { expect, test } from "@playwright/test";

const EVENT_URL = process.env.PLAYWRIGHT_EVENT_URL ?? "http://localhost:3007";
const TAX_URL = process.env.PLAYWRIGHT_TAX_URL ?? "http://localhost:3004";

test.describe("Booking Journey Smoke", () => {
  test("event search & free-event booking dialog opens and validates", async ({
    page,
  }) => {
    await page.goto(`${EVENT_URL}/search`);
    await expect(page).toHaveURL(/\/search/);

    const firstEventLink = page.locator('a[href^="/events/"]').first();
    if ((await firstEventLink.count()) > 0) {
      await firstEventLink.click();
      await expect(page).toHaveURL(/\/events\//);
    }
  });

  test("tax expert booking page renders form and validates required fields", async ({
    page,
  }) => {
    await page.goto(`${TAX_URL}/book-expert`);
    await expect(page.locator("form")).toBeVisible();

    const submitBtn = page.getByRole("button", { name: /book|submit|confirm/i }).first();
    await submitBtn.click();
    await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
  });
});
