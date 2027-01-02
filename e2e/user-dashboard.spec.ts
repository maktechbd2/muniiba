import { expect, test, type Page } from "@playwright/test";

if (process.env.E2E_BASE_URL) {
  test.use({ baseURL: process.env.E2E_BASE_URL });
}

const BREAKPOINTS = [
  { name: "Desktop", width: 1920, height: 1080 },
  { name: "Laptop L", width: 1440, height: 900 },
  { name: "Laptop", width: 1024, height: 768 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Mobile L", width: 425, height: 812 },
  { name: "Mobile M", width: 375, height: 812 },
  { name: "Mobile S", width: 320, height: 740 },
] as const;

const SIDEBAR_MIN_WIDTH = 1024;
const REACT_HOST_KEY_PREFIX = "__react";
const DASHBOARD_MAIN_SELECTOR = "#main-content";

async function waitForHydratedControl(page: Page) {
  await expect
    .poll(async () =>
      page.evaluate(
        ({ mainSelector, reactPrefix }) => {
          const control =
            document.querySelector(`${mainSelector} button`) ??
            document.querySelector("header button");
          return Boolean(
            control &&
              Object.keys(control).some((key) => key.startsWith(reactPrefix))
          );
        },
        {
          mainSelector: DASHBOARD_MAIN_SELECTOR,
          reactPrefix: REACT_HOST_KEY_PREFIX,
        }
      )
    )
    .toBe(true);
}

async function openDashboardPath(page: Page, path: string) {
  await page.goto(path, { waitUntil: "networkidle" });
  await waitForHydratedControl(page);
}

async function signInAsDemo(page: Page) {
  await page.goto("/login", { waitUntil: "networkidle" });
  const demoLogin = page.getByRole("button", { name: "Continue as demo user" });
  await expect(demoLogin).toBeVisible();
  await expect
    .poll(async () =>
      demoLogin.evaluate(
        (node, reactPrefix) =>
          Object.keys(node).some((key) => key.startsWith(reactPrefix)),
        REACT_HOST_KEY_PREFIX
      )
    )
    .toBe(true);
  await demoLogin.click();
  await expect(page).toHaveURL(/\/account\/orders$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "My Orders" })
  ).toBeVisible();
  await waitForHydratedControl(page);
}

