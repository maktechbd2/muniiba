import { expect, test } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const SHARED_CATEGORY_ROUTES = [
  "/",
  "/abayas",
  "/categories/dresses",
  "/categories/swimwear",
  "/cart",
  "/favourites",
  "/checkout",
  "/sellers",
  "/about",
  "/how-it-works",
  "/fees",
  "/buyer-protection",
  "/seller-guidelines",
  "/faq",
  "/contact",
  "/terms",
  "/privacy",
  "/shop-preview",
  "/abayas/abaya-traditional-fashion-outfit-a-1",
] as const;

test.describe("Shared category navigation", () => {
  for (const route of SHARED_CATEGORY_ROUTES) {
    test(`${route} keeps the compact category chips consistent`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(route, { waitUntil: "networkidle" });

      const categoryNav = page.getByRole("navigation", {
        name: "Product categories",
      });
      const scroller = categoryNav.locator(".category-nav-scroller");
      const firstChip = categoryNav.locator(".category-nav-chip").first();

      await expect(categoryNav).toBeVisible();
      await expect(firstChip).toBeVisible();
      expect(
        await firstChip.evaluate((node) => getComputedStyle(node).borderRadius)
      ).toBe("9999px");
      expect(
        await scroller.evaluate((node) => node.scrollWidth > node.clientWidth)
      ).toBe(true);
      expect(
        await firstChip.evaluate((node) => node.getBoundingClientRect().left)
      ).toBeGreaterThanOrEqual(12);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        )
      ).toBe(false);
    });
  }

  test("laptop 1024 keeps the compact category chips", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/about", { waitUntil: "networkidle" });

    const firstChip = page
      .getByRole("navigation", { name: "Product categories" })
      .locator(".category-nav-chip")
      .first();

    expect(
      await firstChip.evaluate((node) => getComputedStyle(node).borderRadius)
    ).toBe("9999px");
    expect(
      await firstChip.evaluate((node) => node.getBoundingClientRect().left)
    ).toBeGreaterThanOrEqual(12);
  });

  test("desktop category row stays a text list above the compact breakpoint", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/cart", { waitUntil: "networkidle" });

    const firstChip = page
      .getByRole("navigation", { name: "Product categories" })
      .locator(".category-nav-chip")
      .first();

    expect(
      await firstChip.evaluate((node) => getComputedStyle(node).borderRadius)
    ).toBe("6px");
    expect(
      await firstChip.evaluate((node) => getComputedStyle(node).backgroundColor)
    ).toBe("rgba(0, 0, 0, 0)");
  });

  test("a category chip from a content page opens that catalog", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/fees", { waitUntil: "networkidle" });

    await page
      .getByRole("navigation", { name: "Product categories" })
      .getByRole("link", { name: "Dresses" })
      .click();

    await expect(page).toHaveURL(/\/categories\/dresses$/);
    await expect(
      page
        .getByRole("navigation", { name: "Product categories" })
        .getByRole("link", { name: "Dresses" })
    ).toHaveAttribute("aria-current", "page");
  });
});
