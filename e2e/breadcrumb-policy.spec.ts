import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

/** Utility pages: reached directly, with no pages underneath them. */
const PAGES_WITHOUT_BREADCRUMB = [
  "/cart",
  "/favourites",
  "/checkout",
  "/login",
  "/register",
  "/about",
  "/how-it-works",
  "/fees",
  "/buyer-protection",
  "/seller-guidelines",
  "/faq",
  "/contact",
  "/terms",
  "/privacy",
] as const;

/** Category or list pages, and the pages nested inside them. */
const PAGES_WITH_BREADCRUMB = [
  "/abayas",
  "/abayas/traditional-fashion-outfit",
  "/categories/dresses",
  "/categories/jilbabs",
  "/categories/activewear",
  "/categories/swimwear",
  "/shop-preview",
  "/sellers",
] as const;

/** Account pages: guarded, so they need a session before the check. */
const ACCOUNT_PAGES_WITHOUT_BREADCRUMB = [
  "/account",
  "/account/orders",
  "/account/orders/LB-24081",
  "/account/likes",
  "/account/following",
  "/account/reviews",
  "/account/listings",
  "/account/add-listing",
  "/account/sales",
  "/account/sales/ORD-1001",
  "/account/earnings",
  "/account/messages",
  "/account/profile",
  "/account/returns",
  "/account/returns/DIS-001",
  "/account/returns/CUS-001",
  "/account/promo-code",
  "/account/promo-code/new",
  "/account/promo-code/promo-01",
  "/account/notifications",
] as const;

const AUTH_PAGES = ["/login", "/register"] as const;

function visibleBreadcrumb(page: Page) {
  return page
    .getByRole("navigation", { name: "Breadcrumb" })
    .filter({ visible: true });
}

test.describe("Breadcrumb policy", () => {
  for (const path of PAGES_WITHOUT_BREADCRUMB) {
    test(`${path} has no breadcrumb`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeAttached();
      await expect(visibleBreadcrumb(page)).toHaveCount(0);
    });
  }

  for (const path of ACCOUNT_PAGES_WITHOUT_BREADCRUMB) {
    test(`${path} has no breadcrumb`, async ({ page }) => {
      await page.request.post("/api/auth/session", {
        data: {
          userId: "demo-user",
          email: "demo@labiso.com",
          name: "Atik Adnan",
          role: "CUSTOMER",
        },
      });
      await page.goto(path);
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByRole("heading", { level: 1 })).toBeAttached();
      await expect(visibleBreadcrumb(page)).toHaveCount(0);
    });
  }

  for (const path of PAGES_WITH_BREADCRUMB) {
    test(`${path} keeps its breadcrumb`, async ({ page }) => {
      await page.goto(path);
      await expect(visibleBreadcrumb(page)).toHaveCount(1);
    });
  }

  for (const path of AUTH_PAGES) {
    test(`${path} logo leads back to the home page`, async ({ page }) => {
      await page.goto(path);
      const logo = page.getByRole("link", { name: "Labiso home" });
      await expect(logo).toHaveCSS("cursor", "pointer");
      await logo.click();
      await expect(page).toHaveURL(/\/$/);
    });

    test(`${path} has a working "Back to home" link`, async ({ page }) => {
      await page.goto(path);
      const backLink = page.getByRole("link", { name: "Back to home" });
      await expect(backLink).toHaveCSS("cursor", "pointer");
      await backLink.click();
      await expect(page).toHaveURL(/\/$/);
    });
  }
});