test.describe("User dashboard: My Orders", () => {
  test("redirects guests to login", async ({ page }) => {
    await page.goto("/account/orders");
    await expect(page).toHaveURL(/\/login\?next=/);
  });

  test("demo login, filtering, cancelling and logout", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await signInAsDemo(page);

    const cards = page.getByRole("article");
    await expect(cards).toHaveCount(9);

    await page.getByRole("button", { name: "Paid", exact: true }).click();
    await expect(cards).toHaveCount(3);

    await cards.first().getByRole("button", { name: /^Cancel/ }).click();
    await page.getByRole("button", { name: "Confirm Cancellation" }).click();
    await expect(cards).toHaveCount(2);

    await page.getByRole("button", { name: "Log Out" }).click();
    await expect(page).toHaveURL(/\/login$/);
  });

  test("opens order details and goes back", async ({ page }) => {
    await signInAsDemo(page);
    await page
      .getByRole("link", { name: "View order details LB-24081" })
      .click();
    await expect(page).toHaveURL(/\/account\/orders\/LB-24081$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Order #LB-24081" })
    ).toBeVisible();
    await waitForHydratedControl(page);

    await page.getByRole("link", { name: "Back to all orders" }).click();
    await expect(page).toHaveURL(/\/account\/orders$/);
  });

  test("opens the notifications page and fits the sidebar", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 650 });
    await signInAsDemo(page);

    const sidebar = page.getByRole("complementary");
    await expect(
      sidebar.getByRole("link", { name: "Notifications" })
    ).toBeInViewport({ ratio: 1 });
    await expect(sidebar.getByRole("button", { name: "Log Out" })).toBeInViewport(
      { ratio: 1 }
    );

    await sidebar.getByRole("link", { name: "Notifications" }).click();
    await expect(page).toHaveURL(/\/account\/notifications$/);
    await expect(
      page.getByRole("heading", { name: "Notifications" })
    ).toBeVisible();
    await waitForHydratedControl(page);
    await expect(
      page.getByText("Everything that happened on your account.")
    ).toBeVisible();
  });

  test("unfollows a seller on the Following page", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/following");
    const card = page.getByRole("article").first();
    await card.getByRole("button", { name: /^Following / }).click();
    await expect(card.getByRole("button", { name: /^Follow / })).toBeVisible();
  });

  test("deletes a customer review", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/reviews");
    await page.getByRole("button", { name: "Delete review by John Doe" }).click();
    await page.getByRole("button", { name: "Delete Review" }).click();
    await expect(page.getByText("Based on 183 reviews")).toBeVisible();
  });

  test("filters and deletes listings", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/listings");
    await page.getByLabel("Sort by:").click();
    await page.getByRole("option", { name: "Dresses" }).click();
    await expect(page.getByRole("article")).toHaveCount(3);
    await page.getByRole("button", { name: /^Delete / }).first().click();
    await page.getByRole("button", { name: "Delete Listing" }).click();
    await expect(page.getByRole("article")).toHaveCount(2);
  });

  test("shows the profile page and saves changes", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/profile");
    await expect(
      page.getByRole("heading", { level: 1, name: "My Profile" })
    ).toBeAttached();
    await expect(
      page.getByRole("heading", { name: "Personal information" })
    ).toBeVisible();
    await page.getByLabel("Full name").fill("Nadia Karim");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(
      page.getByRole("heading", { name: "Nadia Karim" })
    ).toBeVisible();
  });

  test("keeps returns toolbar controls the same height", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/returns");

    const filter = page.getByLabel("Sort by status");
    const create = page.getByRole("button", { name: "New Dispute" });
    const filterBox = await filter.boundingBox();
    const createBox = await create.boundingBox();

    expect(filterBox).not.toBeNull();
    expect(createBox).not.toBeNull();
    expect(Math.round(filterBox!.height)).toBe(Math.round(createBox!.height));
  });

  test("keeps dispute dialog actions on one line at Mobile S", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/returns");
    await page.getByRole("button", { name: "New Dispute" }).click();

    const submit = page.getByRole("button", { name: "Submit Dispute" });
    await expect(submit).toBeVisible();
    const submitBox = await submit.boundingBox();
    expect(submitBox).not.toBeNull();
    expect(submitBox!.height).toBeLessThan(48);
    expect(
      await submit.evaluate((node) => node.scrollWidth <= node.clientWidth)
    ).toBe(true);
  });

  test("shows disputes and opens the action menu", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/returns");
    await expect(
      page.getByRole("heading", { level: 1, name: "Disputes Resolution" })
    ).toBeVisible();
    await expect(page.getByText("DIS-001")).toBeVisible();
    await page.getByRole("button", { name: "Actions for DIS-001" }).click();
    await page.getByRole("menuitem", { name: "View Details" }).click();
    await expect(page).toHaveURL(/\/account\/returns\/DIS-001$/);
    await expect(
      page.getByRole("heading", { name: "Dispute Information" })
    ).toBeVisible();
    await expect(page.getByText("Premium Marble Slabs")).toBeVisible();
  });

  test("opens customer request dispute details", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/returns");
    await page.getByRole("tab", { name: "Customer Request" }).click();
    await expect(page.getByRole("columnheader", { name: "Customer" })).toBeVisible();
    await page.getByRole("button", { name: "Actions for DIS-001" }).click();
    await page.getByRole("menuitem", { name: "View Details" }).click();
    await expect(page).toHaveURL(/\/account\/returns\/CUS-001$/);
    await expect(
      page.getByRole("tab", { name: "Customer Request" })
    ).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("button", { name: "New Dispute" })
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Dispute Information" })
    ).toBeVisible();
    await expect(page.getByText("Premium Marble Slabs")).toBeVisible();
  });

  test("shows messages and sends a reply", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/messages");
    await expect(
      page.getByRole("heading", { level: 1, name: "Messages" })
    ).toBeAttached();
    await expect(
      page.getByRole("heading", { name: "Dr. Marcus Weber" })
    ).toBeVisible();
    await page.getByPlaceholder("Write a message...").fill("Thanks, Marcus.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(
      page
        .getByRole("region", { name: "Conversation" })
        .getByText("Thanks, Marcus.")
    ).toBeVisible();
  });

  test("shows earnings and commission details", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/earnings");
    await expect(
      page.getByRole("heading", { level: 1, name: "Earnings" })
    ).toBeVisible();
    await page.getByRole("button", { name: /Commission Percentage/ }).click();
    await expect(
      page.getByRole("heading", { name: "Seller Commission & Fees" })
    ).toBeVisible();
  });

  test("updates a sale and opens its details", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/sales");
    const actions = page.getByRole("button", { name: "Actions for ORD-1001" });
    await actions.click();
    await page.getByRole("menuitem", { name: "Shipped" }).click();
    await expect(
      page.getByRole("row", { name: /ORD-1001/ }).getByText("Shipped")
    ).toBeVisible();
    await actions.click();
    await page.getByRole("menuitem", { name: "View Order" }).click();
    await expect(page).toHaveURL(/\/account\/sales\/ORD-1001$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Order #ORD-1001" })
    ).toBeVisible();
  });

  test("publishes a new listing", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/add-listing");
    const next = page.getByRole("button", { name: "Continue" });
    await page
      .getByLabel("Add product photo")
      .setInputFiles("public/assets/user-dashboard/listing-dresses.webp");
    await next.click();
    await page.getByLabel("Product title").fill("E2E Abaya");
    await page.getByLabel("Description").fill("Gently worn.");
    await next.click();
    await page.getByText("Abayas", { exact: true }).click();
    await next.click();
    await page.getByLabel("Size").click();
    await page.getByRole("option", { name: "M" }).click();
    await page.getByLabel("Condition").click();
    await page.getByRole("option", { name: "Like New" }).click();
    await next.click();
    await page.getByLabel("Listing price (USD)").fill("250");
    await page.getByRole("button", { name: "Publish" }).click();
    await expect(page).toHaveURL(/\/account\/listings$/);
    await expect(page.getByText("E2E Abaya")).toBeVisible();
  });

  test("removes a product from My Likes", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/likes");
    const cards = page.getByRole("article");
    await expect(cards).toHaveCount(20);
    await cards
      .first()
      .getByRole("button", { name: /from likes$/ })
      .click();
    await expect(cards).toHaveCount(19);
  });

  test("matches the saved desktop appearance", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1920, height: 1460 });
    await signInAsDemo(page);
    await expect(page).toHaveScreenshot("my-orders-desktop.png");
  });

  for (const breakpoint of BREAKPOINTS) {
    test(`${breakpoint.name} fits without horizontal overflow`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: breakpoint.width,
        height: breakpoint.height,
      });
      await signInAsDemo(page);

      const hasOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
      );
      expect(hasOverflow).toBe(false);

      const menuButton = page.getByRole("button", {
        name: "Open dashboard menu",
      });
      if (breakpoint.width < SIDEBAR_MIN_WIDTH) {
        await menuButton.click();
        await expect(
          page.getByRole("dialog").getByRole("link", { name: "My Orders" })
        ).toBeVisible();
      } else {
        await expect(menuButton).toBeHidden();
        await expect(page.getByRole("complementary")).toBeVisible();
      }
    });
  }
});

