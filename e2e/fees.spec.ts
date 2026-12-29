import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const PAGE_PATH = "/fees";
const PAGE_URL = /\/fees$/;
const PHOTO_COUNT = 1;

const VIEWPORTS = [
  { name: "Desktop", width: 1920, height: 1080 },
  { name: "Laptop L", width: 1440, height: 900 },
  { name: "Laptop", width: 1024, height: 768 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Mobile L", width: 425, height: 812 },
  { name: "Mobile M", width: 375, height: 812 },
  { name: "Mobile S", width: 320, height: 740 },
] as const;

function footerFeesLink(page: Page) {
  return page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Fees" })
    .filter({ visible: true });
}

function mainLink(page: Page, name: string) {
  return page
    .getByRole("main")
    .getByRole("link", { name })
    .filter({ visible: true });
}

test.describe("Footer -> Fees", () => {
  test("the footer link opens the page, and the offer and sign-up links work", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/");
    await expect(footerFeesLink(page)).toHaveCSS("cursor", "pointer");
    await footerFeesLink(page).click();

    await expect(page).toHaveURL(PAGE_URL);
    await expect(page).toHaveTitle(/Fees/);
    await expect(
      page.getByRole("heading", { level: 1, name: /^Transparent Fees/ })
    ).toBeInViewport();

    await mainLink(page, "Explore Founding Offer").click();
    await expect(
      page.getByRole("heading", { name: /Your First 3 Months/ })
    ).toBeInViewport();

    await mainLink(page, "Start Selling").click();
    await expect(page).toHaveURL(/\/register\?intent=sell$/);
    expect(errors).toEqual([]);
  });

  test("the Fees link also works from the How It Works footer", async ({
    page,
  }) => {
    await page.goto("/how-it-works");
    await footerFeesLink(page).click();
    await expect(page).toHaveURL(PAGE_URL);
  });

  test("View Seller Guide opens How It Works", async ({ page }) => {
    await page.goto(PAGE_PATH);
    await mainLink(page, "View Seller Guide").click();
    await expect(page).toHaveURL(/\/how-it-works$/);
  });
});

test.describe("Fees responsive layout", () => {
  for (const { name, width, height } of VIEWPORTS) {
    test(`${name} (${width}x${height}) has no overflow, clipped text or broken images`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(PAGE_PATH, { waitUntil: "networkidle" });

      const layout = await page.evaluate(() => {
        const overlaps = (a: DOMRect, b: DOMRect) =>
          a.left < b.right &&
          b.left < a.right &&
          a.top < b.bottom &&
          b.top < a.bottom;
        const boxes = (selector: string) =>
          [...document.querySelectorAll(selector)].map((node) =>
            node.getBoundingClientRect()
          );
        const cards = boxes("main [data-fees-card]");

        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          textOutsideScreen: boxes("main :is(h1, h2, h3, p, a, li)").some(
            ({ left, right }) => left < 0 || right > window.innerWidth
          ),
          cardsOverlap: cards.some((a, index) =>
            cards.slice(index + 1).some((b) => overlaps(a, b))
          ),
          cardTextSpills: [
            ...document.querySelectorAll("main [data-fees-card]"),
          ].some((node) => node.scrollWidth > node.clientWidth),
        };
      });
      expect(layout).toEqual({
        overflow: false,
        textOutsideScreen: false,
        cardsOverlap: false,
        cardTextSpills: false,
      });

      const images = page.locator("main img");
      await expect(images).toHaveCount(PHOTO_COUNT);
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            image.evaluate((node) => (node as HTMLImageElement).naturalWidth)
          )
          .toBeGreaterThan(0);
      }
    });
  }
});
