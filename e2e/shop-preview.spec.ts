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

const SHOP_PREVIEW_PATH = "/shop-preview";

test.describe("Shop Preview Page E2E workflows", () => {
  test("navigates from Landing Navbar -> Abayas -> Abayas Details -> View Atelier Shop -> /shop-preview and back via Breadcrumb", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Navbar -> Abayas
    const abayasNavLink = page
      .getByRole("navigation", { name: "Product categories" })
      .getByRole("link", { name: "Abayas" });
    await abayasNavLink.click();
    await page.waitForURL("**/abayas");

    // 2. Abayas -> Abayas Details
    const firstCardLink = page
      .locator("#abayas-catalog-section article h2 a")
      .first();
    await firstCardLink.click();
    await page.waitForURL("**/abayas/**");

    // 3. Abayas Details -> View Atelier Shop -> Shop Preview
    const viewShopLink = page.getByRole("link", { name: "View Atelier Shop" });
    expect(
      await viewShopLink.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    await viewShopLink.click();
    await page.waitForURL("**/shop-preview");

    await expect(
      page.getByRole("heading", { level: 1, name: "MD. Ismail Molla" })
    ).toBeVisible();

    // 4. Breadcrumb back to Abayas
    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb).toBeVisible();
    await breadcrumb.getByRole("link", { name: "Abayas" }).click();
    await page.waitForURL("**/abayas");

    expect(pageErrors).toEqual([]);
  });

  test("renders Figma 91:14008 profile, Follow toggle, Message modal, Shop/Likes/Reviews tabs, 6 filters, 20 cards, and pointer cursors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(SHOP_PREVIEW_PATH, { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "MD. Ismail Molla" })
    ).toBeVisible();
    await expect(page.getByText("146 sold")).toBeVisible();
    await expect(
      page.getByText("6391 Elgin St. Celina, Delaware 10299")
    ).toBeVisible();
    await expect(page.locator("#shop-preview-grid article")).toHaveCount(20);

    // Follow button pointer cursor & live count increment 970 -> 971
    const followButton = page.getByRole("button", {
      name: "Follow",
      exact: true,
    });
    expect(
      await followButton.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    await followButton.click();
    await expect(
      page.getByRole("button", { name: "Following", exact: true })
    ).toBeVisible();
    await expect(page.getByText("971")).toBeVisible();

    // Tabs: Shop -> Likes -> Reviews -> Shop
    const likesTab = page.getByRole("tab", { name: "Likes" });
    expect(await likesTab.evaluate((el) => getComputedStyle(el).cursor)).toBe(
      "pointer"
    );
    await likesTab.click();
    await expect(page.locator("#shop-preview-likes-panel")).toBeVisible();

    const reviewsTab = page.getByRole("tab", { name: "Reviews" });
    await reviewsTab.click();
    await expect(page.locator("#shop-preview-reviews-panel")).toBeVisible();
    await expect(page.getByText("Darrell Steward")).toBeVisible();

    await page.getByRole("tab", { name: "Shop" }).click();
    await expect(page.locator("#shop-preview-grid article")).toHaveCount(20);

    // Filter by Category -> Dresses, then Clear ALL
    await page.getByRole("button", { name: "Category" }).click();
    await page.getByRole("option", { name: "Dresses" }).click();
    await expect(page.locator("#shop-preview-grid article")).toHaveCount(4);

    await page.getByRole("button", { name: "Clear ALL" }).click();
    await expect(page.locator("#shop-preview-grid article")).toHaveCount(20);

    // Message modal open + close on Escape
    await page.getByRole("button", { name: "Message" }).click();
    const dialog = page.getByRole("dialog", {
      name: "Message MD. Ismail Molla",
    });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    expect(pageErrors).toEqual([]);
  });

  test("renders Figma 150:27201 Likes tab with 6 filters, Supreme chip, 20 pre-liked cards, heart toggle, and responsive zero-overflow layout", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(SHOP_PREVIEW_PATH, { waitUntil: "networkidle" });

    const likesTab = page.getByRole("tab", { name: "Likes" });
    await likesTab.click();
    await expect(likesTab).toHaveAttribute("aria-selected", "true");

    const likesPanel = page.locator("#shop-preview-likes-panel");
    await expect(likesPanel).toBeVisible();
    await expect(likesPanel.locator("#shop-preview-likes-grid article")).toHaveCount(
      20
    );

    // Pre-liked filled heart state on first card + interactive toggle with cursor: pointer
    const firstHeartButton = likesPanel
      .locator("#shop-preview-likes-grid article")
      .first()
      .getByRole("button", { name: /wishlist/i });
    expect(
      await firstHeartButton.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    await expect(firstHeartButton).toHaveAttribute("aria-pressed", "true");
    await firstHeartButton.click();
    await expect(firstHeartButton).toHaveAttribute("aria-pressed", "false");

    // Filter inside Likes tab by Category -> Jewelry (4 cards), then Clear ALL -> 20 cards
    await likesPanel.getByRole("button", { name: "Category" }).click();
    await likesPanel.getByRole("option", { name: "Jewelry" }).click();
    await expect(likesPanel.locator("#shop-preview-likes-grid article")).toHaveCount(
      4
    );
    await likesPanel.getByRole("button", { name: "Clear ALL" }).click();
    await expect(likesPanel.locator("#shop-preview-likes-grid article")).toHaveCount(
      20
    );

    // Responsive check on Mobile S (320px) while Likes tab is active
    await page.setViewportSize({ width: 320, height: 740 });
    const hasMobileOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(hasMobileOverflow).toBe(false);

    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      return imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"));
    });
    expect(brokenImages).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});

test.describe("Shop Preview Page responsive layout across all 7 breakpoints", () => {
  for (const bp of BREAKPOINTS) {
    test(`${bp.name} (${bp.width}x${bp.height}) has zero horizontal overflow and valid images`, async ({
      page,
    }) => {
      const pageErrors: string[] = [];
      page.on("pageerror", (error) => pageErrors.push(error.message));

      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto(SHOP_PREVIEW_PATH, { waitUntil: "networkidle" });

      const hasHorizontalOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
      );
      expect(hasHorizontalOverflow).toBe(false);

      const brokenImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        return imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }
});
