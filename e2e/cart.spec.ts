import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const CART_URL = /\/cart$/;
const DEMO_ITEM_COUNT = 3;
const SAGE_FILL = "rgb(94, 117, 99)";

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
function headerCart(page: Page) {
  return page
    .getByRole("banner")
    .getByRole("link", { name: "Shopping bag" })
    .filter({ visible: true });
}

function cartCards(page: Page) {
  return page.locator("#cart-section article").filter({ visible: true });
}

test.describe("Navbar cart icon -> Cart", () => {
  test("clicking the cart icon fills it and lists every cart item", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/");
    await expect(headerCart(page)).toHaveCSS("cursor", "pointer");
    await expect(headerCart(page).locator("svg")).toHaveCSS("fill", "none");
    await headerCart(page).click();

    await expect(page).toHaveURL(CART_URL);
    await expect(headerCart(page).locator("svg")).toHaveCSS("fill", SAGE_FILL);
    await expect(cartCards(page)).toHaveCount(DEMO_ITEM_COUNT);

    await page
      .getByRole("banner")
      .getByRole("link", { name: "Labiso home" })
      .filter({ visible: true })
      .click();
    await expect(page).toHaveURL(/\/$/);
    expect(errors).toEqual([]);
  });

  test("an item added with size and quantity appears first, survives reload, and can be edited", async ({
    page,
  }) => {
    await page.goto("/abayas/abaya-premium-handbag-1");
    const main = page.getByRole("main");
    await main.getByRole("button", { name: "L", exact: true }).click();
    await main.getByRole("button", { name: /increase/i }).click();
    await main.getByRole("button", { name: "Add to Bag", exact: true }).click();

    await headerCart(page).click();
    await expect(page).toHaveURL(CART_URL);
    await page.reload();

    await expect(cartCards(page)).toHaveCount(DEMO_ITEM_COUNT + 1);
    const card = cartCards(page).first();
    await expect(card).toContainText("Premium Handbag");
    await expect(card).toContainText("$370.00");
    await expect(card.getByText(/^L · /)).toBeVisible();

    const increase = card.getByRole("button", { name: /^Increase quantity/ });
    await expect(increase).toHaveCSS("cursor", "pointer");
    await increase.click();
    await expect(card).toContainText("$555.00");

    const remove = card.getByRole("button", { name: /^Remove/ });
    await expect(remove).toHaveCSS("cursor", "pointer");
    await remove.click();
    await expect(cartCards(page)).toHaveCount(DEMO_ITEM_COUNT);
  });

  test("the checkout button opens the checkout page", async ({ page }) => {
    await page.goto("/cart");
    await cartCards(page)
      .first()
      .getByRole("link", { name: "Checkout 1 Item" })
      .click();
    await expect(page).toHaveURL(/\/checkout$/);
  });
});

test.describe("Cart responsive layout", () => {
  for (const { name, width, height } of VIEWPORTS) {
    test(`${name} (${width}x${height}) has no overflow, clipped controls or broken images`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/cart", { waitUntil: "networkidle" });
      await expect(cartCards(page)).toHaveCount(DEMO_ITEM_COUNT);

      const layout = await page.evaluate(() => {
        const cards = [...document.querySelectorAll("#cart-section article")];
        const isInside = (card: Element) => {
          const outer = card.getBoundingClientRect();
          return [...card.querySelectorAll("button, a, img, h2")].every(
            (node) => {
              const inner = node.getBoundingClientRect();
              return inner.left >= outer.left && inner.right <= outer.right;
            }
          );
        };
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          allInside: cards.every(isInside),
        };
      });
      expect(layout).toEqual({ overflow: false, allInside: true });

      await cartCards(page).last().scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          page
            .locator("#cart-section img")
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
