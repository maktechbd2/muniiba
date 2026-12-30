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

const FEATURED_DETAIL_PATH = "/abayas/abaya-traditional-fashion-outfit-a-1";

test.describe("Abayas Details Page E2E workflows", () => {
  test("navigates from Landing Navbar -> Abayas -> Abayas Details and back via Breadcrumb", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Navbar -> Abayas
    const categoryNav = page.getByRole("navigation", {
      name: "Product categories",
    });
    await categoryNav.getByRole("link", { name: "Abayas" }).click();
    await expect(page).toHaveURL(/\/abayas$/);

    // Abayas -> Abayas Details
    const firstAbayaLink = page
      .locator("#abayas-catalog-section article h2 a")
      .first();
    await firstAbayaLink.click();
    await expect(page).toHaveURL(/\/abayas\/abaya-/);

    // Breadcrumb Home > Abayas > Product Title
    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb).toBeVisible();
    await breadcrumb.getByRole("link", { name: "Abayas" }).click();
    await expect(page).toHaveURL(/\/abayas$/);
  });

  test("opens the details page from a home card and uses that card image as the main photo", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const firstDressCard = page
      .locator("article")
      .filter({ hasText: "Elegant Women's Dress" })
      .first();
    const cardImageSrc = await firstDressCard
      .locator("img")
      .first()
      .getAttribute("src");
    expect(cardImageSrc).toBeTruthy();

    await firstDressCard.locator("a").first().click();
    await expect(page).toHaveURL(/\/abayas\/abaya-elegant-womens-dress-/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Elegant Women's Dress" })
    ).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Breadcrumb" })
    ).toBeVisible();

    const mainImageSrc = await page
      .locator("#abaya-detail-hero img")
      .first()
      .getAttribute("src");
    expect(mainImageSrc).toBe(cardImageSrc);
  });

  test("renders Figma 85:8909 details, gallery, swatches, sizes, stepper, CTAs, modal, and pointer cursors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(FEATURED_DETAIL_PATH, { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "Traditional Fashion Outfit" })
    ).toBeVisible();
    await expect(page.getByText("GARMENT SPECIFICATIONS")).toBeVisible();
    await expect(page.getByText("Amina Atelier")).toBeVisible();

    // Pointer cursor on swatch + not-allowed on sold-out XXL
    const oliveSwatch = page.getByRole("button", {
      name: /Select color Rich Olive/i,
    });
    expect(
      await oliveSwatch.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    await oliveSwatch.click();
    await expect(page.getByText("Rich Olive")).toBeVisible();

    const xxlButton = page.getByRole("button", { name: /^XXL$/ });
    await expect(xxlButton).toBeDisabled();
    expect(await xxlButton.evaluate((el) => getComputedStyle(el).cursor)).toBe(
      "not-allowed"
    );

    // Quantity stepper & Add to Bag
    await page.getByRole("button", { name: "Increase quantity" }).click();
    await expect(page.getByText("02", { exact: true })).toBeVisible();

    const heroSection = page.locator("#abaya-detail-hero");
    const addToBag = heroSection.getByRole("button", { name: "Add to Bag" });
    expect(await addToBag.evaluate((el) => getComputedStyle(el).cursor)).toBe(
      "pointer"
    );
    await addToBag.click();
    await expect(page.getByRole("status")).toContainText(
      "Traditional Fashion Outfit"
    );

    // Like button toggle
    const likeButton = heroSection.getByRole("button", { name: "Like" });
    await likeButton.click();
    await expect(
      heroSection.getByRole("button", { name: "Liked" })
    ).toHaveAttribute("aria-pressed", "true");

    // Message Seller dialog
    await page.getByRole("button", { name: "Message Seller" }).click();
    const dialog = page.getByRole("dialog", { name: "Message Amina Atelier" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // Both recommendation shelves have 5 cards each
    await expect(page.locator("#more-from-this-seller article")).toHaveCount(5);
    await expect(page.locator("#you-might-also-like article")).toHaveCount(5);

    expect(pageErrors).toEqual([]);
  });

  test("opens Customer Feedback review modal when clicking 4.9 (312) row with valid WebP avatars and responsive layout", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(FEATURED_DETAIL_PATH, { waitUntil: "networkidle" });

    const ratingButton = page.getByRole("button", { name: /4\.9.*312/i });
    expect(
      await ratingButton.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");

    await ratingButton.click();

    const reviewDialog = page.getByRole("dialog", {
      name: "Customer Feedback",
    });
    await expect(reviewDialog).toBeVisible();
    await expect(reviewDialog.locator("article")).toHaveCount(13);
    await expect(reviewDialog.getByText("Darrell Steward")).toBeVisible();
    await expect(reviewDialog.getByText("Brooklyn Simmons")).toBeVisible();

    // Verify all reviewer avatar images loaded locally without broken images
    const brokenAvatars = await reviewDialog.evaluate((dialogEl) => {
      const imgs = Array.from(dialogEl.querySelectorAll("img"));
      return imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"));
    });
    expect(brokenAvatars).toEqual([]);

    // Verify zero horizontal overflow on mobile S (320px) while modal is open
    await page.setViewportSize({ width: 320, height: 740 });
    const mobileOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
    );
    expect(mobileOverflow).toBe(true);

    // Close via close button
    const closeButton = reviewDialog.getByRole("button", {
      name: "Close customer feedback",
    });
    expect(
      await closeButton.evaluate((el) => getComputedStyle(el).cursor)
    ).toBe("pointer");
    await closeButton.click();
    await expect(reviewDialog).toBeHidden();

    // Re-open and close via Escape
    await ratingButton.click();
    await expect(reviewDialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(reviewDialog).toBeHidden();

    expect(pageErrors).toEqual([]);
  });
});

test.describe("Abayas Details Page responsive layout across all 7 breakpoints", () => {
  for (const breakpoint of BREAKPOINTS) {
    test(`${breakpoint.name} (${breakpoint.width}x${breakpoint.height}) has zero horizontal overflow and valid images`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: breakpoint.width,
        height: breakpoint.height,
      });
      await page.goto(FEATURED_DETAIL_PATH, { waitUntil: "networkidle" });

      const metrics = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const broken = imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));

        return {
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          broken,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.broken).toEqual([]);
    });
  }
});
