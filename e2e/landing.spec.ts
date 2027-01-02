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

test.describe("Landing Page E2E workflows", () => {
  test("renders all 10 sections cleanly and supports core interactive flows", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Give Modest Fashion a Second Life\./i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Suggested for You" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Recently viewed" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Shop by Category" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "You Likes" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: /More Than Fashion\. A Community of Style, Culture & Connection\./i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Discover Sellers" })
    ).toBeVisible();
    await expect(
      page.getByText("Copyright © 2026 Labiso. All rights reserved.")
    ).toBeVisible();

    // Search with XSS-like tags stripped cleanly
    const searchInput = page.getByPlaceholder("What are you looking for?");
    await searchInput.fill("<img src=x onerror=alert(1)>Handbag");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.getByText(/Showing results for/i)).toContainText(
      '"Handbag"'
    );
    await page.getByRole("button", { name: "Clear filters" }).first().click();

    // Category links open the matching category page
    const categoryNav = page.getByRole("navigation", {
      name: "Product categories",
    });
    const dressesLink = categoryNav.getByRole("link", { name: "Dresses" });
    await expect(dressesLink).toHaveAttribute("href", "/categories/dresses");
    await dressesLink.click();
    await expect(page).toHaveURL(/\/categories\/dresses$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Dresses" })
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Size" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Fabric" })).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Remove Supreme/i })
    ).toHaveCount(0);
    await page.goto("/", { waitUntil: "networkidle" });

    // Carousel navigation
    const nextBtn = page.getByRole("button", { name: "Next categories" });
    const prevBtn = page.getByRole("button", { name: "Previous categories" });
    await expect(prevBtn).toBeDisabled();
    await nextBtn.click();
    await expect(prevBtn).toBeEnabled();
    await prevBtn.click();
    await expect(prevBtn).toBeDisabled();

    // Seller follow toggle
    const firstFollow = page
      .getByRole("button", { name: /^Follow(ing)?$/i })
      .first();
    await firstFollow.click();
    await expect(firstFollow).toHaveAttribute("aria-pressed", "true");
    await expect(firstFollow).toHaveText(/Following/i);

    // Add to bag interaction
    const firstAddToBag = page
      .getByRole("button", { name: /Add to bag/i })
      .first();
    await firstAddToBag.focus();
    await firstAddToBag.click();
    await expect(page.getByRole("status")).toContainText(/Added .* to your bag/i);

    expect(pageErrors).toEqual([]);
  });

  test("opens and closes the mobile navigation drawer via Escape on small screens", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const drawer = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(drawer).toBeVisible();
    await expect(drawer.locator("img")).toHaveAttribute(
      "src",
      "/assets/logo2.webp"
    );

    await page.keyboard.press("Escape");
    await expect(drawer).not.toBeVisible();
  });

  test("keeps category chips swipeable on compact screens", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    const categoryNav = page.getByRole("navigation", {
      name: "Product categories",
    });
    const scroller = categoryNav.locator(".category-nav-scroller");
    const accessoriesLink = categoryNav.getByRole("link", {
      name: "Accessories",
    });

    const abayasLink = categoryNav.getByRole("link", { name: "Abayas" });
    await expect(abayasLink).toBeVisible();
    expect(
      await scroller.evaluate((node) => node.scrollWidth > node.clientWidth)
    ).toBe(true);
    expect(await scroller.evaluate((node) => node.scrollLeft)).toBeLessThanOrEqual(
      1
    );
    expect(
      await abayasLink.evaluate((node) => node.getBoundingClientRect().left)
    ).toBeGreaterThanOrEqual(12);
    await expect(categoryNav.locator(".category-nav-fade")).toHaveCount(1);

    await accessoriesLink.scrollIntoViewIfNeeded();
    await expect(accessoriesLink).toBeVisible();
    await accessoriesLink.click();
    await expect(page).toHaveURL(/\/categories\/accessories$/);
  });
});


test.describe("Landing Page responsive layout across all 7 breakpoints", () => {
  for (const breakpoint of BREAKPOINTS) {
    test(`${breakpoint.name} (${breakpoint.width}x${breakpoint.height}) has zero horizontal overflow and valid images`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: breakpoint.width,
        height: breakpoint.height,
      });
      await page.goto("/", { waitUntil: "networkidle" });

      const metrics = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const broken = imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));

        const headings = Array.from(
          document.querySelectorAll("h1, h2, h3, h4, h5, h6")
        ).map((el) => Number(el.tagName.slice(1)));

        return {
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          broken,
          headings,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.broken).toEqual([]);
      expect(metrics.headings[0]).toBe(1);
    });
  }
});
