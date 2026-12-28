import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const FAVOURITES_URL = /\/favourites$/;
const FIGMA_FAVOURITE_COUNT = 20;
const SAGE_FILL = "rgb(94, 117, 99)";

const VIEWPORTS = [
  { name: "Desktop", width: 1920, height: 1080, columns: 5 },
  { name: "Laptop L", width: 1440, height: 900, columns: 5 },
  { name: "Laptop", width: 1024, height: 768, columns: 4 },
  { name: "Tablet", width: 768, height: 1024, columns: 3 },
  { name: "Mobile L", width: 425, height: 812, columns: 2 },
  { name: "Mobile M", width: 375, height: 812, columns: 1 },
  { name: "Mobile S", width: 320, height: 740, columns: 1 },
] as const;

// Next.js keeps previous routes mounted but hidden, so only match visible nodes.
function headerHeart(page: Page) {
  return page
    .getByRole("banner")
    .getByRole("link", { name: /^Wishlist/ })
    .filter({ visible: true });
}

function favouriteCards(page: Page) {
  return page.locator("#favourites-section article").filter({ visible: true });
}

test.describe("Navbar heart -> Favourites", () => {
  test("logged-out visitor clicks the heart and sees filled icon and all favourites", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });

    await page.goto("/");
    await expect(headerHeart(page)).toHaveCSS("cursor", "pointer");
    await expect(headerHeart(page).locator("svg")).toHaveCSS("fill", "none");

    await headerHeart(page).click();

    await expect(page).toHaveURL(FAVOURITES_URL);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Your Favourite Finds, All in One Place",
      })
    ).toBeVisible();
    await expect(headerHeart(page).locator("svg")).toHaveCSS("fill", SAGE_FILL);
    await expect(favouriteCards(page)).toHaveCount(FIGMA_FAVOURITE_COUNT);

    await page
      .getByRole("banner")
      .getByRole("link", { name: "Labiso home" })
      .filter({ visible: true })
      .click();
    await expect(page).toHaveURL(/\/$/);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test("a card liked on Abayas appears first, survives reload, and can be removed", async ({
    page,
  }) => {
    await page.goto("/abayas");
    await page
      .locator("#abayas-catalog-section article")
      .nth(1)
      .getByRole("button", { name: /wishlist/i })
      .click();

    await headerHeart(page).click();
    await expect(page).toHaveURL(FAVOURITES_URL);
    await expect(favouriteCards(page)).toHaveCount(FIGMA_FAVOURITE_COUNT + 1);
    await expect(favouriteCards(page).first()).toContainText("Premium Handbag");

    await page.reload();
    await expect(favouriteCards(page)).toHaveCount(FIGMA_FAVOURITE_COUNT + 1);

    const firstHeart = favouriteCards(page)
      .first()
      .getByRole("button", { name: /wishlist/i });
    await expect(firstHeart).toHaveCSS("cursor", "pointer");
    await firstHeart.click();
    await expect(favouriteCards(page)).toHaveCount(FIGMA_FAVOURITE_COUNT);
  });
});

test.describe("Favourites responsive layout", () => {
  for (const { name, width, height, columns } of VIEWPORTS) {
    test(`${name} (${width}x${height}) shows ${columns} column(s) without overflow or broken images`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/favourites", { waitUntil: "networkidle" });
      await expect(favouriteCards(page)).toHaveCount(FIGMA_FAVOURITE_COUNT);

      const layout = await page.evaluate(() => {
        const cards = [
          ...document.querySelectorAll("#favourites-section article"),
        ];
        const firstTop = cards[0]?.getBoundingClientRect().top;
        return {
          overflow:
            document.documentElement.scrollWidth > window.innerWidth,
          columns: cards.filter(
            (card) => card.getBoundingClientRect().top === firstTop
          ).length,
        };
      });
      expect(layout).toEqual({ overflow: false, columns });

      await favouriteCards(page).last().scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          page
            .locator("#favourites-section img")
            .evaluateAll(
              (images) =>
                images.filter(
                  (image) => (image as HTMLImageElement).naturalWidth === 0
                ).length
            )
        )
        .toBe(0);
    });
  }
});
