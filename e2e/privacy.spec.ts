import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const PAGE_PATH = "/privacy";
const PAGE_URL = /\/privacy$/;
const SECTION_COUNT = 9;
const TOP = 0;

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
    .getByRole("link", { name: "Privacy Policy" })
    .filter({ visible: true });
}

function main(page: Page) {
  return page.getByRole("main").filter({ visible: true });
}

function backToTop(page: Page) {
  return main(page).getByRole("button", { name: "Back to Top" });
}

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

async function expectAtTop(page: Page) {
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(TOP);
  await expect(main(page)).toBeFocused();
}

test.describe("Footer -> Privacy Policy", () => {
  test("the footer link opens the page and Back to Top scrolls up", async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await expect(footerLink(page)).toHaveCSS("cursor", "pointer");
    await footerLink(page).click();

    await expect(page).toHaveURL(PAGE_URL);
    await expect(page).toHaveTitle(/Privacy Policy/);
    await expect(main(page).getByRole("heading", { level: 2 })).toHaveCount(
      SECTION_COUNT
    );

    await expect(backToTop(page)).toHaveCSS("cursor", "pointer");
    await backToTop(page).click();
    await expectAtTop(page);
    expect(errors).toEqual([]);
  });

  test("Back to Top works from the keyboard", async ({ page }) => {
    await page.goto(PAGE_PATH, { waitUntil: "networkidle" });
    await backToTop(page).press("Enter");
    await expectAtTop(page);
  });

  test("the link also works from another page's footer", async ({ page }) => {
    await page.goto("/terms");
    await footerLink(page).click();
    await expect(page).toHaveURL(PAGE_URL);
  });

  test("the sign-up Privacy Policy link opens the page", async ({ page }) => {
    await page.goto("/register");
    const privacyLink = page
      .getByRole("link", { name: "Privacy Policy" })
      .filter({ visible: true });
    await expect(privacyLink).toHaveAttribute("href", PAGE_PATH);
    await privacyLink.click();
    await expect(page).toHaveURL(PAGE_URL);
  });
});

test.describe("Privacy responsive layout", () => {
  for (const { name, width, height } of VIEWPORTS) {
    test(`${name} (${width}x${height}) has no overflow or clipped text`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(PAGE_PATH, { waitUntil: "networkidle" });
      await expect(backToTop(page)).toBeVisible();

      const layout = await page.evaluate(() => {
        const nodes = [
          ...document.querySelectorAll<HTMLElement>(
            "main :is(h2, h3, p, li, button)"
          ),
        ];
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          outsideScreen: nodes.some((node) => {
            const { left, right } = node.getBoundingClientRect();
            return left < 0 || right > window.innerWidth;
          }),
          textSpills: nodes.some(
            (node) => node.scrollWidth > node.clientWidth
          ),
        };
      });
      expect(layout).toEqual({
        overflow: false,
        outsideScreen: false,
        textSpills: false,
      });
    });
  }
});