const DASHBOARD_PAGES = [
  { path: "/account/likes", heading: "My Likes" },
  { path: "/account/following", heading: "Following" },
  { path: "/account/reviews", heading: "Customer Reviews" },
  { path: "/account/listings", heading: "My Listings" },
  { path: "/account/add-listing", heading: "Add New Listing" },
  { path: "/account/sales", heading: "Regular Customer Orders" },
  { path: "/account/earnings", heading: "Earnings" },
  { path: "/account/messages", heading: "Messages" },
  { path: "/account/profile", heading: "My Profile" },
  { path: "/account/returns", heading: "Disputes Resolution" },
  { path: "/account/promo-code", heading: "Promo Code Management" },
  { path: "/account/notifications", heading: "Notifications" },
] as const;

test.describe("User dashboard pages", () => {
  test("marks a notification as read", async ({ page }) => {
    await signInAsDemo(page);
    await openDashboardPath(page, "/account/notifications");
    await page
      .getByRole("button", { name: "Unread. New Order Received" })
      .click();
    await expect(
      page.getByRole("button", { name: "New Order Received" })
    ).toBeVisible();
    await expect(page.getByRole("status")).toHaveText(
      "Notification marked as read."
    );
  });

  for (const dashboardPage of DASHBOARD_PAGES) {
    for (const breakpoint of BREAKPOINTS) {
      test(`${dashboardPage.heading} fits at ${breakpoint.name}`, async ({
        page,
      }) => {
        await page.setViewportSize({
          width: breakpoint.width,
          height: breakpoint.height,
        });
        await signInAsDemo(page);
        await openDashboardPath(page, dashboardPage.path);
        await expect(
          page.getByRole("heading", { level: 1, name: dashboardPage.heading })
        ).toBeAttached();
        await expect(
          page.getByRole("navigation", { name: "Breadcrumb" })
        ).toHaveCount(0);
        const hasOverflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
        );
        expect(hasOverflow).toBe(false);
      });
    }
  }
});
