import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const PAGE_PATH = "/how-it-works";
const PAGE_URL = /\/how-it-works$/;
const PHOTO_COUNT = 2;

const VIEWPORTS = [
  { name: "Desktop", width: 1920, height: 1080 },
  { name: "Laptop L", width: 1440, height: 900 },
  { name: "Laptop", width: 1024, height: 768 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Mobile L", width: 425, height: 812 },
  { name: "Mobile M", width: 375, height: 812 },
  { name: "Mobile S", width: 320, height: 740 },
] as const;

// Next.js keeps previous routes mounted but hidden, so only match visible nodes.
function footerLink(page: Page) {
  return page
    .getByRole("contentinfo")
    .getByRole("link", { name: "How It Works" })
    .filter({ visible: true });
}

function mainLink(page: Page, name: string) {
  return page
    .getByRole("main")
    .getByRole("link", { name })
    .filter({ visible: true });
}

test.describe("Footer -> How It Works", () => {
  test("the footer link opens the page at the top, and its buttons lead on", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/");
    await expect(footerLink(page)).toHaveCSS("cursor", "pointer");
    await footerLink(page).click();

    await expect(page).toHaveURL(PAGE_URL);
    await expect(page).toHaveTitle(/How It Works/);
    await expect(
      page.getByRole("heading", { level: 1, name: /^Modest Fashion/ })
    ).toBeInViewport();

    await expect(mainLink(page, "Start Exploring")).toHaveCSS(
      "cursor",
      "pointer"
    );
    await mainLink(page, "Start Exploring").click();
    await expect(page).toHaveURL(/\/abayas$/);
    expect(errors).toEqual([]);

    await page.goto(PAGE_PATH);
    await mainLink(page, "Become a Seller").click();
    await expect(page).toHaveURL(/\/register\?intent=sell$/);
  });

  test("the link also works from the About page footer", async ({ page }) => {
    await page.goto("/about");
    await footerLink(page).click();
    await expect(page).toHaveURL(PAGE_URL);
  });

  test("the left photo stays put while the seller steps scroll, then the section moves on", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(PAGE_PATH, { waitUntil: "networkidle" });

    const photo = page.getByRole("img", { name: /^Two women/ });
    await page
      .getByRole("heading", { level: 3, name: "Reach Your Audience" })
      .evaluate((node) => node.scrollIntoView({ block: "center" }));
    const pinnedY = (await photo.boundingBox())!.y;

    await page.evaluate(() => window.scrollBy(0, 160));
    const heldY = (await photo.boundingBox())!.y;
    expect(Math.abs(heldY - pinnedY)).toBeLessThan(12);
    await expect(photo).toBeInViewport({ ratio: 0.9 });

    const startShopping = page
      .getByRole("main")
      .getByRole("link", { name: "Start Shopping" })
      .filter({ visible: true })
      .last();
    await startShopping.evaluate((node) =>
      node.scrollIntoView({ block: "nearest" })
    );
    await expect(startShopping).toBeInViewport();

    await page
      .getByRole("heading", { level: 2, name: /More Than a Marketplace/ })
      .evaluate((node) => node.scrollIntoView({ block: "start" }));
    await expect(photo).not.toBeInViewport();
  });
});

test.describe("How It Works responsive layout", () => {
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
        const cards = boxes("main li");
        const tag = boxes("#how-it-works-quality-tag")[0]!;
        const heroText = boxes("#how-it-works-hero-text :is(h1, p, a, dt, dd)");

        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          textOutsideScreen: boxes("main :is(h1, h2, h3, p, a, dt, dd)").some(
            ({ left, right }) => left < 0 || right > window.innerWidth
          ),
          tagCoversHeroText: heroText.some((box) => overlaps(tag, box)),
          cardsOverlap: cards.some((a, index) =>
            cards.slice(index + 1).some((b) => overlaps(a, b))
          ),
          cardTextSpills: [...document.querySelectorAll("main li")].some(
            (node) => node.scrollWidth > node.clientWidth
          ),
        };
      });
      expect(layout).toEqual({
        overflow: false,
        textOutsideScreen: false,
        tagCoversHeroText: false,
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
