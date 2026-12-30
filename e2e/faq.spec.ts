import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const PAGE_PATH = "/faq";
const PAGE_URL = /\/faq$/;
const FIRST_QUESTION = "What is Labiso?";
const SECOND_QUESTION = "How do I create an account?";
const QUESTION_COUNT = 6;
const ONE_RESULT = 1;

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
    .getByRole("link", { name: "FAQ", exact: true })
    .filter({ visible: true });
}

function main(page: Page) {
  return page.getByRole("main").filter({ visible: true });
}

function question(page: Page, name: string) {
  return main(page).getByRole("button", { name });
}

function searchBox(page: Page) {
  return main(page).getByRole("searchbox");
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
    const nodes = [
      ...document.querySelectorAll<HTMLElement>(
        "main :is(h1, h2, h3, p, button, input, li)"
      ),
    ];
    return {
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      outsideScreen: nodes.some((node) => {
        const { left, right } = node.getBoundingClientRect();
        return left < 0 || right > window.innerWidth;
      }),
      textSpills: nodes.some(
        (node) =>
          node.tagName !== "INPUT" && node.scrollWidth > node.clientWidth
      ),
    };
  });
}

test.describe("Footer -> FAQ", () => {
  test("the footer link opens the page and answers expand on click", async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await expect(footerLink(page)).toHaveCSS("cursor", "pointer");
    await footerLink(page).click();

    await expect(page).toHaveURL(PAGE_URL);
    await expect(page).toHaveTitle(/FAQ/);
    await expect(
      main(page).getByRole("heading", { level: 1, name: /^Got Questions\?/ })
    ).toBeInViewport();

    const second = question(page, SECOND_QUESTION);
    await expect(second).toHaveCSS("cursor", "pointer");
    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(
      main(page).getByRole("region", { name: SECOND_QUESTION })
    ).toBeVisible();
    await expect(question(page, FIRST_QUESTION)).toHaveAttribute(
      "aria-expanded",
      "false"
    );
    expect(errors).toEqual([]);
  });

  test("the link also works from another page's footer", async ({ page }) => {
    await page.goto("/seller-guidelines");
    await footerLink(page).click();
    await expect(page).toHaveURL(PAGE_URL);
  });

  test("questions toggle with the keyboard", async ({ page }) => {
    await page.goto(PAGE_PATH);
    const first = question(page, FIRST_QUESTION);
    await first.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await first.press("Space");
    await expect(first).toHaveAttribute("aria-expanded", "true");
  });

  test("search filters questions and recovers from no results", async ({
    page,
  }) => {
    await page.goto(PAGE_PATH);
    await searchBox(page).fill("track my order");
    await expect(main(page).getByRole("heading", { level: 3 })).toHaveCount(
      ONE_RESULT
    );

    await searchBox(page).fill("zzzz");
    await main(page).getByRole("button", { name: "Clear search" }).click();
    await expect(searchBox(page)).toBeFocused();
    await expect(main(page).getByRole("heading", { level: 3 })).toHaveCount(
      QUESTION_COUNT
    );
  });
});

test.describe("FAQ responsive layout", () => {
  for (const { name, width, height } of VIEWPORTS) {
    test(`${name} (${width}x${height}) has no overflow or clipped text`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(PAGE_PATH, { waitUntil: "networkidle" });

      await expect(main(page).getByRole("heading", { level: 3 })).toHaveCount(
        QUESTION_COUNT
      );
      expect(await measureLayout(page)).toEqual({
        overflow: false,
        outsideScreen: false,
        textSpills: false,
      });

      await question(page, SECOND_QUESTION).click();
      await expect(question(page, SECOND_QUESTION)).toHaveAttribute(
        "aria-expanded",
        "true"
      );
      expect((await measureLayout(page)).overflow).toBe(false);
    });
  }
});
