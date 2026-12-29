import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const PAGE_PATH = "/contact";
const PAGE_URL = /\/contact$/;
const REQUIRED_FIELD_COUNT = 5;
const ANSWERS = {
  "Full Name": "Amina Hassan",
  "Phone Number": "+1 206 555 0123",
  "Email Address": "amina@example.com",
  "Inquiry Subject": "Order help",
  "Your Message": "I have a question about my recent order.",
};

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
    .getByRole("link", { name: "Contact", exact: true })
    .filter({ visible: true });
}

function main(page: Page) {
  return page.getByRole("main").filter({ visible: true });
}

function sendButton(page: Page) {
  return main(page).getByRole("button", { name: "Send Message" });
}

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

async function expectCleanLayout(page: Page) {
  const layout = await page.evaluate(() => {
    const nodes = [
      ...document.querySelectorAll<HTMLElement>(
        "main :is(h1, h2, h3, p, a, button, input, textarea, li, dd)"
      ),
    ];
    return {
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      outsideScreen: nodes.some((node) => {
        const { left, right } = node.getBoundingClientRect();
        return left < 0 || right > window.innerWidth;
      }),
      textSpills: nodes
        .filter((node) => node.scrollWidth > node.clientWidth)
        .map((node) => node.outerHTML.slice(0, 80)),
    };
  });
  expect(layout).toEqual({
    overflow: false,
    outsideScreen: false,
    textSpills: [],
  });
}

test.describe("Footer -> Contact", () => {
  test("the footer link opens the page and a message can be sent", async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await expect(footerLink(page)).toHaveCSS("cursor", "pointer");
    await footerLink(page).click();

    await expect(page).toHaveURL(PAGE_URL);
    await expect(page).toHaveTitle(/Contact/);
    await expect(
      main(page).getByRole("heading", { level: 1, name: "Contact Us." })
    ).toBeInViewport();

    for (const [name, value] of Object.entries(ANSWERS)) {
      await main(page).getByRole("textbox", { name }).fill(value);
    }
    await main(page).getByRole("checkbox").check();
    await expect(sendButton(page)).toHaveCSS("cursor", "pointer");
    await sendButton(page).click();

    await expect(main(page).getByRole("status")).toContainText("Thank you");
    await expect(
      main(page).getByRole("textbox", { name: "Full Name" })
    ).toHaveValue("");
    expect(errors).toEqual([]);
  });

  test("the link also works from another page's footer", async ({ page }) => {
    await page.goto("/faq");
    await footerLink(page).click();
    await expect(page).toHaveURL(PAGE_URL);
  });

  test("submitting an empty form flags each field and focuses the first", async ({
    page,
  }) => {
    await page.goto(PAGE_PATH, { waitUntil: "networkidle" });
    await sendButton(page).press("Enter");
    await expect(main(page).locator("[aria-invalid=true]")).toHaveCount(
      REQUIRED_FIELD_COUNT
    );
    await expect(
      main(page).getByRole("textbox", { name: "Full Name" })
    ).toBeFocused();
  });
});

test.describe("Contact responsive layout", () => {
  for (const { name, width, height } of VIEWPORTS) {
    test(`${name} (${width}x${height}) has no overflow or clipped text`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(PAGE_PATH, { waitUntil: "networkidle" });
      await expect(sendButton(page)).toBeVisible();
      await expectCleanLayout(page);

      await sendButton(page).click();
      await expect(main(page).locator("[aria-invalid=true]")).toHaveCount(
        REQUIRED_FIELD_COUNT
      );
      await expectCleanLayout(page);
    });
  }
});
