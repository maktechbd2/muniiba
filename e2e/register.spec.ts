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

test.describe("Register Page E2E workflows", () => {
  test("renders Figma 151:30130 elements, validates all 5 fields with ARIA, and toggles password visibility", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/register", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "Welcome Back" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Continue with Google" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Continue with Apple" })
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: "Terms & Conditions" })
    ).toHaveAttribute("href", "/terms");
    await expect(
      page.getByRole("link", { name: "Privacy Policy" })
    ).toHaveAttribute("href", "/privacy");
    await expect(page.getByRole("link", { name: "Log In" })).toHaveAttribute(
      "href",
      "/login"
    );

    // Empty submit validates all 5 inputs and links errors via aria-describedby
    await page.getByRole("button", { name: "Create Account" }).click();

    const fullNameInput = page.getByLabel("Full Name", { exact: true });
    const emailInput = page.getByLabel("Email Address", { exact: true });
    const passwordInput = page.getByLabel("Password", { exact: true });
    const confirmInput = page.getByLabel("Confirm Password", { exact: true });
    const termsCheckbox = page.getByRole("checkbox");

    await expect(fullNameInput).toHaveAttribute(
      "aria-describedby",
      "sign-up-full-name-error"
    );
    await expect(emailInput).toHaveAttribute(
      "aria-describedby",
      "sign-up-email-error"
    );
    await expect(passwordInput).toHaveAttribute(
      "aria-describedby",
      "sign-up-password-error"
    );
    await expect(confirmInput).toHaveAttribute(
      "aria-describedby",
      "sign-up-confirm-password-error"
    );
    await expect(termsCheckbox).toHaveAttribute(
      "aria-describedby",
      "sign-up-accept-terms-error"
    );

    // Password mismatch validation
    await fullNameInput.fill("Amina Al-Mansoor");
    await emailInput.fill("amina@example.com");
    await passwordInput.fill("StrongPass123");
    await confirmInput.fill("DifferentPass456");
    await termsCheckbox.check();
    await page.getByRole("button", { name: "Create Account" }).click();
    await expect(page.getByText("Passwords do not match.")).toBeVisible();

    // Independent visibility toggles for Password and Confirm Password
    await page.getByRole("button", { name: "Show password" }).click();
    await expect(passwordInput).toHaveAttribute("type", "text");
    await expect(confirmInput).toHaveAttribute("type", "password");

    await page.getByRole("button", { name: "Show confirm password" }).click();
    await expect(confirmInput).toHaveAttribute("type", "text");

    expect(pageErrors).toEqual([]);
  });
});

test.describe("Register Page responsive layout across all 7 breakpoints", () => {
  for (const breakpoint of BREAKPOINTS) {
    test(`${breakpoint.name} (${breakpoint.width}x${breakpoint.height}) has zero horizontal overflow and valid images`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: breakpoint.width,
        height: breakpoint.height,
      });
      await page.goto("/register", { waitUntil: "networkidle" });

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
