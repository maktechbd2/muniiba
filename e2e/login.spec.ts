import { expect, test } from "@playwright/test";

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

test.describe("Login Page E2E workflows", () => {
  test("renders Figma 108:3507 elements, validates form inputs, and toggles password visibility", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/login", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "Welcome Back" })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Labiso home" }).locator("img")
    ).toHaveAttribute("src", "/assets/logo2.webp");
    await expect(
      page.getByText("Log in to discover and shop pre-loved modest fashion.")
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Continue with Google" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Continue with Apple" })
    ).toBeVisible();

    const forgotLink = page.getByRole("link", { name: "Forgot Password?" });
    await expect(forgotLink).toHaveAttribute("href", "/forgot-password");

    const signUpLink = page.getByRole("link", { name: "Sign Up" });
    await expect(signUpLink).toHaveAttribute("href", "/register");

    // Empty submit triggers accessible validation errors linked via aria-describedby
    await page.getByRole("button", { name: "Log In" }).click();
    const emailInput = page.getByLabel("Email Address", { exact: true });
    const passwordInput = page.getByLabel("Password", { exact: true });

    await expect(emailInput).toHaveAttribute("aria-invalid", "true");
    await expect(emailInput).toHaveAttribute(
      "aria-describedby",
      "login-email-error"
    );
    await expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await expect(passwordInput).toHaveAttribute(
      "aria-describedby",
      "login-password-error"
    );
    await expect(page.getByText("Email address is required.")).toBeVisible();
    await expect(page.getByText("Password is required.")).toBeVisible();

    // Password visibility toggle
    await expect(passwordInput).toHaveAttribute("type", "password");
    const showBtn = page.getByRole("button", { name: "Show password" });
    await showBtn.click();
    await expect(passwordInput).toHaveAttribute("type", "text");
    const hideBtn = page.getByRole("button", { name: "Hide password" });
    await expect(hideBtn).toHaveAttribute("aria-pressed", "true");
    await hideBtn.click();
    await expect(passwordInput).toHaveAttribute("type", "password");

    expect(pageErrors).toEqual([]);
  });
});

test.describe("Login Page responsive layout across all 7 breakpoints", () => {
  for (const breakpoint of BREAKPOINTS) {
    test(`${breakpoint.name} (${breakpoint.width}x${breakpoint.height}) has zero horizontal overflow and valid images`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: breakpoint.width,
        height: breakpoint.height,
      });
      await page.goto("/login", { waitUntil: "networkidle" });

      const metrics = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const broken = imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));

        const card = document.querySelector("section");
        const cardRect = card?.getBoundingClientRect();

        return {
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          broken,
          cardRight: cardRect ? Math.round(cardRect.right) : 0,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.cardRight).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.broken).toEqual([]);
    });
  }
});
