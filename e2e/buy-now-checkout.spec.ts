import { expect, test } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const RESPONSIVE_VIEWPORTS = [
  { name: "Desktop", width: 1920, height: 1080 },
  { name: "Laptop L", width: 1440, height: 900 },
  { name: "Laptop", width: 1024, height: 768 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Mobile L", width: 425, height: 812 },
  { name: "Mobile M", width: 375, height: 812 },
  { name: "Mobile S", width: 320, height: 740 },
] as const;

test.describe("Navbar -> Abayas -> Abayas Details -> Buy Now Checkout Flow", () => {
  test("navigates from Landing Navbar to Abayas to Abayas Details to Buy Now Checkout and places an order", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await page
      .getByRole("navigation", { name: "Product categories" })
      .getByRole("link", { name: "Abayas" })
      .click();
    await expect(page).toHaveURL(/\/abayas$/);

    await page
      .locator("#abayas-catalog-section article h2 a")
      .first()
      .click();
    await expect(page).toHaveURL(/\/abayas\/.+/);

    const buyNowLink = page.getByRole("link", { name: "Buy Now" });
    await expect(buyNowLink).toBeVisible();
    await buyNowLink.click();

    await expect(page).toHaveURL(/\/checkout$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Billing Information" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Order Summary" })
    ).toBeVisible();

    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb).toContainText("Home");
    await expect(breadcrumb).toContainText("Abayas");
    await expect(breadcrumb).toContainText("Checkout");

    const summary = page.getByRole("complementary", {
      name: "Order Summary",
    });
    await expect(summary.getByText("Minimal Gold Jewelry")).toBeVisible();
    await expect(summary.getByText("Traditional Fashion Outfit")).toBeVisible();
    await expect(summary.getByText("$320.00")).toBeVisible();
    await expect(summary.getByText("$20.00")).toBeVisible();
    await expect(summary.getByText("$357.99 USD")).toBeVisible();

    const placeOrderButton = summary.getByRole("button", {
      name: /Place order/i,
    });
    const placeOrderCursor = await placeOrderButton.evaluate(
      (node) => window.getComputedStyle(node).cursor
    );
    expect(placeOrderCursor).toBe("pointer");

    await summary.getByPlaceholder("Promo code").fill("LABISO10");
    await summary.getByRole("button", { name: "Apply" }).click();
    await expect(summary.getByText("$325.99 USD")).toBeVisible();

    const billingForm = page.locator("#checkout-billing-form");
    await billingForm.getByLabel("First name").fill("Amina");
    await billingForm.getByLabel("Last name").fill("Rahman");
    await billingForm.getByLabel("Email").fill("amina@labiso.com");
    await billingForm.getByLabel("Phone Number").fill("+1 206 555 0199");
    await billingForm.getByLabel("Region/State").selectOption("Washington");
    await billingForm.getByLabel("City").selectOption("Seattle");
    await billingForm.getByLabel("Zip Code").fill("98101");
    await billingForm.getByLabel("Address").fill("410 Pine Street, Apt 4B");

    await placeOrderButton.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog")).toContainText("Order Confirmed");
    await expect(page.getByRole("dialog")).toContainText("$325.99 USD");

    await page
      .getByRole("button", { name: /Close order confirmation/i })
      .click();
    await expect(page.getByRole("dialog")).toBeHidden();

    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("main img"))
        .filter((img) => {
          const el = img as HTMLImageElement;
          const rect = el.getBoundingClientRect();
          return (
            rect.width > 0 &&
            rect.height > 0 &&
            (!el.complete || el.naturalWidth === 0)
          );
        })
        .map((img) => (img as HTMLImageElement).src)
    );
    expect(brokenImages).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  for (const viewport of RESPONSIVE_VIEWPORTS) {
    test(`renders without horizontal overflow on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });
      await page.goto("/checkout");
      await expect(
        page.getByRole("heading", { level: 1, name: "Billing Information" })
      ).toBeVisible();

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasOverflow).toBe(false);
    });
  }
});
