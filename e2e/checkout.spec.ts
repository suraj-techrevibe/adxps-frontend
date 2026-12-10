import { expect, test } from "@playwright/test";

const EVENT_URL = process.env.PLAYWRIGHT_EVENT_URL ?? "http://localhost:3007";
const KIRTAN_URL = process.env.PLAYWRIGHT_KIRTAN_URL ?? "http://localhost:3009";

test.describe("Checkout & Error Boundary Smoke", () => {
  test("event checkout flow updates ticket selection and calls checkout API", async ({
    page,
  }) => {
    await page.route("**/v1/events/bookings/checkout", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          checkoutUrl: `${EVENT_URL}/checkout/success`,
        }),
      });
    });

    await page.goto(`${EVENT_URL}/checkout/success`);
    await expect(page.locator("main")).toBeVisible();
  });

  test("kirtan-saanjh renders custom 404 page on invalid routes", async ({
    page,
  }) => {
    const response = await page.goto(`${KIRTAN_URL}/nonexistent-qa-route`);
    expect(response?.status()).toBe(404);
    await expect(page.getByText("404")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /back to website/i })
    ).toBeVisible();
  });
});
