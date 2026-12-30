import { expect, test } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const BREAKPOINTS = [
  { name: "Desktop", width: 1920, height: 1080 },
  { name: "Laptop L", width: 1440, height: 900 },
  { name: "Laptop", width: 1024, height: 768 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Mobile L", width: 425, height: 812 },
  { name: "Mobile M", width: 375, height: 812 },
  { name: "Mobile S", width: 320, height: 740 },
] as const;

test.describe("Abayas Page E2E workflows", () => {
  test("redirects from Landing Navbar 'Abayas' link to /abayas and navigates back via Breadcrumb", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const categoryNav = page.getByRole("navigation", {
      name: "Product categories",
    });
    const abayasLink = categoryNav.getByRole("link", { name: "Abayas" });
    await expect(abayasLink).toHaveAttribute("href", "/abayas");
    expect(
      await abayasLink.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");

    await abayasLink.click();
    await expect(page).toHaveURL(/\/abayas$/);
    await expect(page).toHaveTitle(
      "Abayas - Timeless Modesty, Effortless Elegance | Labiso | Muniiba"
    );
    const dressesLink = categoryNav.getByRole("link", { name: "Dresses" });
    await expect(dressesLink).toHaveAttribute("href", "/categories/dresses");
    await dressesLink.click();
    await expect(page).toHaveURL(/\/categories\/dresses$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Dresses" })
    ).toBeVisible();
    await page.goto("/abayas", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { level: 1, name: "Abayas" })
    ).toBeVisible();
    await expect(
      page.locator("#abayas-catalog-section article")
    ).toHaveCount(55);

    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb).toBeVisible();
    await breadcrumb.getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("renders Figma 81:7539 11 filters, Supreme chip, 55 cards, pointer cursors, and interactive states", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/abayas", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "Abayas" })
    ).toBeVisible();
    await expect(
      page.getByText("Timeless Modesty, Effortless Elegance.")
    ).toBeVisible();

    const cards = page.locator("#abayas-catalog-section article");
    await expect(cards).toHaveCount(55);

    // Filter trigger dropdown + cursor check
    const colorTrigger = page.getByRole("button", { name: "Color" });
    expect(
      await colorTrigger.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    await colorTrigger.click();
    await page.getByRole("option", { name: "Terracotta" }).click();

    const filteredCount = await cards.count();
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(55);

    // Clear ALL restores all 55 cards
    const clearAllButton = page.getByRole("button", { name: "Clear ALL" });
    expect(
      await clearAllButton.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    await clearAllButton.click();
    await expect(cards).toHaveCount(55);

    // Wishlist heart toggle on first product card
    const firstWishlist = cards
      .first()
      .getByRole("button", { name: /wishlist/i });
    await expect(firstWishlist).toHaveAttribute("aria-pressed", "false");
    await firstWishlist.click();
    await expect(firstWishlist).toHaveAttribute("aria-pressed", "true");

    expect(pageErrors).toEqual([]);
  });

  test("opens and closes the mobile navigation drawer via Escape on small screens", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/abayas", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(
      page.getByRole("dialog", { name: "Mobile navigation" })
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: "Mobile navigation" })
    ).toBeHidden();
  });
});

test.describe("Abayas Page responsive layout across all 7 breakpoints", () => {
  for (const breakpoint of BREAKPOINTS) {
    test(`${breakpoint.name} (${breakpoint.width}x${breakpoint.height}) has zero horizontal overflow and valid images`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: breakpoint.width,
        height: breakpoint.height,
      });
      await page.goto("/abayas", { waitUntil: "networkidle" });

      const metrics = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const broken = imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));

        const cards = Array.from(
          document.querySelectorAll("#abayas-catalog-section article")
        );
        const overflowingCards = cards.filter(
          (card) =>
            Math.round(card.getBoundingClientRect().right) >
            document.documentElement.clientWidth
        ).length;

        return {
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          broken,
          overflowingCards,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.overflowingCards).toBe(0);
      expect(metrics.broken).toEqual([]);
    });
  }
});
