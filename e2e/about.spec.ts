import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const ABOUT_URL = /\/about$/;
const ABOUT_IMAGE_COUNT = 7;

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
function footerAboutLink(page: Page) {
  return page
    .getByRole("contentinfo")
    .getByRole("link", { name: "About Us" })
    .filter({ visible: true });
}

test.describe("Footer -> About Us", () => {
  test("the footer link opens the page at the top, and Create Store opens sign-up", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/");
    await expect(footerAboutLink(page)).toHaveCSS("cursor", "pointer");
    await footerAboutLink(page).click();

    await expect(page).toHaveURL(ABOUT_URL);
    await expect(page).toHaveTitle(/About Us/);
    await expect(
      page.getByRole("heading", { level: 1, name: /^Connecting Fashion/ })
    ).toBeInViewport();

    const createStore = page.getByRole("link", { name: "Create Store" });
    await expect(createStore).toHaveCSS("cursor", "pointer");
    await createStore.click();
    await expect(page).toHaveURL(/\/register\?intent=sell$/);
    expect(errors).toEqual([]);
  });

  test("the About Us link also works from another page's footer", async ({
    page,
  }) => {
    await page.goto("/cart");
    await footerAboutLink(page).click();
    await expect(page).toHaveURL(ABOUT_URL);
  });
});

test.describe("About responsive layout", () => {
  for (const { name, width, height } of VIEWPORTS) {
    test(`${name} (${width}x${height}) has no overflow, overlapping text or broken images`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/about", { waitUntil: "networkidle" });

      const layout = await page.evaluate(() => {
        const box = (selector: string) =>
          document.querySelector(selector)!.getBoundingClientRect();
        const intersects = (a: DOMRect, b: DOMRect) =>
          a.left < b.right &&
          b.left < a.right &&
          a.top < b.bottom &&
          b.top < a.bottom;
        const boxes = [
          ...document.querySelectorAll("#about-collage > *"),
        ].map((node) => node.getBoundingClientRect());

        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          headlineUnderCard: intersects(
            box("#about-headline"),
            box("#about-stats-card")
          ),
          collageOverlaps: boxes.some((a, index) =>
            boxes.slice(index + 1).some((b) => intersects(a, b))
          ),
        };
      });
      expect(layout).toEqual({
        overflow: false,
        headlineUnderCard: false,
        collageOverlaps: false,
      });

      const images = page.locator("main img");
      await expect(images).toHaveCount(ABOUT_IMAGE_COUNT);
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
