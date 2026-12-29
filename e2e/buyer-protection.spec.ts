import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const PAGE_PATH = "/buyer-protection";
const PAGE_URL = /\/buyer-protection$/;
const PHOTO_COUNT = 1;
const PROTECTION_COUNT = 3;
const TRUST_BADGE_COUNT = 3;
const ALIGNED_ROW_COUNT = 1;
const THREE_COLUMN_MIN_WIDTH = 640;
const SECTION_HEADING = "What Helps Protect Your Purchase";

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
    .getByRole("link", { name: "Buyer Protection" })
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
    const items = [...document.querySelectorAll<HTMLElement>("main li")];
    const boxes = items.map((node) => node.getBoundingClientRect());
    const labels = document.querySelectorAll("[data-trust-label]");

    return {
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      textOutsideScreen: [
        ...document.querySelectorAll("main :is(h1, h2, h3, p, a, li)"),
      ].some((node) => {
        const { left, right } = node.getBoundingClientRect();
        return left < 0 || right > window.innerWidth;
      }),
      itemsOverlap: boxes.some((a, index) =>
        boxes.slice(index + 1).some((b) => overlaps(a, b))
      ),
      textSpills: items.some((node) => node.scrollWidth > node.clientWidth),
      labelRows: new Set(
        [...labels].map((node) => Math.round(node.getBoundingClientRect().top))
      ).size,
      photoCoversText: overlaps(
        document.querySelector("main img")!.getBoundingClientRect(),
        document.querySelector("main h1")!.getBoundingClientRect()
      ),
    };
  });
}

async function expectHeadingBelowHeader(page: Page) {
  const heading = page.getByRole("heading", { level: 2, name: SECTION_HEADING });
  await expect(heading).toBeInViewport({ ratio: 1 });
  const header = await page.getByRole("banner").boundingBox();
  const target = await heading.boundingBox();
  expect(target!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
}

async function openProtections(page: Page) {
  const cta = page.getByRole("link", { name: "How Buyer Protection Works" });
  await expect(cta).toHaveCSS("cursor", "pointer");
  await cta.click();
  await expectHeadingBelowHeader(page);
}

test.describe("Footer -> Buyer Protection", () => {
  test("the footer link opens the page and its button reveals the protections", async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await expect(footerLink(page)).toHaveCSS("cursor", "pointer");
    await footerLink(page).click();

    await expect(page).toHaveURL(PAGE_URL);
    await expect(page).toHaveTitle(/Buyer Protection/);
    await expect(
      page.getByRole("heading", { level: 1, name: /^Shop with Confidence/ })
    ).toBeInViewport();
    await openProtections(page);
    expect(errors).toEqual([]);
  });

  test("the link also works from the Fees page footer", async ({ page }) => {
    await page.goto("/fees");
    await footerLink(page).click();
    await expect(page).toHaveURL(PAGE_URL);
  });

  test("the call to action works from the keyboard", async ({ page }) => {
    await page.goto(PAGE_PATH);
    await page
      .getByRole("link", { name: "How Buyer Protection Works" })
      .press("Enter");
    await expectHeadingBelowHeader(page);
  });
});

test.describe("Buyer Protection responsive layout", () => {
  for (const { name, width, height } of VIEWPORTS) {
    test(`${name} (${width}x${height}) has no overflow, clipped text or broken images`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(PAGE_PATH, { waitUntil: "networkidle" });

      expect(await measureLayout(page)).toEqual({
        overflow: false,
        textOutsideScreen: false,
        itemsOverlap: false,
        textSpills: false,
        labelRows: width >= THREE_COLUMN_MIN_WIDTH ? ALIGNED_ROW_COUNT : TRUST_BADGE_COUNT,
        photoCoversText: false,
      });
      await expect(page.locator("main h3")).toHaveCount(PROTECTION_COUNT);

      const images = page.locator("main img");
      await expect(images).toHaveCount(PHOTO_COUNT);
      await expect
        .poll(() =>
          images.evaluate((node) => (node as HTMLImageElement).naturalWidth)
        )
        .toBeGreaterThan(0);
      await openProtections(page);
    });
  }
});
