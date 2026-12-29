import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const PAGE_PATH = "/seller-guidelines";
const PAGE_URL = /\/seller-guidelines$/;
const SIGN_UP_URL = /\/register\?intent=sell$/;
const CARD_COUNT = 18;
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

function footerLink(page: Page) {
  return page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Seller Guidelines" })
    .filter({ visible: true });
}

function startSellingLink(page: Page) {
  return page
    .getByRole("main")
    .getByRole("link", { name: "Start Selling" })
    .filter({ visible: true });
}

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

function measureLayout(page: Page) {
  return page.evaluate(() => {
    const overlaps = (a: DOMRect, b: DOMRect) =>
      a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const cards = [
      ...document.querySelectorAll<HTMLElement>(
        "main [data-guideline-card], main li"
      ),
    ];
    const boxes = [...document.querySelectorAll("[data-guideline-card]")].map(
      (node) => node.getBoundingClientRect()
    );

    return {
      cardCount: boxes.length,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      textOutsideScreen: [
        ...document.querySelectorAll("main :is(h1, h2, h3, p, a, li)"),
      ].some((node) => {
        const { left, right } = node.getBoundingClientRect();
        return left < 0 || right > window.innerWidth;
      }),
      cardsOverlap: boxes.some((a, index) =>
        boxes.slice(index + 1).some((b) => overlaps(a, b))
      ),
      textSpills: cards.some((node) => node.scrollWidth > node.clientWidth),
    };
  });
}

test.describe("Footer -> Seller Guidelines", () => {
  test("the footer link opens the page without console errors", async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await expect(footerLink(page)).toHaveCSS("cursor", "pointer");
    await footerLink(page).click();

    await expect(page).toHaveURL(PAGE_URL);
    await expect(page).toHaveTitle(/Seller Guidelines/);
    await expect(
      page.getByRole("heading", { level: 1, name: /^Your Guide to Selling/ })
    ).toBeInViewport();
    expect(errors).toEqual([]);

    await expect(startSellingLink(page)).toHaveCSS("cursor", "pointer");
    await startSellingLink(page).click();
    await expect(page).toHaveURL(SIGN_UP_URL);
  });

  test("the link also works from the Buyer Protection footer", async ({
    page,
  }) => {
    await page.goto("/buyer-protection");
    await footerLink(page).click();
    await expect(page).toHaveURL(PAGE_URL);
  });

  test("Start Selling works from the keyboard", async ({ page }) => {
    await page.goto(PAGE_PATH);
    await startSellingLink(page).press("Enter");
    await expect(page).toHaveURL(SIGN_UP_URL);
  });
});

test.describe("Seller Guidelines responsive layout", () => {
  for (const { name, width, height } of VIEWPORTS) {
    test(`${name} (${width}x${height}) has no overflow, clipped text or broken images`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(PAGE_PATH, { waitUntil: "networkidle" });

      expect(await measureLayout(page)).toEqual({
        cardCount: CARD_COUNT,
        overflow: false,
        textOutsideScreen: false,
        cardsOverlap: false,
        textSpills: false,
      });

      const images = page.locator("main img");
      await expect(images).toHaveCount(PHOTO_COUNT);
      await expect
        .poll(() =>
          images.evaluate((node) => (node as HTMLImageElement).naturalWidth)
        )
        .toBeGreaterThan(0);
    });
  }
});
