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

test.describe("Seller Page E2E workflows", () => {
  test("redirects from Landing 'View All Seller' link to /sellers", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const viewAllLink = page.getByRole("link", { name: "View All Seller" });
    await expect(viewAllLink).toHaveAttribute("href", "/sellers");
    await viewAllLink.click();

    await expect(page).toHaveURL(/\/sellers$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Discover Sellers" })
    ).toBeVisible();
    await expect(
      page.locator("#discover-sellers-directory article")
    ).toHaveCount(12);

    // Breadcrumb navigates cleanly back to Home
    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb).toBeVisible();
    await breadcrumb.getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("renders Figma 81:6799 12-card grid, toggles follow state, and filters cleanly", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/sellers", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "Discover Sellers" })
    ).toBeVisible();
    await expect(
      page.getByText(
        "Meet the independent sellers bringing unique styles to Labiso."
      )
    ).toBeVisible();

    const cards = page.locator("main article");
    await expect(cards).toHaveCount(12);

    // Follow / Following toggle on first seller card + pointer cursor verification
    const firstFollowButton = cards.first().getByRole("button");
    const firstSellerLink = cards.first().getByRole("link").first();
    expect(
      await firstFollowButton.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    expect(
      await firstSellerLink.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    await expect(firstFollowButton).toHaveAttribute("aria-pressed", "false");
    await expect(firstFollowButton).toContainText("Follow");

    await firstFollowButton.click();
    await expect(firstFollowButton).toHaveAttribute("aria-pressed", "true");
    await expect(firstFollowButton).toContainText("Following");

    await firstFollowButton.click();
    await expect(firstFollowButton).toHaveAttribute("aria-pressed", "false");

    // Category filter + Clear filters reset
    await page.getByRole("button", { name: "Abayas" }).click();
    await expect(page.getByText("Showing sellers for")).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await expect(cards).toHaveCount(12);

    // Search empty state + reset
    await page
      .getByPlaceholder("What are you looking for?")
      .fill("no-matching-seller-xyz");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(
      page.getByText("No sellers match your current search or category filter.")
    ).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await expect(cards).toHaveCount(12);

    expect(pageErrors).toEqual([]);
  });

  test("opens and closes the mobile navigation drawer via Escape on small screens", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/sellers", { waitUntil: "networkidle" });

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

test.describe("Seller Page responsive layout across all 7 breakpoints", () => {
  for (const breakpoint of BREAKPOINTS) {
    test(`${breakpoint.name} (${breakpoint.width}x${breakpoint.height}) has zero horizontal overflow and valid images`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: breakpoint.width,
        height: breakpoint.height,
      });
      await page.goto("/sellers", { waitUntil: "networkidle" });

      const metrics = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const broken = imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));

        const gridCards = Array.from(document.querySelectorAll("main article"));
        const overflowingCards = gridCards.filter(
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
